import crypto from "node:crypto";

const PASSWORD = process.env.ADMIN_PASSWORD || "";
const SECRET = process.env.ADMIN_SECRET || PASSWORD;
const COOKIE = "ammos_staff";
const SESSION_HOURS = 12;

export const authConfigured = Boolean(PASSWORD && PASSWORD.length >= 8);

/** Compare without leaking length or content through timing. */
export function passwordMatches(candidate) {
  if (!authConfigured) return false;
  const a = crypto.createHash("sha256").update(String(candidate ?? "")).digest();
  const b = crypto.createHash("sha256").update(PASSWORD).digest();
  return crypto.timingSafeEqual(a, b);
}

function sign(expiry) {
  return crypto.createHmac("sha256", SECRET).update(`staff.${expiry}`).digest("hex");
}

export function issueSession(res) {
  const expiry = Date.now() + SESSION_HOURS * 60 * 60 * 1000;
  const token = `${expiry}.${sign(expiry)}`;
  res.setHeader("Set-Cookie", [
    `${COOKIE}=${token}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${SESSION_HOURS * 3600}`,
  ]);
}

export function clearSession(res) {
  res.setHeader("Set-Cookie", [`${COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0`]);
}

function readCookie(req) {
  const header = req.headers.cookie || "";
  for (const part of header.split(";")) {
    const [name, ...rest] = part.trim().split("=");
    if (name === COOKIE) return rest.join("=");
  }
  return null;
}

export function hasValidSession(req) {
  if (!authConfigured) return false;
  const token = readCookie(req);
  if (!token) return false;
  const [expiry, signature] = token.split(".");
  if (!expiry || !signature) return false;
  if (Number(expiry) < Date.now()) return false;
  const expected = sign(expiry);
  if (signature.length !== expected.length) return false;
  return crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected));
}

/** Guard an admin route. Returns true when the request may proceed. */
export function requireStaff(req, res, sendJson) {
  if (!authConfigured) {
    sendJson(res, 503, { error: "Staff access is not configured. Set ADMIN_PASSWORD (8+ characters)." });
    return false;
  }
  if (!hasValidSession(req)) {
    sendJson(res, 401, { error: "Please sign in." });
    return false;
  }
  return true;
}
