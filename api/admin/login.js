import { authConfigured, clearSession, hasValidSession, issueSession, passwordMatches } from "../_lib/auth.js";
import { methodNotAllowed, readJson, sendJson } from "../_lib/http.js";

const attempts = new Map(); // best-effort, per warm instance

function tooManyAttempts(ip) {
  const now = Date.now();
  const record = attempts.get(ip);
  if (!record || now > record.until) return false;
  return record.count >= 6;
}

function noteAttempt(ip) {
  const now = Date.now();
  const record = attempts.get(ip);
  if (!record || now > record.until) {
    attempts.set(ip, { count: 1, until: now + 10 * 60 * 1000 });
  } else {
    record.count += 1;
  }
}

export default async function handler(req, res) {
  if (req.method === "GET") {
    return sendJson(res, 200, { configured: authConfigured, signedIn: hasValidSession(req) });
  }
  if (req.method === "DELETE") {
    clearSession(res);
    return sendJson(res, 200, { signedIn: false });
  }
  if (req.method !== "POST") return methodNotAllowed(res, ["GET", "POST", "DELETE"]);

  if (!authConfigured) {
    return sendJson(res, 503, {
      error: "Staff access is not configured. Set ADMIN_PASSWORD (8+ characters) in your Vercel project.",
    });
  }

  const ip = (req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "unknown";
  if (tooManyAttempts(ip)) {
    return sendJson(res, 429, { error: "Too many attempts. Please wait 10 minutes." });
  }

  const body = await readJson(req).catch(() => null);
  if (!body || !passwordMatches(body.password)) {
    noteAttempt(ip);
    return sendJson(res, 401, { error: "That password is not right." });
  }

  issueSession(res);
  return sendJson(res, 200, { signedIn: true });
}
