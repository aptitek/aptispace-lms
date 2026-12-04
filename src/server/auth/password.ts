import {
  base64UrlToBytes,
  bytesToBase64Url,
  timingSafeEqualBytes,
} from "./crypto";

const PBKDF2_ALGO = "pbkdf2-sha256";
const DEFAULT_ITERATIONS = 100_000;
const MIN_ITERATIONS = 10_000;
const MAX_ITERATIONS = 250_000;
const SALT_BYTES = 16;
const DERIVED_BITS = 256;

async function derivePbkdf2Bytes(
  password: string,
  salt: Uint8Array,
  iterations: number,
): Promise<Uint8Array> {
  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"],
  );
  const saltBuffer = new Uint8Array(salt.byteLength);
  saltBuffer.set(salt);
  const bits = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      hash: "SHA-256",
      salt: saltBuffer,
      iterations,
    },
    keyMaterial,
    DERIVED_BITS,
  );
  return new Uint8Array(bits);
}

export async function hashPassword(
  password: string,
  iterations = DEFAULT_ITERATIONS,
): Promise<string> {
  const safeIterations = Math.max(
    MIN_ITERATIONS,
    Math.min(MAX_ITERATIONS, Math.floor(iterations)),
  );
  const salt = new Uint8Array(SALT_BYTES);
  crypto.getRandomValues(salt);
  const derived = await derivePbkdf2Bytes(password, salt, safeIterations);
  return `$${PBKDF2_ALGO}$i=${safeIterations}$${bytesToBase64Url(salt)}$${bytesToBase64Url(derived)}`;
}

function parseIterationsPart(segment: string): number | null {
  const match = /^i=(\d+)$/.exec(segment);
  if (!match) return null;
  const count = Number(match[1]);
  if (count < MIN_ITERATIONS || count > MAX_ITERATIONS) return null;
  return count;
}

function decodeSaltAndExpected(saltPart: string, hashPart: string) {
  const salt = base64UrlToBytes(saltPart);
  const expected = base64UrlToBytes(hashPart);
  if (!salt || !expected) return null;
  if (salt.length < 16 || expected.length !== 32) return null;
  return { salt, expected };
}

function parseStoredHash(storedHash: string) {
  const parts = storedHash.split("$");
  if (parts.length !== 5 || parts[1] !== PBKDF2_ALGO) return null;
  const iterations = parseIterationsPart(parts[2] ?? "");
  if (iterations === null) return null;
  const buffers = decodeSaltAndExpected(parts[3] ?? "", parts[4] ?? "");
  if (!buffers) return null;
  return { iterations, ...buffers };
}

export async function verifyPassword(
  password: string,
  storedHash: string | null | undefined,
): Promise<boolean> {
  if (!storedHash || password.length === 0 || password.length > 256) {
    return false;
  }
  const parsed = parseStoredHash(storedHash);
  if (!parsed) return false;
  const derived = await derivePbkdf2Bytes(
    password,
    parsed.salt,
    parsed.iterations,
  );
  return timingSafeEqualBytes(derived, parsed.expected);
}
