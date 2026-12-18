import { isConfigured } from "./_lib/db.js";
import { BookingError, createReservation, publicShape } from "./_lib/booking.js";
import { checkDate, checkGuest, checkParty, checkTime } from "./_lib/validate.js";
import { methodNotAllowed, readJson, sendJson } from "./_lib/http.js";
import { timeToMinutes } from "./_lib/config.js";
import { sendGuestConfirmation, sendStaffAlert } from "./_lib/email.js";

export default async function handler(req, res) {
  if (req.method !== "POST") return methodNotAllowed(res, ["POST"]);
  if (!isConfigured) {
    return sendJson(res, 503, { error: "Bookings are not available online right now. Please call us." });
  }

  let body;
  try {
    body = await readJson(req);
  } catch {
    return sendJson(res, 413, { error: "That request was too large." });
  }
  if (!body || typeof body !== "object") {
    return sendJson(res, 400, { error: "We could not read that request." });
  }

  // Bots fill every field; people never see this one.
  if (String(body.website || "").trim()) {
    return sendJson(res, 400, { error: "We could not process that request." });
  }

  const partyError = checkParty(body.party);
  if (partyError) return sendJson(res, 400, { error: partyError });

  const dateError = checkDate(body.date);
  if (dateError) return sendJson(res, 400, { error: dateError });

  const timeError = checkTime(body.date, body.time);
  if (timeError) return sendJson(res, 400, { error: timeError });

  const guest = checkGuest(body);
  if (guest.error) return sendJson(res, 400, { error: guest.error });

  try {
    const row = await createReservation({
      date: body.date,
      startMin: timeToMinutes(body.time),
      partySize: Number(body.party),
      guest: guest.value,
    });

    const booking = { ...publicShape(row), cancelToken: row.cancel_token };

    // Email must never cost the guest their table, so failures are logged, not thrown.
    await Promise.allSettled([sendGuestConfirmation(booking), sendStaffAlert(booking)]);

    const { cancelToken, email, phone, ...safe } = booking;
    return sendJson(res, 201, { booking: { ...safe, cancelToken } });
  } catch (error) {
    if (error instanceof BookingError) {
      return sendJson(res, error.status, { error: error.message });
    }
    console.error("booking failed:", error);
    return sendJson(res, 500, { error: "We could not save that booking. Please call us on 212.922.9999." });
  }
}
