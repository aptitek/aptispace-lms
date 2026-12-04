import { eq } from "drizzle-orm";
import {
  PatchPreferencesInputSchema,
  type PatchPreferencesInput,
  type UserPreferences,
} from "../../core/contracts/settings";
import { UpdateProfileInputSchema } from "../../core/contracts/user";
import {
  createAppError,
  err,
  ok,
  type Result,
} from "../../core/errors/app-error";
import type { AppDatabase } from "../db/client";
import { userSettings, users, type UserSettingsRecord } from "../db/schema";
import {
  uploadUserAvatarToR2,
  type R2StorageClient,
} from "../storage/r2";
import { buildDefaultPreferences, computeSettingsEtag } from "./service";

function pickVisualFields(
  patch: PatchPreferencesInput,
  base: UserPreferences,
) {
  return {
    locale: patch.locale ?? base.locale,
    themeName: patch.themeName ?? base.themeName,
    themeMode: patch.themeMode ?? base.themeMode,
  };
}

function pickA11yFields(patch: PatchPreferencesInput, base: UserPreferences) {
  return {
    motionPreference: patch.motionPreference ?? base.motionPreference,
    contrastPreference: patch.contrastPreference ?? base.contrastPreference,
  };
}

export function mergePreferencesPatch(
  patch: PatchPreferencesInput,
  current: UserSettingsRecord | undefined,
  etag: string,
  nowMs: number,
): UserPreferences {
  const base = current
    ? {
        locale: current.locale,
        themeName: current.themeName,
        themeMode: current.themeMode,
        motionPreference: current.motionPreference,
        contrastPreference: current.contrastPreference,
        etag,
        updatedAt: nowMs,
      }
    : buildDefaultPreferences(etag, nowMs);

  return {
    ...pickVisualFields(patch, base),
    ...pickA11yFields(patch, base),
    etag,
    updatedAt: nowMs,
  };
}

async function updateUserProfileInDb(
  db: AppDatabase,
  userId: string,
  rawInput: unknown,
  nowMs = Date.now(),
): Promise<Result<{ readonly updatedAt: number }>> {
  const parsed = UpdateProfileInputSchema.safeParse(rawInput);
  if (!parsed.success) {
    return err(createAppError({ code: "VALIDATION_FAILED" }));
  }
  await db
    .update(users)
    .set({
      firstName: parsed.data.firstName,
      lastName: parsed.data.lastName,
      displayName: parsed.data.displayName,
      updatedAt: nowMs,
    })
    .where(eq(users.id, userId));
  return ok({ updatedAt: nowMs });
}

async function updateUserAvatarKeyInDb(
  db: AppDatabase,
  userId: string,
  avatarKey: string,
  nowMs = Date.now(),
): Promise<void> {
  await db
    .update(users)
    .set({ avatarKey, updatedAt: nowMs })
    .where(eq(users.id, userId));
}

export async function processProfileMultipartForm(options: {
  readonly db: AppDatabase;
  readonly bucket: R2StorageClient;
  readonly userId: string;
  readonly formData: FormData;
}): Promise<Result<"profile" | "avatar">> {
  if (options.formData.get("intent") === "upload_avatar") {
    const avatarEntry = options.formData.get("avatarFile");
    if (!(avatarEntry instanceof File) || avatarEntry.size === 0) {
      return err(createAppError({ code: "STORAGE_INVALID_ASSET" }));
    }
    const bytes = new Uint8Array(await avatarEntry.arrayBuffer());
    const uploadRes = await uploadUserAvatarToR2(options.bucket, {
      userId: options.userId,
      bytes,
      contentType: avatarEntry.type,
    });
    if (!uploadRes.ok) return uploadRes;
    await updateUserAvatarKeyInDb(
      options.db,
      options.userId,
      uploadRes.data.avatarKey,
    );
    return ok("avatar");
  }

  const updateRes = await updateUserProfileInDb(options.db, options.userId, {
    firstName: String(options.formData.get("firstName") ?? ""),
    lastName: String(options.formData.get("lastName") ?? ""),
    displayName: String(options.formData.get("displayName") ?? ""),
  });
  if (!updateRes.ok) return updateRes;
  return ok("profile");
}

export async function patchUserPreferencesInDb(
  db: AppDatabase,
  userId: string,
  rawInput: unknown,
  nowMs = Date.now(),
): Promise<Result<UserPreferences>> {
  const parsed = PatchPreferencesInputSchema.safeParse(rawInput);
  if (!parsed.success) {
    return err(createAppError({ code: "VALIDATION_FAILED" }));
  }

  const currentRows = await db
    .select()
    .from(userSettings)
    .where(eq(userSettings.userId, userId))
    .limit(1);
  const etag = await computeSettingsEtag(userId, nowMs);
  const merged = mergePreferencesPatch(
    parsed.data,
    currentRows[0],
    etag,
    nowMs,
  );

  await db
    .insert(userSettings)
    .values({ userId, ...merged })
    .onConflictDoUpdate({
      target: userSettings.userId,
      set: merged,
    });

  return ok(merged);
}
