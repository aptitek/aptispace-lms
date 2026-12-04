import { and, eq } from "drizzle-orm";
import { LoginInputSchema } from "../../core/contracts/auth";
import type {
  AppBootstrapPayload,
  UserPreferences,
} from "../../core/contracts/settings";
import type { AuthenticatedUser } from "../../core/contracts/user";
import {
  createAppError,
  err,
  ok,
  type Result,
} from "../../core/errors/app-error";
import type { AppDatabase } from "../db/client";
import {
  affiliations,
  cohorts,
  institutions,
  userSettings,
  users,
  type UserRecord,
  type UserSettingsRecord,
} from "../db/schema";
import { avatarKeyToPublicPath } from "../storage/r2";
import { sha256Hex } from "./crypto";
import { verifyPassword } from "./password";
import {
  checkLoginRateLimit,
  clearLoginRateLimit,
  deriveRateLimitScopeKey,
  recordLoginFailure,
} from "./security";
import { createOpaqueSession } from "./session";

export async function computeSettingsEtag(
  userId: string,
  updatedAt: number,
): Promise<string> {
  const hash = await sha256Hex(`${userId}:${updatedAt}`);
  return `W/"${hash.slice(0, 16)}"`;
}

export function buildDefaultPreferences(
  etag: string,
  nowMs: number,
): UserPreferences {
  return {
    locale: "fr",
    themeName: "solarized",
    themeMode: "system",
    motionPreference: "full",
    contrastPreference: "standard",
    etag,
    updatedAt: nowMs,
  };
}

function toPreferencesDto(
  row: UserSettingsRecord | undefined,
  fallbackEtag: string,
  nowMs: number,
): UserPreferences {
  if (!row) {
    return buildDefaultPreferences(fallbackEtag, nowMs);
  }
  return {
    locale: row.locale,
    themeName: row.themeName,
    themeMode: row.themeMode,
    motionPreference: row.motionPreference,
    contrastPreference: row.contrastPreference,
    etag: row.etag,
    updatedAt: row.updatedAt,
  };
}

export function resolveUserDisplayName(user: {
  readonly displayName: string | null;
  readonly firstName: string;
  readonly lastName: string;
}): string {
  const custom = user.displayName?.trim();
  if (custom) return custom;
  return `${user.firstName.trim()} ${user.lastName.trim()}`.trim();
}

async function fetchBootstrapBatch(db: AppDatabase, userId: string) {
  const userQuery = db.select().from(users).where(eq(users.id, userId)).limit(1);
  const affiliationsQuery = db
    .select({
      id: affiliations.id,
      institutionId: affiliations.institutionId,
      institutionName: institutions.name,
      cohortId: affiliations.cohortId,
      cohortName: cohorts.name,
      role: affiliations.role,
    })
    .from(affiliations)
    .innerJoin(institutions, eq(affiliations.institutionId, institutions.id))
    .leftJoin(cohorts, eq(affiliations.cohortId, cohorts.id))
    .where(and(eq(affiliations.userId, userId), eq(affiliations.state, "active")));
  const settingsQuery = db
    .select()
    .from(userSettings)
    .where(eq(userSettings.userId, userId))
    .limit(1);

  const results = await db.batch([userQuery, affiliationsQuery, settingsQuery]);
  return {
    userRow: results[0][0] as UserRecord | undefined,
    affiliationRows: results[1],
    settingRow: results[2][0],
  };
}

export async function loadAppBootstrap(
  db: AppDatabase,
  userId: string,
  nowMs = Date.now(),
): Promise<Result<AppBootstrapPayload>> {
  const { userRow, affiliationRows, settingRow } = await fetchBootstrapBatch(
    db,
    userId,
  );
  if (!userRow || userRow.accountStatus !== "active") {
    return err(createAppError({ code: "AUTH_UNAUTHORIZED" }));
  }

  const fallbackEtag = await computeSettingsEtag(userId, userRow.updatedAt);
  const preferences = toPreferencesDto(settingRow, fallbackEtag, nowMs);
  const bootEtag = await computeSettingsEtag(
    `${userRow.id}:${userRow.updatedAt}`,
    preferences.updatedAt,
  );

  const userDto: AuthenticatedUser = {
    id: userRow.id,
    email: userRow.email,
    firstName: userRow.firstName,
    lastName: userRow.lastName,
    displayName: resolveUserDisplayName(userRow),
    avatarUrl: avatarKeyToPublicPath(userRow.avatarKey),
    globalRole: userRow.globalRole,
    affiliations: affiliationRows,
  };

  return ok({
    user: userDto,
    preferences,
    etag: bootEtag,
    loadedAt: nowMs,
  });
}

async function findActiveVerifiedUser(
  db: AppDatabase,
  email: string,
  password: string,
): Promise<Result<UserRecord>> {
  const rows = await db
    .select()
    .from(users)
    .where(eq(users.email, email))
    .limit(1);
  const candidate = rows[0];
  const valid = await verifyPassword(password, candidate?.passwordHash);
  if (!candidate || !valid) {
    return err(createAppError({ code: "AUTH_INVALID_CREDENTIALS" }));
  }
  if (candidate.accountStatus !== "active") {
    return err(createAppError({ code: "AUTH_FORBIDDEN" }));
  }
  return ok(candidate);
}

export async function authenticateUserByPassword(options: {
  readonly db: AppDatabase;
  readonly rawInput: unknown;
  readonly requestUrl: string;
  readonly userAgent: string | null;
  readonly clientIp: string | null;
  readonly nowMs?: number;
}) {
  const parsed = LoginInputSchema.safeParse(options.rawInput);
  if (!parsed.success) {
    return err(createAppError({ code: "VALIDATION_FAILED" }));
  }

  const nowMs = options.nowMs ?? Date.now();
  const scopeKey = await deriveRateLimitScopeKey(
    parsed.data.email,
    options.clientIp,
  );
  const rlCheck = await checkLoginRateLimit(options.db, scopeKey, nowMs);
  if (!rlCheck.ok) return rlCheck;

  const userRes = await findActiveVerifiedUser(
    options.db,
    parsed.data.email,
    parsed.data.password,
  );
  if (!userRes.ok) {
    if (userRes.error.code === "AUTH_INVALID_CREDENTIALS") {
      await recordLoginFailure(options.db, scopeKey, nowMs);
    }
    return userRes;
  }

  await clearLoginRateLimit(options.db, scopeKey);
  const createdSession = await createOpaqueSession(options.db, {
    userId: userRes.data.id,
    requestUrl: options.requestUrl,
    userAgent: options.userAgent,
    clientIp: options.clientIp,
    nowMs,
  });

  return ok({
    userId: userRes.data.id,
    redirectTo: parsed.data.redirectTo ?? "/",
    setCookieHeader: createdSession.setCookieHeader,
  });
}
