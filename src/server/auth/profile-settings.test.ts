import { describe, expect, test } from "vitest";
import { mergePreferencesPatch } from "./profile-settings";

describe("profile-settings preference merging", () => {
  test("merges partial preference patches onto defaults or existing row", () => {
    const fromDefaults = mergePreferencesPatch(
      { locale: "en", contrastPreference: "high" },
      undefined,
      'W/"etag1"',
      1000,
    );
    expect(fromDefaults).toEqual({
      locale: "en",
      themeName: "solarized",
      themeMode: "system",
      motionPreference: "full",
      contrastPreference: "high",
      etag: 'W/"etag1"',
      updatedAt: 1000,
    });

    const fromExisting = mergePreferencesPatch(
      { themeMode: "dark" },
      {
        userId: "u1",
        locale: "en",
        themeName: "debug",
        themeMode: "light",
        motionPreference: "reduced",
        contrastPreference: "high",
        etag: 'W/"old"',
        updatedAt: 500,
      },
      'W/"etag2"',
      2000,
    );
    expect(fromExisting.themeName).toBe("debug");
    expect(fromExisting.themeMode).toBe("dark");
    expect(fromExisting.motionPreference).toBe("reduced");
  });
});
