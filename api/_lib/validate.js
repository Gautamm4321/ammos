import {
  ADVANCE_DAYS, MAX_PARTY_ONLINE, MIN_LEAD_MINUTES,
  addDays, nowInRestaurantTz, slotsFor, timeToMinutes,
} from "./config.js";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export function validDateString(value) {
  if (!DATE_RE.test(String(value || ""))) return false;
  const [y, m, d] = value.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}

/** Check a date is one the restaurant takes bookings for. */
export function checkDate(dateStr) {
  if (!validDateString(dateStr)) return "Please choose a valid date.";
  const now = nowInRestaurantTz();
  if (dateStr < now.date) return "That date has already passed.";
  if (dateStr > addDays(now.date, ADVANCE_DAYS)) {
    return `We take bookings up to ${ADVANCE_DAYS} days ahead.`;
  }
  if (!slotsFor(dateStr).length) return "We are closed on that day.";
  return null;
}

/** Check a time is a real slot on that date and far enough ahead. */
export function checkTime(dateStr, timeStr) {
  const minutes = timeToMinutes(timeStr);
  if (minutes === null) return "Please choose a valid time.";
  if (!slotsFor(dateStr).includes(minutes)) return "We do not seat at that time.";
  const now = nowInRestaurantTz();
  if (dateStr === now.date && minutes < now.minutes + MIN_LEAD_MINUTES) {
    return `Please book at least ${MIN_LEAD_MINUTES} minutes ahead, or call us.`;
  }
  return null;
}

export function checkParty(value) {
  const size = Number(value);
  if (!Number.isInteger(size) || size < 1) return "Please choose a party size.";
  if (size > MAX_PARTY_ONLINE) {
    return `For parties over ${MAX_PARTY_ONLINE}, please contact our events team.`;
  }
  return null;
}

/** Normalise and validate the guest's details. Returns { value } or { error }. */
export function checkGuest(body) {
  const name = String(body.name || "").trim().replace(/\s+/g, " ");
  const email = String(body.email || "").trim().toLowerCase();
  const phone = String(body.phone || "").trim();
  const notes = String(body.notes || "").trim();

  if (name.length < 2 || name.length > 80) return { error: "Please enter your name." };
  if (!EMAIL_RE.test(email) || email.length > 160) return { error: "Please enter a valid email address." };
  const digits = phone.replace(/\D/g, "");
  if (digits.length < 7 || digits.length > 15) return { error: "Please enter a valid phone number." };
  if (notes.length > 500) return { error: "Please keep notes under 500 characters." };

  return { value: { name, email, phone, notes: notes || null } };
}
