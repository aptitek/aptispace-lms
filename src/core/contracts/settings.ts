import { z } from "zod";
import { AuthenticatedUserSchema } from "./user";

export const SupportedLocaleSchema = z.enum(["fr", "en"]);
export type SupportedLocale = z.infer<typeof SupportedLocaleSchema>;

export const SupportedThemeNameSchema = z.enum(["solarized", "debug"]);
export type SupportedThemeName = z.infer<typeof SupportedThemeNameSchema>;

export const SupportedThemeModeSchema = z.enum(["light", "dark", "system"]);
export type SupportedThemeMode = z.infer<typeof SupportedThemeModeSchema>;

export const MotionPreferenceSchema = z.enum(["full", "reduced"]);
export type MotionPreference = z.infer<typeof MotionPreferenceSchema>;

export const ContrastPreferenceSchema = z.enum(["standard", "high"]);
export type ContrastPreference = z.infer<typeof ContrastPreferenceSchema>;

export const UserPreferencesSchema = z.object({
  locale: SupportedLocaleSchema,
  themeName: SupportedThemeNameSchema,
  themeMode: SupportedThemeModeSchema,
  motionPreference: MotionPreferenceSchema,
  contrastPreference: ContrastPreferenceSchema,
  etag: z.string().min(1).max(80),
  updatedAt: z.number().int().nonnegative(),
});
export type UserPreferences = z.infer<typeof UserPreferencesSchema>;

export const PatchPreferencesInputSchema = z
  .object({
    locale: SupportedLocaleSchema.optional(),
    themeName: SupportedThemeNameSchema.optional(),
    themeMode: SupportedThemeModeSchema.optional(),
    motionPreference: MotionPreferenceSchema.optional(),
    contrastPreference: ContrastPreferenceSchema.optional(),
  })
  .refine((obj) => Object.values(obj).some((value) => value !== undefined), {
    error: "At least one preference field is required",
  });
export type PatchPreferencesInput = z.infer<typeof PatchPreferencesInputSchema>;

export const AppBootstrapPayloadSchema = z.object({
  user: AuthenticatedUserSchema,
  preferences: UserPreferencesSchema,
  etag: z.string().min(1).max(80),
  loadedAt: z.number().int().nonnegative(),
});
export type AppBootstrapPayload = z.infer<typeof AppBootstrapPayloadSchema>;
