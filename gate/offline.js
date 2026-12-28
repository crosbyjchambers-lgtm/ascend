// This variant works without a server and never sends the passphrase anywhere.
async function unlock(password) {
  const { salt, iv, ciphertext } = /* sealed-app */ null;
  const asBytes = (b64) => {
    const s = atob(b64);
    const bytes = new Uint8Array(s.length);
    for (let i = 0; i < s.length; i++) bytes[i] = s.charCodeAt(i);
    return bytes;
  };
  const material = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveKey"],
  );
  const key = await crypto.subtle.deriveKey(
    {
      name: "PBKDF2",
      salt: asBytes(salt),
      iterations: 600000,
      hash: "SHA-256",
    },
    material,
    { name: "AES-GCM", length: 256 },
    false,
    ["decrypt"],
  );
  const bytes = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: asBytes(iv) },
    key,
    asBytes(ciphertext),
  );
  return JSON.parse(new TextDecoder().decode(bytes));
}
