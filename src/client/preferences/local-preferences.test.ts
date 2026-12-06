import { describe, expect, test } from "vitest";
import {
  applyClientPreferencesToDom,
  DEFAULT_CLIENT_EFFECTS_ENABLED,
  DEFAULT_CLIENT_LOCALE,
  DEFAULT_CLIENT_THEME_MODE,
  EFFECTS_STORAGE_KEY,
  LOCALE_STORAGE_KEY,
  persistEffectsEnabled,
  persistLocale,
  persistThemeMode,
  resolveInitialEffectsEnabled,
  resolveInitialLocale,
  resolveInitialPreferences,
  resolveInitialThemeMode,
  THEME_STORAGE_KEY,
  type StorageLike,
} from "./local-preferences";

function createMemoryStorage(
  initial: Readonly<Record<string, string>> = {},
): StorageLike {
  const map = new Map<string, string>(Object.entries(initial));
  return {
    getItem: (key) => map.get(key) ?? null,
    setItem: (key, value) => {
      map.set(key, value);
    },
  };
}

function createThrowingStorage(): StorageLike {
  return {
    getItem: () => {
      throw new Error("storage blocked");
    },
    setItem: () => {
      throw new Error("storage blocked");
    },
  };
}

const makeMatchMedia = (mode: "dark" | "light" | "none") => (q: string) => ({
  matches:
    (mode === "dark" && q === "(prefers-color-scheme: dark)") ||
    (mode === "light" && q === "(prefers-color-scheme: light)"),
});

describe("local-preferences initial resolution matrix", () => {
  test("prioritizes explicit localStorage over matchMedia and defaults for theme", () => {
    const lightStorage = createMemoryStorage({ [THEME_STORAGE_KEY]: "light" });
    expect(
      resolveInitialThemeMode({
        storage: lightStorage,
        matchMedia: makeMatchMedia("dark"),
      }),
    ).toBe("light");

    const darkStorage = createMemoryStorage({ [THEME_STORAGE_KEY]: "dark" });
    expect(
      resolveInitialThemeMode({
        storage: darkStorage,
        matchMedia: makeMatchMedia("light"),
      }),
    ).toBe("dark");
  });

  test("falls back to matchMedia when localStorage is empty or invalid, then defaults to dark", () => {
    const invalidStorage = createMemoryStorage({
      [THEME_STORAGE_KEY]: "sepia",
    });
    expect(
      resolveInitialThemeMode({
        storage: invalidStorage,
        matchMedia: makeMatchMedia("light"),
      }),
    ).toBe("light");

    expect(
      resolveInitialThemeMode({
        storage: createMemoryStorage(),
        matchMedia: makeMatchMedia("dark"),
      }),
    ).toBe("dark");

    expect(
      resolveInitialThemeMode({
        storage: createMemoryStorage(),
        matchMedia: makeMatchMedia("none"),
      }),
    ).toBe(DEFAULT_CLIENT_THEME_MODE);

    expect(
      resolveInitialThemeMode({
        storage: createThrowingStorage(),
        matchMedia: null,
      }),
    ).toBe("dark");
  });

  test("prioritizes explicit localStorage over navigator.languages and defaults to en", () => {
    const frStorage = createMemoryStorage({ [LOCALE_STORAGE_KEY]: "fr" });
    expect(
      resolveInitialLocale({
        storage: frStorage,
        languages: ["en-US", "en"],
      }),
    ).toBe("fr");

    const enStorage = createMemoryStorage({ [LOCALE_STORAGE_KEY]: "en" });
    expect(
      resolveInitialLocale({
        storage: enStorage,
        languages: ["fr-FR", "fr"],
      }),
    ).toBe("en");
  });

  test("resolves navigator.languages for fr/en and defaults to en for unsupported languages", () => {
    expect(
      resolveInitialLocale({
        storage: createMemoryStorage(),
        languages: ["de-DE", "fr-CA", "en-US"],
      }),
    ).toBe("fr");

    expect(
      resolveInitialLocale({
        storage: createMemoryStorage(),
        languages: ["es-ES", "en-GB", "fr-FR"],
      }),
    ).toBe("en");

    expect(
      resolveInitialLocale({
        storage: createMemoryStorage(),
        languages: ["ja-JP", "de-DE"],
      }),
    ).toBe(DEFAULT_CLIENT_LOCALE);

    expect(
      resolveInitialLocale({
        storage: createThrowingStorage(),
        languages: [],
      }),
    ).toBe("en");
  });

  test("resolves effects preference from localStorage, prefers-reduced-motion, or default true", () => {
    expect(
      resolveInitialEffectsEnabled({
        storage: createMemoryStorage({ [EFFECTS_STORAGE_KEY]: "false" }),
      }),
    ).toBe(false);
    expect(
      resolveInitialEffectsEnabled({
        storage: createMemoryStorage({ [EFFECTS_STORAGE_KEY]: "true" }),
        matchMedia: (q) => ({ matches: q === "(prefers-reduced-motion: reduce)" }),
      }),
    ).toBe(true);
    expect(
      resolveInitialEffectsEnabled({
        storage: createMemoryStorage(),
        matchMedia: (q) => ({ matches: q === "(prefers-reduced-motion: reduce)" }),
      }),
    ).toBe(false);
    expect(
      resolveInitialEffectsEnabled({ storage: createMemoryStorage() }),
    ).toBe(DEFAULT_CLIENT_EFFECTS_ENABLED);
  });

  test("persists values safely and applies theme + lang + data-effects to documentElement", () => {
    const storage = createMemoryStorage();
    expect(persistThemeMode("light", storage)).toBe(true);
    expect(persistLocale("fr", storage)).toBe(true);
    expect(persistEffectsEnabled(false, storage)).toBe(true);
    expect(resolveInitialPreferences({ storage })).toEqual({
      themeMode: "light",
      locale: "fr",
      effectsEnabled: false,
    });

    expect(persistThemeMode("dark", createThrowingStorage())).toBe(false);
    expect(persistLocale("en", null)).toBe(false);
    expect(persistEffectsEnabled(true, null)).toBe(false);

    applyClientPreferencesToDom({
      themeMode: "dark",
      locale: "en",
      effectsEnabled: false,
    });
    expect(document.documentElement.getAttribute("data-color-mode")).toBe(
      "dark",
    );
    expect(document.documentElement.getAttribute("data-theme")).toBe(
      "solarized",
    );
    expect(document.documentElement.lang).toBe("en");
    expect(document.documentElement.getAttribute("data-effects")).toBe("off");
  });
});
