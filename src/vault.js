const bytes = (n) => crypto.getRandomValues(new Uint8Array(n));
const decode = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
function encode(arr) {
  let out = "";
  for (let i = 0; i < arr.length; i += 8192)
    out += String.fromCharCode(...arr.subarray(i, i + 8192));
  return btoa(out);
}
export async function unlock(password, vault) {
  const salt = vault ? vault.salt : encode(bytes(16));
  const raw = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveKey"],
  );
  const key = await crypto.subtle.deriveKey(
    { name: "PBKDF2", salt: decode(salt), iterations: 600000, hash: "SHA-256" },
    raw,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );
  const entries = vault
    ? JSON.parse(
        new TextDecoder().decode(
          await crypto.subtle.decrypt(
            { name: "AES-GCM", iv: decode(vault.iv) },
            key,
            decode(vault.body),
          ),
        ),
      )
    : [];
  return { key, salt, entries };
}
export async function seal({ key, salt, entries }) {
  const iv = bytes(12);
  const body = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    key,
    new TextEncoder().encode(JSON.stringify(entries)),
  );
  return { salt, iv: encode(iv), body: encode(new Uint8Array(body)) };
}
