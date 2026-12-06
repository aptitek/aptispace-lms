import { applyTheme, type ThemeMode } from "reapti";
import type { SupportedLocale } from "../../core/contracts/settings";

export const THEME_STORAGE_KEY = "aptispace.themeMode";
export const LOCALE_STORAGE_KEY = "aptispace.locale";
export const EFFECTS_STORAGE_KEY = "aptispace.effectsEnabled";
export const DEFAULT_CLIENT_THEME_MODE: ThemeMode = "dark";
export const DEFAULT_CLIENT_LOCALE: SupportedLocale = "en";
export const DEFAULT_CLIENT_EFFECTS_ENABLED = true;

export type StorageLike = Pick<Storage, "getItem" | "setItem">;

type MatchMediaLike = (query: string) => { readonly matches: boolean };

export type BrowserPreferenceEnv = {
  readonly storage?: StorageLike | null;
  readonly matchMedia?: MatchMediaLike | null;
  readonly languages?: readonly string[] | null;
};

export interface ClientPreferences {
  readonly themeMode: ThemeMode;
  readonly locale: SupportedLocale;
  readonly effectsEnabled: boolean;
}

function readStoredValue(
  storage: StorageLike | null | undefined,
  key: string,
): string | null {
  if (!storage) return null;
  try {
    return storage.getItem(key);
  } catch {
    return null;
  }
}

function writeStoredValue(
  storage: StorageLike | null | undefined,
  key: string,
  value: string,
): boolean {
  if (!storage) return false;
  try {
    storage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

function parseStoredThemeMode(raw: string | null): ThemeMode | null {
  if (raw === "dark" || raw === "light") return raw;
  return null;
}

function parseStoredLocale(raw: string | null): SupportedLocale | null {
  if (raw === "fr" || raw === "en") return raw;
  return null;
}

function parseStoredEffectsEnabled(raw: string | null): boolean | null {
  if (raw === "true") return true;
  if (raw === "false") return false;
  return null;
}

function matchSupportedLanguageTag(tag: string): SupportedLocale | null {
  const normalized = tag.trim().toLowerCase();
  if (normalized === "fr" || normalized.startsWith("fr-")) return "fr";
  if (normalized === "en" || normalized.startsWith("en-")) return "en";
  return null;
}

function resolveTargetStorage(
  override: StorageLike | null | undefined,
): StorageLike | null {
  if (override !== undefined) return override;
  if (typeof window === "undefined") return null;
  return window.localStorage;
}

function readNavigatorLanguages(): readonly string[] {
  if (typeof navigator === "undefined") return [];
  if (navigator.languages && navigator.languages.length > 0) {
    return navigator.languages;
  }
  if (navigator.language) {
    return [navigator.language];
  }
  return [];
}

function readBrowserPreferenceEnv(): BrowserPreferenceEnv {
  if (typeof window === "undefined") {
    return {};
  }
  const matchMedia =
    typeof window.matchMedia === "function"
      ? (q: string) => window.matchMedia(q)
      : null;

  return {
    storage: window.localStorage,
    matchMedia,
    languages: readNavigatorLanguages(),
  };
}

export function resolveInitialThemeMode(
  prefEnv: BrowserPreferenceEnv,
): ThemeMode {
  const stored = parseStoredThemeMode(
    readStoredValue(prefEnv.storage, THEME_STORAGE_KEY),
  );
  if (stored) return stored;

  if (typeof prefEnv.matchMedia === "function") {
    if (prefEnv.matchMedia("(prefers-color-scheme: dark)").matches) {
      return "dark";
    }
    if (prefEnv.matchMedia("(prefers-color-scheme: light)").matches) {
      return "light";
    }
  }
  return DEFAULT_CLIENT_THEME_MODE;
}

export function resolveInitialLocale(
  prefEnv: BrowserPreferenceEnv,
): SupportedLocale {
  const stored = parseStoredLocale(
    readStoredValue(prefEnv.storage, LOCALE_STORAGE_KEY),
  );
  if (stored) return stored;

  for (const tag of prefEnv.languages ?? []) {
    const matched = matchSupportedLanguageTag(tag);
    if (matched) return matched;
  }
  return DEFAULT_CLIENT_LOCALE;
}

export function resolveInitialEffectsEnabled(
  prefEnv: BrowserPreferenceEnv,
): boolean {
  const stored = parseStoredEffectsEnabled(
    readStoredValue(prefEnv.storage, EFFECTS_STORAGE_KEY),
  );
  if (stored !== null) return stored;

  if (
    typeof prefEnv.matchMedia === "function" &&
    prefEnv.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return false;
  }
  return DEFAULT_CLIENT_EFFECTS_ENABLED;
}

export function resolveInitialPreferences(
  prefEnv?: BrowserPreferenceEnv,
): ClientPreferences {
  const resolved = prefEnv ?? readBrowserPreferenceEnv();
  return {
    themeMode: resolveInitialThemeMode(resolved),
    locale: resolveInitialLocale(resolved),
    effectsEnabled: resolveInitialEffectsEnabled(resolved),
  };
}

export function persistThemeMode(
  mode: ThemeMode,
  storage?: StorageLike | null,
): boolean {
  return writeStoredValue(resolveTargetStorage(storage), THEME_STORAGE_KEY, mode);
}

export function persistLocale(
  locale: SupportedLocale,
  storage?: StorageLike | null,
): boolean {
  return writeStoredValue(
    resolveTargetStorage(storage),
    LOCALE_STORAGE_KEY,
    locale,
  );
}

export function persistEffectsEnabled(
  enabled: boolean,
  storage?: StorageLike | null,
): boolean {
  return writeStoredValue(
    resolveTargetStorage(storage),
    EFFECTS_STORAGE_KEY,
    String(enabled),
  );
}

export function applyClientPreferencesToDom(prefs: ClientPreferences): void {
  if (typeof document === "undefined") return;
  applyTheme(document.documentElement, "solarized", prefs.themeMode);
  document.documentElement.lang = prefs.locale;
  document.documentElement.setAttribute(
    "data-effects",
    prefs.effectsEnabled ? "on" : "off",
  );
}
