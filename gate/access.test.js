import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { pbkdf2Sync, randomBytes, timingSafeEqual } from "node:crypto";

// Cloudflare adds this constant-time primitive to SubtleCrypto.
crypto.subtle.timingSafeEqual ??= timingSafeEqual;
const code = readFileSync(new URL("./worker.js", import.meta.url), "utf8")
  .replace('/* sign-in */ ""', '"gate"')
  .replace('/* dashboard */ ""', '"test dashboard"');
const { default: service } = await import(
  "data:text/javascript;base64," + Buffer.from(code).toString("base64")
);
const fixture = randomBytes(18).toString("hex");
const salt = randomBytes(16);
const env = {
  ASCEND_ACCESS:
    salt.toString("base64") +
    "." +
    pbkdf2Sync(fixture, salt, 100000, 32, "sha256").toString("base64"),
};
const submit = (password, ip, config = env, origin = "https://example.org") =>
  service.fetch(
    new Request("https://example.org/unlock", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "CF-Connecting-IP": ip,
        origin,
      },
      body: JSON.stringify({ password }),
    }),
    config,
  );
test("Only sign-in is served to fresh visitors", async () => {
  for (const path of [
    "/",
    "/index.html",
    "/?v=1",
    "/#journal",
    "/#psychology",
  ]) {
    const response = await service.fetch(
      new Request("https://example.org" + path),
      env,
    );
    assert.equal(await response.text(), "gate");
    assert.match(response.headers.get("Cache-Control"), /no-store/);
  }
  for (const path of [
    "/unlock",
    "/dist/index.html",
    "/server/index.js",
    "/dashboard",
    "/docs/index.html",
    "/Ascend.zip",
  ]) {
    const response = await service.fetch(
      new Request("https://example.org" + path),
      env,
    );
    assert.ok(response.status >= 400);
    assert.equal(await response.text(), "");
  }
});
test("Unlock requires the exact password, fails closed, and never sets a cookie", async () => {
  const ip = "192.0.2.1";
  for (const [password, status] of [
    [null, 400],
    ["", 400],
    [fixture + " ", 401],
    ["wrong", 401],
    [fixture, 200],
  ]) {
    const r = await submit(password, ip);
    assert.equal(r.status, status);
    assert.equal(r.headers.get("set-cookie"), null);
    assert.match(r.headers.get("Cache-Control"), /no-store/);
    assert.equal(await r.text(), status === 200 ? "test dashboard" : "");
  }
  assert.equal((await submit(fixture, ip, {})).status, 503);
  assert.equal(
    (await submit(fixture, ip, env, "https://other.invalid")).status,
    403,
  );
});
test("Repeated invalid attempts are throttled without blocking unrelated visitors", async () => {
  const ip = "192.0.2.2";
  for (let i = 0; i < 6; i++)
    assert.equal((await submit("invalid", ip)).status, 401);
  const r = await submit("invalid", ip);
  assert.equal(r.status, 429);
  assert.equal(r.headers.get("Retry-After"), "60");
  assert.equal((await submit(fixture, "192.0.2.3")).status, 200);
});
