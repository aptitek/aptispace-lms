import { describe, expect, test } from "vitest";
import {
  AppBootstrapPayloadSchema,
  PatchPreferencesInputSchema,
} from "./settings";

describe("settings contracts (Zod v4)", () => {
  test("requires at least one preference field on patch and validates bootstrap payload", () => {
    expect(PatchPreferencesInputSchema.safeParse({}).success).toBe(false);
    expect(
      PatchPreferencesInputSchema.safeParse({
        locale: "en",
        themeMode: "dark",
      }).success,
    ).toBe(true);

    const bootstrap = AppBootstrapPayloadSchema.safeParse({
      user: {
        id: "u1",
        email: "student@aptispace.io",
        firstName: "Camille",
        lastName: "Martin",
        displayName: "Camille Martin",
        avatarUrl: null,
        globalRole: "student",
        affiliations: [],
      },
      preferences: {
        locale: "fr",
        themeName: "solarized",
        themeMode: "system",
        motionPreference: "full",
        contrastPreference: "standard",
        etag: "W/\"pref-1\"",
        updatedAt: 1_700_000_000_000,
      },
      etag: "W/\"boot-1\"",
      loadedAt: 1_700_000_000_000,
    });
    expect(bootstrap.success).toBe(true);
  });
});
