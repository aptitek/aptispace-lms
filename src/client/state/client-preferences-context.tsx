import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";
import { useTranslation } from "react-i18next";
import type { ThemeMode } from "reapti";
import type { SupportedLocale } from "../../core/contracts/settings";
import {
  applyClientPreferencesToDom,
  DEFAULT_CLIENT_EFFECTS_ENABLED,
  DEFAULT_CLIENT_LOCALE,
  DEFAULT_CLIENT_THEME_MODE,
  persistEffectsEnabled,
  persistLocale,
  persistThemeMode,
  resolveInitialPreferences,
  type BrowserPreferenceEnv,
  type ClientPreferences,
  type StorageLike,
} from "../preferences/local-preferences";

function resolveInitialState(
  prefEnv?: BrowserPreferenceEnv,
): ClientPreferences {
  if (prefEnv) return resolveInitialPreferences(prefEnv);
  return {
    themeMode: DEFAULT_CLIENT_THEME_MODE,
    locale: DEFAULT_CLIENT_LOCALE,
    effectsEnabled: DEFAULT_CLIENT_EFFECTS_ENABLED,
  };
}

function useThemeAndLocaleActions(
  setPrefs: Dispatch<SetStateAction<ClientPreferences>>,
  storage: StorageLike | null | undefined,
) {
  const setThemeMode = useCallback(
    (mode: ThemeMode) => {
      persistThemeMode(mode, storage);
      setPrefs((prev) => ({ ...prev, themeMode: mode }));
    },
    [setPrefs, storage],
  );
  const toggleThemeMode = useCallback(() => {
    setPrefs((prev) => {
      const next: ThemeMode = prev.themeMode === "dark" ? "light" : "dark";
      persistThemeMode(next, storage);
      return { ...prev, themeMode: next };
    });
  }, [setPrefs, storage]);
  const setLocale = useCallback(
    (locale: SupportedLocale) => {
      persistLocale(locale, storage);
      setPrefs((prev) => ({ ...prev, locale }));
    },
    [setPrefs, storage],
  );
  const toggleLocale = useCallback(() => {
    setPrefs((prev) => {
      const next: SupportedLocale = prev.locale === "fr" ? "en" : "fr";
      persistLocale(next, storage);
      return { ...prev, locale: next };
    });
  }, [setPrefs, storage]);
  return useMemo(
    () => ({ setThemeMode, toggleThemeMode, setLocale, toggleLocale }),
    [setLocale, setThemeMode, toggleLocale, toggleThemeMode],
  );
}

function useEffectsActions(
  setPrefs: Dispatch<SetStateAction<ClientPreferences>>,
  storage: StorageLike | null | undefined,
) {
  const setEffectsEnabled = useCallback(
    (effectsEnabled: boolean) => {
      persistEffectsEnabled(effectsEnabled, storage);
      setPrefs((prev) => ({ ...prev, effectsEnabled }));
    },
    [setPrefs, storage],
  );
  const toggleEffects = useCallback(() => {
    setPrefs((prev) => {
      const next = !prev.effectsEnabled;
      persistEffectsEnabled(next, storage);
      return { ...prev, effectsEnabled: next };
    });
  }, [setPrefs, storage]);
  return useMemo(
    () => ({ setEffectsEnabled, toggleEffects }),
    [setEffectsEnabled, toggleEffects],
  );
}

type PreferenceActions = ReturnType<typeof useThemeAndLocaleActions> &
  ReturnType<typeof useEffectsActions>;
type ClientPreferencesController = ClientPreferences & PreferenceActions;

const ClientPreferencesReactContext =
  createContext<ClientPreferencesController | null>(null);

export function ClientPreferencesProvider(props: {
  readonly children: ReactNode;
  readonly env?: BrowserPreferenceEnv;
}) {
  const { i18n } = useTranslation();
  const [prefs, setPrefs] = useState<ClientPreferences>(() =>
    resolveInitialState(props.env),
  );
  const baseActions = useThemeAndLocaleActions(setPrefs, props.env?.storage);
  const effectsActions = useEffectsActions(setPrefs, props.env?.storage);

  useEffect(() => {
    if (props.env) return;
    const resolved = resolveInitialPreferences();
    setPrefs((prev) =>
      prev.themeMode === resolved.themeMode &&
      prev.locale === resolved.locale &&
      prev.effectsEnabled === resolved.effectsEnabled
        ? prev
        : resolved,
    );
  }, [props.env]);

  useEffect(() => {
    applyClientPreferencesToDom(prefs);
    if (i18n.language !== prefs.locale) {
      void i18n.changeLanguage(prefs.locale);
    }
  }, [i18n, prefs]);

  const value = useMemo<ClientPreferencesController>(
    () => ({
      themeMode: prefs.themeMode,
      locale: prefs.locale,
      effectsEnabled: prefs.effectsEnabled,
      ...baseActions,
      ...effectsActions,
    }),
    [
      baseActions,
      effectsActions,
      prefs.effectsEnabled,
      prefs.locale,
      prefs.themeMode,
    ],
  );

  return (
    <ClientPreferencesReactContext.Provider value={value}>
      {props.children}
    </ClientPreferencesReactContext.Provider>
  );
}

export function useClientPreferences(): ClientPreferencesController {
  const ctx = useContext(ClientPreferencesReactContext);
  if (!ctx) {
    throw new Error(
      "useClientPreferences requires ClientPreferencesProvider",
    );
  }
  return ctx;
}
