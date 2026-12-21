import { timingSafeEqual } from "node:crypto";
import { readJson, sendJson, methodNotAllowed } from "./_lib/http.js";

/*
 * Password gate for /bookings.
 * Set both values in Vercel → Project → Settings → Environment Variables:
 *   BOOKINGS_PASSWORD   the staff password
 *   BOOKINGS_SHEET_URL  the Google Sheet link
 * Neither value is stored in the code, so the public repo never shows them.
 */
export default async function handler(req, res) {
  if (req.method !== "POST") return methodNotAllowed(res, ["POST"]);

  const expected = process.env.BOOKINGS_PASSWORD || "";
  const sheetUrl = process.env.BOOKINGS_SHEET_URL || "";
  if (!expected || !sheetUrl) {
    return sendJson(res, 503, { error: "Bookings access is not set up yet." });
  }

  let body;
  try {
    body = await readJson(req);
  } catch {
    return sendJson(res, 400, { error: "Bad request." });
  }
  const given = String((body && body.password) || "");

  // Small delay slows down password guessing.
  await new Promise((resolve) => setTimeout(resolve, 400));

  const a = Buffer.from(given);
  const b = Buffer.from(expected);
  const ok = a.length === b.length && timingSafeEqual(a, b);
  if (!ok) return sendJson(res, 401, { error: "Wrong password." });

  return sendJson(res, 200, { url: sheetUrl });
}
