export interface AuthSession {
  userId: string;
  displayName: string;
  email: string;
  role: "admin" | "instructor" | "student";
  githubId?: string | null;
  activeAffiliationId?: string | null;
  isImpersonating: boolean;
  realAdminUserId?: string | null;
  expiresAt: number;
}

export const SESSION_COOKIE_NAME = "aptispace_session";
export const OAUTH_STATE_COOKIE_NAME = "aptispace_oauth_state";

export interface AppContext {
  cloudflare?: {
    env?: Env;
    ctx?: unknown;
  };
  db?: import("~/db").Database;
}

export function getAppContext(context: unknown): AppContext {
  if (context && typeof context === "object") {
    return context as AppContext;
  }
  return {};
}

const DEFAULT_DEV_SECRET =
  "aptispace-dev-insecure-secret-key-change-in-production";
const DAYS_IN_WEEK = 7;
const HOURS_IN_DAY = 24;
const MINUTES_IN_HOUR = 60;
const SECONDS_IN_MINUTE = 60;
const MS_IN_SECOND = 1000;
const OAUTH_STATE_MINUTES = 10;
const BASE64_MODULO = 4;

const SESSION_DURATION_MS =
  DAYS_IN_WEEK *
  HOURS_IN_DAY *
  MINUTES_IN_HOUR *
  SECONDS_IN_MINUTE *
  MS_IN_SECOND; // 7 days
const OAUTH_STATE_DURATION_MS =
  OAUTH_STATE_MINUTES * SECONDS_IN_MINUTE * MS_IN_SECOND; // 10 minutes

/**
 * Encodes Uint8Array or ArrayBuffer to base64url string.
 */
function bufferToBase64Url(buffer: ArrayBuffer | Uint8Array): string {
  const bytes = buffer instanceof Uint8Array ? buffer : new Uint8Array(buffer);
  let binary = "";
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary)
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/={1,2}$/, "");
}

/**
 * Decodes base64url string to Uint8Array.
 */
function base64UrlToBuffer(base64url: string): Uint8Array {
  let base64 = base64url.replace(/-/g, "+").replace(/_/g, "/");
  while (base64.length % BASE64_MODULO !== 0) {
    base64 += "=";
  }
  const binary = atob(base64);
  const buffer = new ArrayBuffer(binary.length);
  const bytes = new Uint8Array(buffer);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

/**
 * Imports an HMAC-SHA256 signing key from string secret.
 */
async function getCryptoKey(secret: string): Promise<CryptoKey> {
  const encoder = new TextEncoder();
  const keyData = encoder.encode(secret || DEFAULT_DEV_SECRET);
  return globalThis.crypto.subtle.importKey(
    "raw",
    keyData,
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"],
  );
}

/**
 * Signs a payload string with HMAC-SHA256 and returns `payload.signature`.
 */
export async function signData(data: string, secret: string): Promise<string> {
  const key = await getCryptoKey(secret);
  const encoder = new TextEncoder();
  const dataBytes = encoder.encode(data);
  const signature = await globalThis.crypto.subtle.sign("HMAC", key, dataBytes);
  const payloadBase64 = bufferToBase64Url(dataBytes);
  const signatureBase64 = bufferToBase64Url(signature);
  return `${payloadBase64}.${signatureBase64}`;
}

/**
 * Verifies HMAC-SHA256 signature and returns original decoded string or null if invalid/tampered.
 */
export async function verifyAndExtract(
  signedToken: string,
  secret: string,
): Promise<string | null> {
  if (!signedToken || !signedToken.includes(".")) {
    return null;
  }

  const [payloadBase64, signatureBase64] = signedToken.split(".");
  if (!payloadBase64 || !signatureBase64) {
    return null;
  }

  try {
    const key = await getCryptoKey(secret);
    const payloadBytes = base64UrlToBuffer(payloadBase64);
    const signatureBytes = base64UrlToBuffer(signatureBase64);

    const isValid = await globalThis.crypto.subtle.verify(
      "HMAC",
      key,
      signatureBytes as BufferSource,
      payloadBytes as BufferSource,
    );

    if (!isValid) {
      return null;
    }

    const decoder = new TextDecoder();
    return decoder.decode(payloadBytes);
  } catch {
    return null;
  }
}

/**
 * Helper to parse a specific cookie value from Request headers.
 */
export function getCookieValue(
  request: Request,
  cookieName: string,
): string | null {
  const cookieHeader = request.headers.get("Cookie");
  if (!cookieHeader) {
    return null;
  }

  const cookies = cookieHeader.split(";");
  for (const cookie of cookies) {
    const [name, ...rest] = cookie.trim().split("=");
    if (name === cookieName) {
      return rest.join("=");
    }
  }
  return null;
}

/**
 * Creates signed session cookie header value.
 */
export async function createSessionCookie(
  session: Omit<AuthSession, "expiresAt"> & { expiresAt?: number },
  secret: string,
): Promise<string> {
  const expiresAt = session.expiresAt ?? Date.now() + SESSION_DURATION_MS;
  const fullSession: AuthSession = {
    ...session,
    expiresAt,
  };

  const serialized = JSON.stringify(fullSession);
  const signedToken = await signData(serialized, secret);
  const maxAgeSeconds = Math.floor((expiresAt - Date.now()) / MS_IN_SECOND);

  return `${SESSION_COOKIE_NAME}=${signedToken}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAgeSeconds}; Secure`;
}

/**
 * Parses and verifies the session cookie from a Request.
 */
export async function parseSessionCookie(
  request: Request,
  secret: string,
): Promise<AuthSession | null> {
  const signedToken = getCookieValue(request, SESSION_COOKIE_NAME);
  if (!signedToken) {
    return null;
  }

  const rawJson = await verifyAndExtract(signedToken, secret);
  if (!rawJson) {
    return null;
  }

  try {
    const session = JSON.parse(rawJson) as AuthSession;
    if (
      !session.userId ||
      !session.expiresAt ||
      session.expiresAt < Date.now()
    ) {
      return null;
    }
    return session;
  } catch {
    return null;
  }
}

/**
 * Returns header string to destroy the session cookie.
 */
export function destroySessionCookie(): string {
  return `${SESSION_COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0; Secure`;
}

/**
 * Creates signed OAuth state cookie header value.
 */
export async function createOauthStateCookie(
  state: string,
  secret: string,
): Promise<string> {
  const signed = await signData(state, secret);
  const maxAgeSeconds = Math.floor(OAUTH_STATE_DURATION_MS / MS_IN_SECOND);
  return `${OAUTH_STATE_COOKIE_NAME}=${signed}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAgeSeconds}; Secure`;
}

/**
 * Verifies OAuth state parameter against state cookie.
 */
export async function verifyOauthStateCookie(
  request: Request,
  stateFromQuery: string,
  secret: string,
): Promise<boolean> {
  if (!stateFromQuery) {
    return false;
  }

  const signedToken = getCookieValue(request, OAUTH_STATE_COOKIE_NAME);
  if (!signedToken) {
    return false;
  }

  const extractedState = await verifyAndExtract(signedToken, secret);
  return extractedState === stateFromQuery;
}

/**
 * Returns header string to destroy the OAuth state cookie.
 */
export function destroyOauthStateCookie(): string {
  return `${OAUTH_STATE_COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0; Secure`;
}

/**
 * Retrieves the current authenticated session.
 */
export async function getAuthSession(
  request: Request,
  secret?: string,
): Promise<AuthSession | null> {
  return parseSessionCookie(request, secret || DEFAULT_DEV_SECRET);
}

/**
 * Guard that requires an authenticated user or throws with 403 Forbidden response.
 */
export async function requireUser(
  request: Request,
  secret?: string,
): Promise<AuthSession> {
  const session = await getAuthSession(request, secret);
  if (!session) {
    throw new Response("Forbidden: Authentication required", { status: 403 });
  }
  return session;
}

/**
 * Guard that requires an admin role or throws with 403 Forbidden response.
 */
export async function requireAdmin(
  request: Request,
  secret?: string,
): Promise<AuthSession> {
  const session = await requireUser(request, secret);
  if (session.role !== "admin") {
    throw new Response("Forbidden: Admin access required", { status: 403 });
  }
  return session;
}
