// The build embeds two files. Only the gate is served on GET. Keep the verifier
// exclusively in the Sites environment so a missing binding fails closed.
const gate = /* sign-in */ "";
const dashboard = /* dashboard */ "";
const headers = {
  "Cache-Control": "private, no-store, max-age=0",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer",
  "Cross-Origin-Resource-Policy": "same-origin",
  "X-Robots-Tag": "noindex, noarchive",
  "Content-Security-Policy":
    "base-uri 'none'; object-src 'none'; form-action 'none'; connect-src 'self'",
};
function reply(status, body = null, type = "text/plain", extra = {}) {
  return new Response(body, {
    status,
    headers: { ...headers, "Content-Type": type + "; charset=utf-8", ...extra },
  });
}
const failures = new Map();
function allow(key, now) {
  // A bounded, best-effort per-edge throttle. Never store credentials or log requests.
  let bucket = failures.get(key);
  if (!bucket || bucket.until <= now) {
    if (failures.size >= 2000) failures.delete(failures.keys().next().value);
    bucket = { until: now + 60000, attempts: 0 };
    failures.set(key, bucket);
  }
  return ++bucket.attempts <= 6;
}
async function verify(password, verifier) {
  const [s, h] = verifier.split(".");
  const bytes = (value) => Uint8Array.from(atob(value), (c) => c.charCodeAt(0));
  const material = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"],
  );
  const derived = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt: bytes(s), iterations: 100000, hash: "SHA-256" },
    material,
    256,
  );
  return crypto.subtle.timingSafeEqual(derived, bytes(h));
}
export default {
  async fetch(request, env) {
    const { pathname, origin } = new URL(request.url);
    if (
      (pathname === "/" || pathname === "/index.html") &&
      ["GET", "HEAD"].includes(request.method)
    ) {
      return reply(200, request.method === "HEAD" ? null : gate, "text/html");
    }
    if (pathname !== "/unlock") return reply(404);
    if (request.method !== "POST")
      return reply(405, null, "text/plain", { Allow: "POST" });
    const source = request.headers.get("Origin");
    if (source && source !== origin) return reply(403);
    if (
      request.headers.get("Content-Type")?.split(";")[0] !== "application/json"
    )
      return reply(415);
    if (!env.ASCEND_ACCESS) return reply(503);
    if (Number(request.headers.get("Content-Length")) > 1024) return reply(413);
    const key = request.headers.get("CF-Connecting-IP") || "unknown";
    if (!allow(key, Date.now()))
      return reply(429, null, "text/plain", { "Retry-After": "60" });
    try {
      const body = await request.json();
      if (
        typeof body?.password !== "string" ||
        body.password.length > 128 ||
        !body.password.length
      )
        return reply(400);
      if (!(await verify(body.password, env.ASCEND_ACCESS))) return reply(401);
    } catch (e) {
      return reply(e instanceof SyntaxError ? 400 : 503);
    }
    failures.delete(key);
    return reply(200, dashboard, "application/json");
  },
};
