import { isConfigured, query } from "../_lib/db.js";
import { publicShape, seatsAt, seatsInUse } from "../_lib/booking.js";
import { requireStaff } from "../_lib/auth.js";
import { methodNotAllowed, readJson, sendJson } from "../_lib/http.js";
import { TOTAL_SEATS, nowInRestaurantTz, slotsFor } from "../_lib/config.js";
import { validDateString } from "../_lib/validate.js";
import { sendCancellation } from "../_lib/email.js";

const ALLOWED_STATUS = new Set(["confirmed", "seated", "completed", "cancelled", "no_show"]);

export default async function handler(req, res) {
  if (!requireStaff(req, res, sendJson)) return;
  if (!isConfigured) return sendJson(res, 503, { error: "No database is connected." });

  try {
    if (req.method === "GET") return await listBookings(req, res);
    if (req.method === "PATCH") return await updateBooking(req, res);
    return methodNotAllowed(res, ["GET", "PATCH"]);
  } catch (error) {
    console.error("admin bookings failed:", error);
    return sendJson(res, 500, { error: "Something went wrong loading bookings." });
  }
}

async function listBookings(req, res) {
  const search = String(req.query.search || "").trim();

  if (search) {
    const { rows } = await query(
      `SELECT * FROM reservations
        WHERE guest_name ILIKE $1 OR guest_email ILIKE $1 OR guest_phone ILIKE $1 OR id ILIKE $1
        ORDER BY service_date DESC, start_min DESC LIMIT 100`,
      [`%${search}%`]
    );
    return sendJson(res, 200, { mode: "search", bookings: rows.map(publicShape) });
  }

  const date = validDateString(req.query.date) ? req.query.date : nowInRestaurantTz().date;
  const { rows } = await query(
    "SELECT * FROM reservations WHERE service_date = $1 ORDER BY start_min, created_at",
    [date]
  );
  const bookings = rows.map(publicShape);

  const booked = await seatsInUse(date);
  const load = slotsFor(date).map((slot) => ({
    slot,
    used: seatsAt(booked, slot),
    capacity: TOTAL_SEATS,
  }));

  const active = bookings.filter((b) => b.status !== "cancelled" && b.status !== "no_show");
  return sendJson(res, 200, {
    mode: "day",
    date,
    bookings,
    load,
    totals: {
      bookings: active.length,
      covers: active.reduce((sum, b) => sum + b.partySize, 0),
      cancelled: bookings.length - active.length,
    },
  });
}

async function updateBooking(req, res) {
  const body = await readJson(req).catch(() => null);
  if (!body) return sendJson(res, 400, { error: "We could not read that request." });

  const id = String(body.id || "").trim().toUpperCase();
  const status = String(body.status || "");
  if (!id) return sendJson(res, 400, { error: "Which booking?" });
  if (!ALLOWED_STATUS.has(status)) return sendJson(res, 400, { error: "That status is not valid." });

  const { rows } = await query(
    "UPDATE reservations SET status = $2, updated_at = now() WHERE id = $1 RETURNING *",
    [id, status]
  );
  if (!rows.length) return sendJson(res, 404, { error: "We could not find that booking." });

  const booking = publicShape(rows[0]);
  if (status === "cancelled" && body.notify !== false) {
    await sendCancellation(booking).catch(() => {});
  }
  return sendJson(res, 200, { booking });
}
