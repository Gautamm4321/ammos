import crypto from "node:crypto";
import { isConfigured, query } from "./_lib/db.js";
import { publicShape } from "./_lib/booking.js";
import { methodNotAllowed, readJson, sendJson } from "./_lib/http.js";
import { sendCancellation } from "./_lib/email.js";

function tokenMatches(given, stored) {
  const a = Buffer.from(String(given || ""));
  const b = Buffer.from(String(stored || ""));
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

export default async function handler(req, res) {
  if (req.method !== "POST") return methodNotAllowed(res, ["POST"]);
  if (!isConfigured) return sendJson(res, 503, { error: "Please call us to cancel." });

  const body = await readJson(req).catch(() => null);
  if (!body) return sendJson(res, 400, { error: "We could not read that request." });

  const id = String(body.id || "").trim().toUpperCase();
  const token = String(body.token || "");
  if (!id || !token) return sendJson(res, 400, { error: "That cancellation link is incomplete." });

  try {
    const { rows } = await query("SELECT * FROM reservations WHERE id = $1", [id]);
    if (!rows.length || !tokenMatches(token, rows[0].cancel_token)) {
      return sendJson(res, 404, { error: "We could not find that booking." });
    }
    if (rows[0].status === "cancelled") {
      return sendJson(res, 200, { booking: publicShape(rows[0]), alreadyCancelled: true });
    }

    const updated = await query(
      `UPDATE reservations SET status = 'cancelled', updated_at = now()
        WHERE id = $1 RETURNING *`,
      [id]
    );
    const booking = publicShape(updated.rows[0]);
    await sendCancellation(booking).catch(() => {});
    return sendJson(res, 200, { booking });
  } catch (error) {
    console.error("cancel failed:", error);
    return sendJson(res, 500, { error: "We could not cancel that booking. Please call us." });
  }
}
