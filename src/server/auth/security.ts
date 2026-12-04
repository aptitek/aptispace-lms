import { eq } from "drizzle-orm";
import type { UserRole } from "../../core/contracts/auth";
import {
  createAppError,
  err,
  ok,
  type Result,
} from "../../core/errors/app-error";
import type { AppDatabase } from "../db/client";
import { loginRateLimits } from "../db/schema";
import { sha256Hex } from "./crypto";

const SAFE_HTTP_METHODS = new Set(["GET", "HEAD", "OPTIONS"]);
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const MAX_FAILED_LOGIN_ATTEMPTS = 5;

interface CsrfCheckRequest {
  readonly method: string;
  readonly url: string;
  readonly headers: Pick<Headers, "get">;
}

export function verifyCsrfOrigin(request: CsrfCheckRequest): Result<void> {
  if (SAFE_HTTP_METHODS.has(request.method.toUpperCase())) {
    return ok(undefined);
  }
  const originHeader = request.headers.get("Origin");
  if (!originHeader) {
    return err(
      createAppError({
        code: "AUTH_CSRF_REJECTED",
        context: { reason: "missing_origin_header" },
      }),
    );
  }

  let expectedOrigin: string;
  let actualOrigin: string;
  try {
    expectedOrigin = new URL(request.url).origin;
    actualOrigin = new URL(originHeader).origin;
  } catch {
    return err(
      createAppError({
        code: "AUTH_CSRF_REJECTED",
        context: { reason: "malformed_origin" },
      }),
    );
  }

  if (actualOrigin !== expectedOrigin) {
    return err(
      createAppError({
        code: "AUTH_CSRF_REJECTED",
        context: { reason: "cross_origin_mismatch" },
      }),
    );
  }
  return ok(undefined);
}

export function requireRole(
  actualRole: UserRole,
  allowedRoles: readonly UserRole[],
): Result<void> {
  if (allowedRoles.includes(actualRole)) {
    return ok(undefined);
  }
  return err(
    createAppError({
      code: "AUTH_FORBIDDEN",
      context: { role: actualRole },
    }),
  );
}

export function extractClientIp(headers: Pick<Headers, "get">): string | null {
  const cfIp = headers.get("CF-Connecting-IP")?.trim();
  if (cfIp) return cfIp;
  const forwarded = headers.get("X-Forwarded-For")?.split(",")[0]?.trim();
  return forwarded || null;
}

export async function deriveRateLimitScopeKey(
  email: string,
  clientIp: string | null,
): Promise<string> {
  const normalized = `${email.trim().toLowerCase()}|${clientIp ?? "unknown"}`;
  const hash = await sha256Hex(`login-rl:${normalized}`);
  return `rl_${hash.slice(0, 32)}`;
}

export async function checkLoginRateLimit(
  db: AppDatabase,
  scopeKey: string,
  nowMs = Date.now(),
): Promise<Result<void>> {
  const rows = await db
    .select()
    .from(loginRateLimits)
    .where(eq(loginRateLimits.scopeKey, scopeKey))
    .limit(1);

  const entry = rows[0];
  if (!entry || !entry.lockedUntil || entry.lockedUntil <= nowMs) {
    return ok(undefined);
  }
  const retryAfterSeconds = Math.ceil((entry.lockedUntil - nowMs) / 1000);
  return err(
    createAppError({
      code: "AUTH_RATE_LIMITED",
      context: { retryAfterSeconds },
    }),
  );
}

export async function recordLoginFailure(
  db: AppDatabase,
  scopeKey: string,
  nowMs = Date.now(),
): Promise<void> {
  const rows = await db
    .select()
    .from(loginRateLimits)
    .where(eq(loginRateLimits.scopeKey, scopeKey))
    .limit(1);

  const existing = rows[0];
  const windowExpired =
    !existing || nowMs - existing.windowStartedAt > RATE_LIMIT_WINDOW_MS;
  const nextAttempts = windowExpired ? 1 : existing.attempts + 1;
  const windowStartedAt = windowExpired ? nowMs : existing.windowStartedAt;
  const lockedUntil =
    nextAttempts >= MAX_FAILED_LOGIN_ATTEMPTS
      ? nowMs + RATE_LIMIT_WINDOW_MS
      : null;

  await db
    .insert(loginRateLimits)
    .values({
      scopeKey,
      attempts: nextAttempts,
      windowStartedAt,
      lockedUntil,
      updatedAt: nowMs,
    })
    .onConflictDoUpdate({
      target: loginRateLimits.scopeKey,
      set: {
        attempts: nextAttempts,
        windowStartedAt,
        lockedUntil,
        updatedAt: nowMs,
      },
    });
}

export async function clearLoginRateLimit(
  db: AppDatabase,
  scopeKey: string,
): Promise<void> {
  await db
    .delete(loginRateLimits)
    .where(eq(loginRateLimits.scopeKey, scopeKey));
}
