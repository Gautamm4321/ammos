import { isConfigured } from "./_lib/db.js";
import { availabilityFor } from "./_lib/booking.js";
import { checkDate, checkParty } from "./_lib/validate.js";
import { methodNotAllowed, sendJson } from "./_lib/http.js";
import { ADVANCE_DAYS, MAX_PARTY_ONLINE, addDays, nowInRestaurantTz } from "./_lib/config.js";

export default async function handler(req, res) {
  if (req.method !== "GET") return methodNotAllowed(res, ["GET"]);
  if (!isConfigured) {
    return sendJson(res, 503, { error: "Bookings are not available online right now. Please call us." });
  }

  const date = String(req.query.date || "");
  const party = Number(req.query.party || 2);

  const partyError = checkParty(party);
  if (partyError) return sendJson(res, 400, { error: partyError });

  const dateError = checkDate(date);
  if (dateError) return sendJson(res, 400, { error: dateError });

  try {
    const result = await availabilityFor(date, party);
    const today = nowInRestaurantTz().date;
    return sendJson(res, 200, {
      date,
      party,
      closed: result.closed,
      reason: result.reason || null,
      slots: result.slots,
      minDate: today,
      maxDate: addDays(today, ADVANCE_DAYS),
      maxParty: MAX_PARTY_ONLINE,
    });
  } catch (error) {
    console.error("availability failed:", error);
    return sendJson(res, 500, { error: "We could not load times just now. Please try again." });
  }
}
