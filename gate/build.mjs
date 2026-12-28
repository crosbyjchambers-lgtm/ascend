import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { randomBytes, pbkdf2Sync, createCipheriv } from "node:crypto";
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";
process.chdir(fileURLToPath(new URL("..", import.meta.url)));
const text = (p) => readFileSync(p, "utf8");
const data = (p, mime) =>
  "data:" + mime + ";base64," + readFileSync(p).toString("base64");
const font = (name) =>
  data(
    "node_modules/@fontsource-variable/" +
      name +
      "/files/" +
      name +
      "-latin-wght-normal.woff2",
    "font/woff2",
  );
const style = text("gate/style.css")
  .replace("$space", font("space-grotesk"))
  .replace("$inter", font("inter"))
  .replace("$portal", data("gate/portal.webp", "image/webp"));
const page = (unlock) =>
  text("gate/gate.html")
    .replace("/* gate-style */", () => style)
    .replace("/* gate-script */", () =>
      text("gate/access.js").replace("/* unlock-function */", () => unlock),
    );
const raw = text("dist/index.html");
const js = raw.match(/<script type="module"[^>]*>([\s\S]+?)<\/script>/)?.[1];
const css = raw.match(/<style[^>]*>([\s\S]+?)<\/style>/)?.[1];
if (!js || !css || !js.includes("lockAscend") || !css.includes(".layout"))
  throw new Error(
    "Run npm run build first, then check the single-file output.",
  );
const bundle = JSON.stringify({ js, css });
const online = page(text("gate/network.js"));
mkdirSync("dist/server", { recursive: true });
writeFileSync(
  "dist/server/index.js",
  text("gate/worker.js")
    .replace('/* sign-in */ ""', () => JSON.stringify(online))
    .replace('/* dashboard */ ""', () => JSON.stringify(bundle)),
);
writeFileSync("dist/gate.html", online);

// Optional personal copy. Never put this artifact or the verifier in a public repo.
if (process.argv.includes("--personal")) {
  const password = readFileSync(0, "utf8");
  if (!password || password.length > 128)
    throw new Error("Expected a single password through stdin.");
  const b64 = (b) => b.toString("base64");
  const salt = randomBytes(16),
    iv = randomBytes(12);
  const key = pbkdf2Sync(password, salt, 600000, 32, "sha256");
  const cipher = createCipheriv("aes-256-gcm", key, iv);
  const ciphertext = Buffer.concat([
    cipher.update(bundle, "utf8"),
    cipher.final(),
    cipher.getAuthTag(),
  ]);
  const sealed = JSON.stringify({
    salt: b64(salt),
    iv: b64(iv),
    ciphertext: b64(ciphertext),
  });
  writeFileSync(
    resolve("dist/Ascend.html"),
    page(
      text("gate/offline.js").replace("/* sealed-app */ null", () => sealed),
    ),
    { mode: 0o600 },
  );
}
