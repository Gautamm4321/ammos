import crypto from "node:crypto";
import { query, transaction, ACTIVE_STATUSES } from "./db.js";
import {
  SEATING_MINUTES, TOTAL_SEATS, MIN_LEAD_MINUTES,
  minutesToLabel, minutesToTime, nowInRestaurantTz, slotsFor,
} from "./config.js";

const STATUS_LIST = ACTIVE_STATUSES.map((s) => `'${s}'`).join(",");

/** Seats already committed per slot on a date, accounting for overlapping seatings. */
export async function seatsInUse(dateStr, client = null) {
  const run = client ? client.query.bind(client) : query;
  const { rows } = await run(
    `SELECT start_min, party_size FROM reservations
      WHERE service_date = $1 AND status IN (${STATUS_LIST})`,
    [dateStr]
  );
  return rows.map((row) => ({ start: row.start_min, size: row.party_size }));
}

/** Seats occupied at a given slot, given the day's reservations. */
export function seatsAt(reservations, slot) {
  return reservations.reduce((total, booking) => {
    const overlaps = booking.start < slot + SEATING_MINUTES && slot < booking.start + SEATING_MINUTES;
    return overlaps ? total + booking.size : total;
  }, 0);
}

/** Bookable slots for a date and party size, with remaining seats. */
export async function availabilityFor(dateStr, partySize) {
  const slots = slotsFor(dateStr);
  if (!slots.length) return { closed: true, slots: [] };

  const closed = await query("SELECT reason FROM closures WHERE service_date = $1", [dateStr]);
  if (closed.rowCount) {
    return { closed: true, reason: closed.rows[0].reason || null, slots: [] };
  }

  const booked = await seatsInUse(dateStr);
  const now = nowInRestaurantTz();

  const list = slots.map((slot) => {
    const used = seatsAt(booked, slot);
    const seatsLeft = Math.max(0, TOTAL_SEATS - used);
    const tooSoon = dateStr === now.date && slot < now.minutes + MIN_LEAD_MINUTES;
    return {
      time: minutesToTime(slot),
      label: minutesToLabel(slot),
      available: !tooSoon && seatsLeft >= partySize,
      seatsLeft,
    };
  });

  return { closed: false, slots: list };
}

/** Confirmation code: unambiguous characters only. */
function confirmationCode() {
  const alphabet = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  const bytes = crypto.randomBytes(7);
  let code = "";
  for (const byte of bytes) code += alphabet[byte % alphabet.length];
  return `AM-${code}`;
}

export class BookingError extends Error {
  constructor(message, status = 400) {
    super(message);
    this.status = status;
  }
}

/**
 * Create a reservation, refusing to overbook the room.
 * A per-date advisory lock serialises concurrent bookings for the same day,
 * so two guests cannot each claim the last seats.
 */
export async function createReservation({ date, startMin, partySize, guest, source = "web" }) {
  return transaction(async (client) => {
    await client.query("SELECT pg_advisory_xact_lock(hashtext($1))", [`ammos:${date}`]);

    const closed = await client.query("SELECT 1 FROM closures WHERE service_date = $1", [date]);
    if (closed.rowCount) throw new BookingError("We are closed that day.", 409);

    const booked = await seatsInUse(date, client);
    const used = seatsAt(booked, startMin);
    if (used + partySize > TOTAL_SEATS) {
      throw new BookingError("That time has just filled up. Please choose another.", 409);
    }

    const recent = await client.query(
      `SELECT COUNT(*)::int AS count FROM reservations
        WHERE guest_email = $1 AND created_at > now() - interval '10 minutes'`,
      [guest.email]
    );
    if (recent.rows[0].count >= 3) {
      throw new BookingError("Too many booking attempts. Please call us instead.", 429);
    }

    const id = confirmationCode();
    const cancelToken = crypto.randomBytes(16).toString("hex");

    const { rows } = await client.query(
      `INSERT INTO reservations
         (id, service_date, start_min, party_size, guest_name, guest_email, guest_phone, notes, cancel_token, source)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
       RETURNING id, service_date, start_min, party_size, guest_name, guest_email, guest_phone, notes, status, cancel_token`,
      [id, date, startMin, partySize, guest.name, guest.email, guest.phone, guest.notes, cancelToken, source]
    );
    return rows[0];
  });
}

/** Shape a database row for the browser. */
export function publicShape(row) {
  const date = row.service_date instanceof Date
    ? row.service_date.toISOString().slice(0, 10)
    : String(row.service_date).slice(0, 10);
  return {
    id: row.id,
    date,
    time: minutesToTime(row.start_min),
    label: minutesToLabel(row.start_min),
    partySize: row.party_size,
    name: row.guest_name,
    email: row.guest_email,
    phone: row.guest_phone,
    notes: row.notes,
    status: row.status,
  };
}
