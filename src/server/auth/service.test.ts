import { describe, expect, test } from "vitest";
import {
  buildDefaultPreferences,
  computeSettingsEtag,
  resolveUserDisplayName,
} from "./service";

describe("auth & bootstrap domain service helpers", () => {
  test("computes weak ETag digests, default preferences, and display name fallbacks", async () => {
    const etag1 = await computeSettingsEtag("u_1", 1_700_000_000_000);
    const etag2 = await computeSettingsEtag("u_1", 1_700_000_000_001);
    expect(etag1.startsWith('W/"')).toBe(true);
    expect(etag1).not.toBe(etag2);

    const defaults = buildDefaultPreferences(etag1, 1_700_000_000_000);
    expect(defaults.locale).toBe("fr");
    expect(defaults.themeName).toBe("solarized");
    expect(defaults.themeMode).toBe("system");

    expect(
      resolveUserDisplayName({
        displayName: "  Capt. Jean-Luc ",
        firstName: "Jean",
        lastName: "Picard",
      }),
    ).toBe("Capt. Jean-Luc");
    expect(
      resolveUserDisplayName({
        displayName: "   ",
        firstName: "Jean",
        lastName: "Picard",
      }),
    ).toBe("Jean Picard");
  });
});
