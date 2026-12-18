import pg from "pg";

// Works with any Postgres provider. Vercel's Neon integration sets DATABASE_URL;
// the retired Vercel Postgres set POSTGRES_URL. Both are accepted.
const CONNECTION_STRING =
  process.env.DATABASE_URL ||
  process.env.POSTGRES_URL ||
  process.env.POSTGRES_PRISMA_URL ||
  process.env.DATABASE_POSTGRES_URL ||
  "";

export const isConfigured = Boolean(CONNECTION_STRING);

let pool;

function getPool() {
  if (!isConfigured) throw new Error("No database connection string is configured.");
  if (!pool) {
    pool = new pg.Pool({
      connectionString: CONNECTION_STRING,
      // Serverless functions are short-lived; keep the footprint small.
      max: 2,
      idleTimeoutMillis: 10_000,
      connectionTimeoutMillis: 10_000,
      ssl: /localhost|127\.0\.0\.1/.test(CONNECTION_STRING) ? false : { rejectUnauthorized: true },
    });
    pool.on("error", (err) => console.error("Postgres pool error:", err.message));
  }
  return pool;
}

export function query(text, params) {
  return getPool().query(text, params);
}

/** Run a function inside a transaction, rolling back on error. */
export async function transaction(run) {
  const client = await getPool().connect();
  try {
    await client.query("BEGIN");
    const result = await run(client);
    await client.query("COMMIT");
    return result;
  } catch (error) {
    try { await client.query("ROLLBACK"); } catch { /* connection already gone */ }
    throw error;
  } finally {
    client.release();
  }
}

export const SCHEMA = `
CREATE TABLE IF NOT EXISTS reservations (
  id            TEXT PRIMARY KEY,
  service_date  DATE NOT NULL,
  start_min     INTEGER NOT NULL,
  party_size    INTEGER NOT NULL CHECK (party_size > 0),
  guest_name    TEXT NOT NULL,
  guest_email   TEXT NOT NULL,
  guest_phone   TEXT NOT NULL,
  notes         TEXT,
  status        TEXT NOT NULL DEFAULT 'confirmed',
  source        TEXT NOT NULL DEFAULT 'web',
  cancel_token  TEXT NOT NULL,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS reservations_date_idx  ON reservations (service_date, start_min);
CREATE INDEX IF NOT EXISTS reservations_email_idx ON reservations (guest_email);
CREATE INDEX IF NOT EXISTS reservations_created_idx ON reservations (created_at);

CREATE TABLE IF NOT EXISTS closures (
  service_date DATE PRIMARY KEY,
  reason       TEXT,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);
`;

/** Statuses that still occupy seats. */
export const ACTIVE_STATUSES = ["confirmed", "seated"];
