import { and, desc, eq, gt, isNull, ne } from "drizzle-orm";
import type { ActiveSessionSummary } from "../../core/contracts/auth";
import { createUuidV7 } from "../../core/id/uuidv7";
import type { AppDatabase } from "../db/client";
import { authSessions, type AuthSessionRecord } from "../db/schema";
import { generateOpaqueToken, sha256Hex } from "./crypto";

export const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;
const PROD_COOKIE_NAME = "__Host-session";
const DEV_COOKIE_NAME = "aptispace_dev_session";

export function resolveSessionCookieName(requestUrl: string): string {
  return requestUrl.startsWith("https:") ? PROD_COOKIE_NAME : DEV_COOKIE_NAME;
}

export function formatSessionCookie(
  rawToken: string,
  requestUrl: string,
  maxAgeSeconds = Math.floor(SESSION_TTL_MS / 1000),
): string {
  const name = resolveSessionCookieName(requestUrl);
  const secureAttr = name === PROD_COOKIE_NAME ? "; Secure" : "";
  return `${name}=${rawToken}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAgeSeconds}${secureAttr}`;
}

export function formatClearSessionCookie(requestUrl: string): string {
  const name = resolveSessionCookieName(requestUrl);
  const secureAttr = name === PROD_COOKIE_NAME ? "; Secure" : "";
  return `${name}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0; Expires=Thu, 01 Jan 1970 00:00:00 GMT${secureAttr}`;
}

export function extractRawSessionToken(
  cookieHeader: string | null,
  requestUrl: string,
): string | null {
  if (!cookieHeader) return null;
  const expectedName = resolveSessionCookieName(requestUrl);
  for (const part of cookieHeader.split(";")) {
    const trimmed = part.trim();
    if (trimmed.startsWith(`${expectedName}=`)) {
      const value = trimmed.slice(expectedName.length + 1).trim();
      return value.length >= 20 && value.length <= 128 ? value : null;
    }
  }
  return null;
}

export function shouldExtendSession(
  lastExtendedAt: number,
  expiresAt: number,
  nowMs: number,
): boolean {
  const remainingMs = expiresAt - nowMs;
  const totalWindowMs = expiresAt - lastExtendedAt;
  if (remainingMs <= 0 || totalWindowMs <= 0) {
    return false;
  }
  return remainingMs * 2 < totalWindowMs;
}

function detectBrowserFamily(ua: string): string {
  if (ua.includes("Firefox")) return "Firefox";
  if (ua.includes("Edg/")) return "Edge";
  if (ua.includes("Chrome")) return "Chrome";
  if (ua.includes("Safari")) return "Safari";
  return "Browser";
}

function detectOsFamily(ua: string): string {
  if (ua.includes("Linux")) return "Linux";
  if (ua.includes("Mac OS")) return "macOS";
  if (ua.includes("Windows")) return "Windows";
  if (ua.includes("Android")) return "Android";
  if (ua.includes("iPhone")) return "iOS";
  return "Device";
}

export function summarizeDeviceLabel(userAgent: string | null): string {
  if (!userAgent) return "Unknown Browser";
  const normalized = userAgent.slice(0, 180);
  return `${detectBrowserFamily(normalized)} • ${detectOsFamily(normalized)}`;
}

interface CreateSessionInput {
  readonly userId: string;
  readonly requestUrl: string;
  readonly userAgent: string | null;
  readonly clientIp: string | null;
  readonly nowMs?: number;
}

export async function createOpaqueSession(
  db: AppDatabase,
  input: CreateSessionInput,
) {
  const nowMs = input.nowMs ?? Date.now();
  const rawToken = generateOpaqueToken(32);
  const sessionTokenHash = await sha256Hex(rawToken);
  const ipHash = input.clientIp ? await sha256Hex(`ip:${input.clientIp}`) : null;
  const expiresAt = nowMs + SESSION_TTL_MS;
  const sessionId = createUuidV7(nowMs);

  await db.insert(authSessions).values({
    id: sessionId,
    userId: input.userId,
    sessionTokenHash,
    userAgent: input.userAgent?.slice(0, 250) ?? null,
    ipHash,
    deviceLabel: summarizeDeviceLabel(input.userAgent),
    issuedAt: nowMs,
    expiresAt,
    lastExtendedAt: nowMs,
    revokedAt: null,
  });

  return {
    sessionId,
    expiresAt,
    setCookieHeader: formatSessionCookie(rawToken, input.requestUrl),
  };
}

interface ResolvedSessionResult {
  readonly session: AuthSessionRecord;
  readonly renewedSetCookie: string | null;
}

export async function resolveSessionFromRequest(
  db: AppDatabase,
  request: { readonly url: string; readonly headers: Pick<Headers, "get"> },
  nowMs = Date.now(),
): Promise<ResolvedSessionResult | null> {
  const rawToken = extractRawSessionToken(
    request.headers.get("Cookie"),
    request.url,
  );
  if (!rawToken) return null;

  const tokenHash = await sha256Hex(rawToken);
  const rows = await db
    .select()
    .from(authSessions)
    .where(
      and(
        eq(authSessions.sessionTokenHash, tokenHash),
        isNull(authSessions.revokedAt),
        gt(authSessions.expiresAt, nowMs),
      ),
    )
    .limit(1);

  const session = rows[0];
  if (!session) return null;

  if (!shouldExtendSession(session.lastExtendedAt, session.expiresAt, nowMs)) {
    return { session, renewedSetCookie: null };
  }

  const nextExpiresAt = nowMs + SESSION_TTL_MS;
  await db
    .update(authSessions)
    .set({ expiresAt: nextExpiresAt, lastExtendedAt: nowMs })
    .where(eq(authSessions.id, session.id));

  return {
    session: { ...session, expiresAt: nextExpiresAt, lastExtendedAt: nowMs },
    renewedSetCookie: formatSessionCookie(rawToken, request.url),
  };
}

export async function revokeSessionById(
  db: AppDatabase,
  sessionId: string,
  nowMs = Date.now(),
): Promise<void> {
  await db
    .update(authSessions)
    .set({ revokedAt: nowMs })
    .where(eq(authSessions.id, sessionId));
}

export async function revokeOtherUserSessions(
  db: AppDatabase,
  userId: string,
  currentSessionId: string,
  nowMs = Date.now(),
): Promise<void> {
  await db
    .update(authSessions)
    .set({ revokedAt: nowMs })
    .where(
      and(
        eq(authSessions.userId, userId),
        ne(authSessions.id, currentSessionId),
        isNull(authSessions.revokedAt),
      ),
    );
}

export async function listActiveUserSessions(
  db: AppDatabase,
  userId: string,
  currentSessionId: string,
  nowMs = Date.now(),
): Promise<ActiveSessionSummary[]> {
  const rows = await db
    .select({
      id: authSessions.id,
      deviceLabel: authSessions.deviceLabel,
      issuedAt: authSessions.issuedAt,
      expiresAt: authSessions.expiresAt,
      lastExtendedAt: authSessions.lastExtendedAt,
    })
    .from(authSessions)
    .where(
      and(
        eq(authSessions.userId, userId),
        isNull(authSessions.revokedAt),
        gt(authSessions.expiresAt, nowMs),
      ),
    )
    .orderBy(desc(authSessions.lastExtendedAt))
    .limit(25);

  return rows.map((row) => ({
    ...row,
    isCurrent: row.id === currentSessionId,
  }));
}
