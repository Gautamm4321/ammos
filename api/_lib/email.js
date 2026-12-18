import { RESTAURANT, formatDateLong } from "./config.js";

const API_KEY = process.env.RESEND_API_KEY || "";
const FROM = process.env.RESERVATIONS_FROM || "Ammos Estiatorio <reservations@ammosny.com>";
const STAFF_INBOX = process.env.RESERVATIONS_INBOX || "";

export const emailConfigured = Boolean(API_KEY);

async function send({ to, subject, html, replyTo }) {
  if (!API_KEY) {
    console.warn("RESEND_API_KEY is not set — skipping email to", to);
    return { skipped: true };
  }
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ from: FROM, to, subject, html, reply_to: replyTo }),
    });
    if (!response.ok) {
      console.error("Resend rejected the email:", response.status, await response.text());
      return { ok: false };
    }
    return { ok: true };
  } catch (error) {
    console.error("Could not send email:", error.message);
    return { ok: false };
  }
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (ch) => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]
  ));
}

function shell(heading, bodyHtml) {
  return `<!doctype html><html><body style="margin:0;padding:28px 12px;background:#efebe2;font-family:'Helvetica Neue',Arial,sans-serif;color:#15171a;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:#f7f5f0;border:1px solid #e3dfd5;">
      <tr><td style="padding:34px 32px 26px;text-align:center;">
        <p style="margin:0 0 6px;font-size:10px;letter-spacing:.26em;text-transform:uppercase;color:#71757a;">${escapeHtml(RESTAURANT.name)}</p>
        <h1 style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:27px;font-weight:400;">${escapeHtml(heading)}</h1>
        <div style="width:46px;height:1px;background:#b08d57;margin:20px auto 0;"></div>
      </td></tr>
      <tr><td style="padding:0 32px 30px;font-size:14px;line-height:1.7;">${bodyHtml}</td></tr>
      <tr><td style="padding:20px 32px 28px;border-top:1px solid #e3dfd5;text-align:center;font-size:12px;line-height:1.7;color:#71757a;">
        ${escapeHtml(RESTAURANT.address)}<br>
        <a href="tel:${escapeHtml(RESTAURANT.phoneHref)}" style="color:#15171a;">${escapeHtml(RESTAURANT.phone)}</a>
      </td></tr>
    </table>
  </td></tr></table></body></html>`;
}

function detailRows(booking) {
  const rows = [
    ["Confirmation", booking.id],
    ["Date", formatDateLong(booking.date)],
    ["Time", booking.label],
    ["Party", `${booking.partySize} ${booking.partySize === 1 ? "guest" : "guests"}`],
    ["Name", booking.name],
  ];
  if (booking.notes) rows.push(["Notes", booking.notes]);
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:14px;">
    ${rows.map(([label, value]) => `<tr>
      <td style="padding:7px 0;color:#71757a;width:36%;">${escapeHtml(label)}</td>
      <td style="padding:7px 0;font-weight:500;">${escapeHtml(value)}</td>
    </tr>`).join("")}
  </table>`;
}

export function sendGuestConfirmation(booking) {
  const cancelUrl = `${RESTAURANT.site}/book-a-table/?cancel=${encodeURIComponent(booking.id)}&token=${encodeURIComponent(booking.cancelToken)}`;
  return send({
    to: booking.email,
    replyTo: RESTAURANT.email,
    subject: `Your table at Ammos — ${formatDateLong(booking.date)}, ${booking.label}`,
    html: shell("Your table is booked", `
      <p style="margin:0 0 18px;">Thank you, ${escapeHtml(booking.name.split(" ")[0])}. We look forward to welcoming you.</p>
      ${detailRows(booking)}
      <p style="margin:24px 0 0;font-size:13px;color:#71757a;line-height:1.7;">
        Tables are held for 15 minutes. If your plans change, please
        <a href="${escapeHtml(cancelUrl)}" style="color:#8d6f42;">cancel your booking</a>
        or call us on ${escapeHtml(RESTAURANT.phone)}.
      </p>`),
  });
}

export function sendStaffAlert(booking) {
  if (!STAFF_INBOX) return Promise.resolve({ skipped: true });
  return send({
    to: STAFF_INBOX,
    replyTo: booking.email,
    subject: `New booking — ${formatDateLong(booking.date)} ${booking.label} · ${booking.partySize}p · ${booking.name}`,
    html: shell("New reservation", `
      ${detailRows(booking)}
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:14px;margin-top:4px;">
        <tr><td style="padding:7px 0;color:#71757a;width:36%;">Email</td><td style="padding:7px 0;">${escapeHtml(booking.email)}</td></tr>
        <tr><td style="padding:7px 0;color:#71757a;">Phone</td><td style="padding:7px 0;">${escapeHtml(booking.phone)}</td></tr>
      </table>`),
  });
}

export function sendCancellation(booking) {
  return send({
    to: booking.email,
    replyTo: RESTAURANT.email,
    subject: `Cancelled — your table at Ammos on ${formatDateLong(booking.date)}`,
    html: shell("Booking cancelled", `
      <p style="margin:0 0 18px;">Your reservation has been cancelled. We hope to see you another time.</p>
      ${detailRows(booking)}
      <p style="margin:24px 0 0;font-size:13px;color:#71757a;">
        To book again, visit <a href="${escapeHtml(RESTAURANT.site)}" style="color:#8d6f42;">${escapeHtml(RESTAURANT.site.replace(/^https?:\/\//, ""))}</a>.
      </p>`),
  });
}
