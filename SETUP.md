# Ammos reservations — setup

The booking system needs a Postgres database and a staff password before it can take
bookings. Until both exist, the booking form tells guests to call the restaurant, and
nothing is lost.

## 1. Attach a Postgres database

Vercel dashboard → the **ammos-estiatorio** project → **Storage** → **Create Database**
→ **Neon** (Postgres). Accept the free plan and connect it to this project.

This sets `DATABASE_URL` automatically. Any Postgres works — Supabase, Railway, RDS —
as long as `DATABASE_URL` is set on the project.

## 2. Set the environment variables

Vercel dashboard → **Settings** → **Environment Variables**, or from this folder:

```bash
vercel env add ADMIN_PASSWORD production    # 8+ characters, this is the staff login
vercel env add RESEND_API_KEY production    # optional, enables confirmation emails
vercel env add RESERVATIONS_INBOX production # optional, where new-booking alerts go
```

| Variable | Required | What it does |
|---|---|---|
| `DATABASE_URL` | yes | Postgres connection (set by the Neon integration) |
| `ADMIN_PASSWORD` | yes | Staff sign-in at `/admin`. 8+ characters |
| `ADMIN_SECRET` | no | Signs staff cookies. Defaults to `ADMIN_PASSWORD`; set it so staff sessions survive a password change |
| `RESEND_API_KEY` | no | Sends guest confirmations and cancellations via resend.com |
| `RESERVATIONS_FROM` | no | Sender address. Must be a domain verified in Resend |
| `RESERVATIONS_INBOX` | no | Address that receives a note on every new booking |
| `RESTAURANT_SEATS` | no | Seats bookable in one overlapping seating. Default `64` |
| `SEATING_MINUTES` | no | How long a table is held. Default `105` |
| `MAX_PARTY_ONLINE` | no | Largest party bookable online. Default `10` |
| `ADVANCE_DAYS` | no | How far ahead guests may book. Default `90` |
| `MIN_LEAD_MINUTES` | no | Minimum notice for same-day bookings. Default `60` |
| `SITE_URL` | no | Used for cancellation links in emails |

Redeploy after adding variables — they are read at runtime, not build time, but the
deployment must be made after they exist.

## 3. Create the tables

Open `/admin`, sign in, and press **Create tables** in the banner. It runs once and is
safe to repeat.

## Running the restaurant

- **`/admin`** — the day's bookings, covers, room load per 30-minute slot, and search
  across every booking by name, email, phone or confirmation code.
- Mark guests **seated**, **done**, **no show**, or **cancel** (which emails the guest).
- **Closed days** block a date so no guest can book it. Bookings already taken on that
  date are *not* cancelled — contact those guests yourself.

## How availability works

Opening hours live in `api/_lib/config.js`. A table is held for `SEATING_MINUTES`, so a
7:00pm booking occupies seats until 8:45pm, and a slot is offered only while the
overlapping bookings leave room for the party. Bookings for the same date are serialised
with a Postgres advisory lock, so two guests cannot take the last seats at once.

Hours are New York time throughout, independent of where the server runs.

## Local development

```bash
npm install
vercel dev          # functions + site on http://localhost:3000
```

Set `DATABASE_URL` in `.env.local` to test against a real database.
