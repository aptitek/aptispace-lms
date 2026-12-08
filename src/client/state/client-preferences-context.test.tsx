import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { I18nextProvider, useTranslation } from "react-i18next";
import { afterEach, describe, expect, test, vi } from "vitest";
import { createAppI18n } from "../i18n/instance";
import {
  LOCALE_STORAGE_KEY,
  THEME_STORAGE_KEY,
  type StorageLike,
} from "../preferences/local-preferences";
import {
  ClientPreferencesProvider,
  useClientPreferences,
} from "./client-preferences-context";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

function createStorage(): StorageLike & {
  readonly read: (k: string) => string | null;
} {
  const store = new Map<string, string>();
  return {
    getItem: (k) => store.get(k) ?? null,
    setItem: (k, v) => {
      store.set(k, v);
    },
    read: (k) => store.get(k) ?? null,
  };
}

function PreferencesProbe() {
  const prefs = useClientPreferences();
  const { t } = useTranslation();
  return (
    <div>
      <span data-testid="probe-theme">{prefs.themeMode}</span>
      <span data-testid="probe-locale">{prefs.locale}</span>
      <span data-testid="probe-copy">{t("nav.schools")}</span>
      <button
        type="button"
        data-testid="toggle-theme"
        onClick={prefs.toggleThemeMode}
      >
        Theme
      </button>
      <button
        type="button"
        data-testid="toggle-locale"
        onClick={prefs.toggleLocale}
      >
        Locale
      </button>
    </div>
  );
}

describe("ClientPreferencesProvider", () => {
  test("initializes defaults dark+en and toggles theme/locale in localStorage without network requests", () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    const storage = createStorage();
    const i18n = createAppI18n("en");

    render(
      <I18nextProvider i18n={i18n}>
        <ClientPreferencesProvider
          env={{ storage, matchMedia: null, languages: [] }}
        >
          <PreferencesProbe />
        </ClientPreferencesProvider>
      </I18nextProvider>,
    );

    expect(screen.getByTestId("probe-theme").textContent).toBe("dark");
    expect(screen.getByTestId("probe-locale").textContent).toBe("en");
    expect(screen.getByTestId("probe-copy").textContent).toBe("Schools");
    expect(document.documentElement.getAttribute("data-color-mode")).toBe(
      "dark",
    );

    fireEvent.click(screen.getByTestId("toggle-theme"));
    expect(screen.getByTestId("probe-theme").textContent).toBe("light");
    expect(storage.read(THEME_STORAGE_KEY)).toBe("light");
    expect(document.documentElement.getAttribute("data-color-mode")).toBe(
      "light",
    );

    fireEvent.click(screen.getByTestId("toggle-locale"));
    expect(screen.getByTestId("probe-locale").textContent).toBe("fr");
    expect(storage.read(LOCALE_STORAGE_KEY)).toBe("fr");
    expect(screen.getByTestId("probe-copy").textContent).toBe("Écoles");
    expect(document.documentElement.lang).toBe("fr");

    expect(fetchSpy).not.toHaveBeenCalled();
  });
});
