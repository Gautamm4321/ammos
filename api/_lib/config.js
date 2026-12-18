// Restaurant configuration. Times are minutes from local midnight, New York time.
export const TZ = "America/New_York";

// Total seats the dining room can hold in one overlapping seating.
export const TOTAL_SEATS = Number(process.env.RESTAURANT_SEATS || 64);

// How long a table is held, in minutes.
export const SEATING_MINUTES = Number(process.env.SEATING_MINUTES || 105);

// Gap between bookable times.
export const SLOT_MINUTES = 30;

// Largest party that can book online; above this we route to the events team.
export const MAX_PARTY_ONLINE = Number(process.env.MAX_PARTY_ONLINE || 10);

// How far ahead guests may book.
export const ADVANCE_DAYS = Number(process.env.ADVANCE_DAYS || 90);

// Minimum notice, in minutes, for a same-day booking.
export const MIN_LEAD_MINUTES = Number(process.env.MIN_LEAD_MINUTES || 60);

// Minutes before closing that the last table is seated.
const LAST_SEATING_BUFFER = 75;

// Opening hours per weekday (0 = Sunday).
const HOURS = {
  0: { open: 14 * 60, close: 22 * 60 },          // Sunday   2:00pm - 10:00pm
  1: { open: 11 * 60, close: 22 * 60 + 45 },     // Monday  11:00am - 10:45pm
  2: { open: 11 * 60, close: 22 * 60 + 45 },
  3: { open: 11 * 60, close: 22 * 60 + 45 },
  4: { open: 11 * 60, close: 22 * 60 + 45 },
  5: { open: 11 * 60, close: 22 * 60 + 45 },     // Friday
  6: { open: 14 * 60, close: 22 * 60 },          // Saturday 2:00pm - 10:00pm
};

export const RESTAURANT = {
  name: "Ammos Estiatorio",
  address: "52 Vanderbilt Avenue, New York, NY 10017",
  phone: "212.922.9999",
  phoneHref: "+12129229999",
  email: process.env.RESTAURANT_EMAIL || "info@ammosny.com",
  site: process.env.SITE_URL || "https://ammos-estiatorio.vercel.app",
};

/** Weekday (0-6) for a YYYY-MM-DD string, free of timezone drift. */
export function weekdayOf(dateStr) {
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}

/** Opening hours for a date, or null if closed. */
export function hoursFor(dateStr) {
  return HOURS[weekdayOf(dateStr)] || null;
}

/** Every bookable start time for a date, as minutes from midnight. */
export function slotsFor(dateStr) {
  const hours = hoursFor(dateStr);
  if (!hours) return [];
  const last = hours.close - LAST_SEATING_BUFFER;
  const slots = [];
  for (let t = hours.open; t <= last; t += SLOT_MINUTES) slots.push(t);
  return slots;
}

/** Current date and time-of-day in the restaurant's timezone. */
export function nowInRestaurantTz() {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", {
      timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit",
      hour: "2-digit", minute: "2-digit", hourCycle: "h23",
    }).formatToParts(new Date()).map((p) => [p.type, p.value])
  );
  return {
    date: `${parts.year}-${parts.month}-${parts.day}`,
    minutes: Number(parts.hour) * 60 + Number(parts.minute),
  };
}

/** Add days to a YYYY-MM-DD string. */
export function addDays(dateStr, days) {
  const [y, m, d] = dateStr.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  return dt.toISOString().slice(0, 10);
}

/** 1290 -> "21:30" */
export function minutesToTime(min) {
  return `${String(Math.floor(min / 60)).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;
}

/** "21:30" -> 1290, or null if malformed. */
export function timeToMinutes(time) {
  const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(String(time || ""));
  if (!match) return null;
  return Number(match[1]) * 60 + Number(match[2]);
}

/** 1290 -> "9:30 PM" */
export function minutesToLabel(min) {
  const h24 = Math.floor(min / 60);
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${String(min % 60).padStart(2, "0")} ${h24 < 12 ? "AM" : "PM"}`;
}

/** "2026-12-24" -> "Thursday, December 24, 2026" */
export function formatDateLong(dateStr) {
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-US", {
    timeZone: "UTC", weekday: "long", month: "long", day: "numeric", year: "numeric",
  });
}
