import { SCHEMA, isConfigured, query } from "../_lib/db.js";
import { authConfigured, passwordMatches } from "../_lib/auth.js";
import { emailConfigured } from "../_lib/email.js";
import { methodNotAllowed, readJson, sendJson } from "../_lib/http.js";
import { TOTAL_SEATS, SEATING_MINUTES, MAX_PARTY_ONLINE } from "../_lib/config.js";

/**
 * GET  — report what is configured, without revealing anything secret.
 * POST — create the tables. Requires the admin password in the body.
 */
export default async function handler(req, res) {
  if (req.method === "GET") {
    let tablesReady = false;
    let dbError = null;
    if (isConfigured) {
      try {
        await query("SELECT 1 FROM reservations LIMIT 1");
        tablesReady = true;
      } catch (error) {
        dbError = /relation .* does not exist/i.test(error.message)
          ? "Tables have not been created yet."
          : error.message;
      }
    }
    return sendJson(res, 200, {
      database: { connected: isConfigured, tablesReady, note: dbError },
      staffPassword: authConfigured,
      email: emailConfigured,
      seating: { totalSeats: TOTAL_SEATS, holdMinutes: SEATING_MINUTES, maxPartyOnline: MAX_PARTY_ONLINE },
    });
  }

  if (req.method !== "POST") return methodNotAllowed(res, ["GET", "POST"]);

  if (!authConfigured) {
    return sendJson(res, 503, { error: "Set ADMIN_PASSWORD (8+ characters) before running setup." });
  }
  if (!isConfigured) {
    return sendJson(res, 503, { error: "Connect a Postgres database first (DATABASE_URL)." });
  }

  const body = await readJson(req).catch(() => null);
  if (!body || !passwordMatches(body.password)) {
    return sendJson(res, 401, { error: "That password is not right." });
  }

  try {
    await query(SCHEMA);
    return sendJson(res, 200, { ok: true, message: "Tables are ready." });
  } catch (error) {
    console.error("setup failed:", error);
    return sendJson(res, 500, { error: `Could not create tables: ${error.message}` });
  }
}
