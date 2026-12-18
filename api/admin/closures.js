import { isConfigured, query } from "../_lib/db.js";
import { requireStaff } from "../_lib/auth.js";
import { methodNotAllowed, readJson, sendJson } from "../_lib/http.js";
import { validDateString } from "../_lib/validate.js";
import { nowInRestaurantTz } from "../_lib/config.js";

/** Days the restaurant is closed, which availability then skips. */
export default async function handler(req, res) {
  if (!requireStaff(req, res, sendJson)) return;
  if (!isConfigured) return sendJson(res, 503, { error: "No database is connected." });

  try {
    if (req.method === "GET") {
      const { rows } = await query(
        "SELECT service_date, reason FROM closures WHERE service_date >= $1 ORDER BY service_date",
        [nowInRestaurantTz().date]
      );
      return sendJson(res, 200, {
        closures: rows.map((row) => ({
          date: row.service_date instanceof Date
            ? row.service_date.toISOString().slice(0, 10)
            : String(row.service_date).slice(0, 10),
          reason: row.reason,
        })),
      });
    }

    const body = await readJson(req).catch(() => null);
    if (!body || !validDateString(body.date)) {
      return sendJson(res, 400, { error: "Please give a valid date." });
    }

    if (req.method === "POST") {
      const reason = String(body.reason || "").trim().slice(0, 120) || null;
      await query(
        `INSERT INTO closures (service_date, reason) VALUES ($1, $2)
         ON CONFLICT (service_date) DO UPDATE SET reason = EXCLUDED.reason`,
        [body.date, reason]
      );
      const { rows } = await query(
        `SELECT COUNT(*)::int AS count FROM reservations
          WHERE service_date = $1 AND status IN ('confirmed','seated')`,
        [body.date]
      );
      return sendJson(res, 200, { ok: true, existingBookings: rows[0].count });
    }

    if (req.method === "DELETE") {
      await query("DELETE FROM closures WHERE service_date = $1", [body.date]);
      return sendJson(res, 200, { ok: true });
    }

    return methodNotAllowed(res, ["GET", "POST", "DELETE"]);
  } catch (error) {
    console.error("closures failed:", error);
    return sendJson(res, 500, { error: "Something went wrong." });
  }
}
