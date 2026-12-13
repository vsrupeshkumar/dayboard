// Encryption helpers for the locked notes page. Plain Web Crypto, no dependencies.
// The secret key is never stored anywhere: it only derives an AES-GCM key.
const ITERATIONS = 600000;
const enc = new TextEncoder();
const dec = new TextDecoder();
const b64 = bytes => btoa(String.fromCharCode(...new Uint8Array(bytes)));
const unb64 = text => Uint8Array.from(atob(text), c => c.charCodeAt(0));

export async function deriveKey(secret, salt, iterations = ITERATIONS) {
  const base = await crypto.subtle.importKey('raw', enc.encode(secret), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey(
    {name: 'PBKDF2', salt, iterations, hash: 'SHA-256'},
    base, {name: 'AES-GCM', length: 256}, false, ['encrypt', 'decrypt']);
}

export async function seal(key, data) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = await crypto.subtle.encrypt({name: 'AES-GCM', iv}, key, enc.encode(JSON.stringify(data)));
  return {iv: b64(iv), ct: b64(ct)};
}

export async function open(key, blob) {
  const plain = await crypto.subtle.decrypt({name: 'AES-GCM', iv: unb64(blob.iv)}, key, unb64(blob.ct));
  return JSON.parse(dec.decode(plain));
}

// Create a brand-new vault record for `secret` holding `data`.
export async function createVault(secret, data, iterations = ITERATIONS) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const key = await deriveKey(secret, salt, iterations);
  return {record: {v: 1, iter: iterations, salt: b64(salt), blob: await seal(key, data)}, key};
}

// Returns {data, key}; throws if the secret is wrong or the record was tampered with.
export async function unlockVault(secret, record) {
  if (!record || record.v !== 1) throw new Error('Unknown vault format');
  const key = await deriveKey(secret, unb64(record.salt), record.iter);
  return {data: await open(key, record.blob), key};
}

export async function saveVault(record, key, data) {
  return {...record, blob: await seal(key, data)};
}
