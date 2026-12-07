import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import axe from "axe-core";
import { I18nextProvider } from "react-i18next";
import { createRoutesStub } from "react-router";
import { afterEach, describe, expect, test, vi } from "vitest";
import PublicLayout from "../app/routes/_public";
import LoginRoute from "../app/routes/_public.login";
import { createAppI18n } from "../src/client/i18n/instance";
import {
  LOCALE_STORAGE_KEY,
  THEME_STORAGE_KEY,
  type BrowserPreferenceEnv,
  type StorageLike,
} from "../src/client/preferences/local-preferences";
import { createBrowserClientRuntime } from "../src/client/runtime";
import { ClientPreferencesProvider } from "../src/client/state/client-preferences-context";
import { SystemStatusProvider } from "../src/client/state/system-status-context";
import { createAppError } from "../src/core/errors/app-error";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

function createMemoryStorage(
  initial: Readonly<Record<string, string>> = {},
): StorageLike & { readonly read: (key: string) => string | null } {
  const store = new Map<string, string>(Object.entries(initial));
  return {
    getItem: (key) => store.get(key) ?? null,
    setItem: (key, value) => {
      store.set(key, value);
    },
    read: (key) => store.get(key) ?? null,
  };
}

function renderLanding(options: {
  readonly env: BrowserPreferenceEnv;
  readonly online?: boolean;
}) {
  const i18n = createAppI18n("en");
  const runtime = createBrowserClientRuntime(options.online ?? true);
  const Stub = createRoutesStub([
    {
      path: "/",
      Component: PublicLayout,
      children: [{ path: "login", Component: LoginRoute }],
    },
  ]);

  const rendered = render(
    <I18nextProvider i18n={i18n}>
      <ClientPreferencesProvider env={options.env}>
        <SystemStatusProvider runtime={runtime}>
          <Stub initialEntries={["/login"]} />
        </SystemStatusProvider>
      </ClientPreferencesProvider>
    </I18nextProvider>,
  );

  return { ...rendered, runtime, i18n };
}

describe("Landing / Login Page (Galaxy 6-spikes, NavRail, Switches, Diagnostic & axe-core)", () => {
  test("toggles dark/light and en/fr switches via localStorage with zero network calls", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    const storage = createMemoryStorage();

    renderLanding({
      env: { storage, matchMedia: null, languages: [] },
    });

    const galaxy = await screen.findByTestId("landing-galaxy");
    expect(galaxy.getAttribute("data-spikes")).toBe("6");
    expect(galaxy.getAttribute("data-mode")).toBe("fallback");

    expect(document.documentElement.getAttribute("data-color-mode")).toBe(
      "dark",
    );
    expect(screen.getByTestId("aptitek-footer-chip").textContent).toContain(
      "Made by",
    );
    const effectsSwitch = screen.getByTestId("landing-effects-switch");
    fireEvent(effectsSwitch, new Event("change", { bubbles: true }));
    await waitFor(() => {
      expect(screen.getByTestId("aptitek-footer-chip").textContent).toContain(
        "JWST Deep Field",
      );
    });
    expect(screen.getByAltText("NASA logo").getAttribute("src")).toBe(
      "/nasa-logo.svg",
    );
    expect(screen.getByTestId("login-submit-btn").textContent).toContain(
      "Continue with GitHub",
    );

    const themeSwitch = screen.getByTestId("landing-theme-switch");
    const localeSwitch = screen.getByTestId("landing-locale-switch");

    fireEvent(themeSwitch, new Event("change", { bubbles: true }));
    await waitFor(() => {
      expect(document.documentElement.getAttribute("data-color-mode")).toBe(
        "light",
      );
    });
    expect(storage.read(THEME_STORAGE_KEY)).toBe("light");

    fireEvent(localeSwitch, new Event("change", { bubbles: true }));
    await waitFor(() => {
      expect(document.documentElement.lang).toBe("fr");
    });
    expect(storage.read(LOCALE_STORAGE_KEY)).toBe("fr");
    expect(screen.getByTestId("aptitek-footer-chip").textContent).toContain(
      "Créé par",
    );
    expect(screen.getByTestId("login-submit-btn").textContent).toContain(
      "Continuer avec GitHub",
    );

    expect(fetchSpy).not.toHaveBeenCalled();
  });

  test("elevates discreet NavRail diagnostic trigger when a frontend error is captured", async () => {
    const storage = createMemoryStorage();
    const { runtime } = renderLanding({
      env: { storage, matchMedia: null, languages: ["en-US"] },
    });

    const badge = await screen.findByTestId("rail-diagnostic");
    const trigger = screen.getByTestId("rail-diagnostic-trigger");
    expect(badge.getAttribute("data-tone")).toBe("muted");
    expect(badge.getAttribute("data-dim")).toBe("true");
    expect(badge.getAttribute("data-pulse")).toBe("true");

    fireEvent.click(trigger);
    expect(
      await screen.findByText("No active incidents detected in this session."),
    ).toBeTruthy();
    fireEvent.click(screen.getByTestId("diagnostic-close-btn"));

    await act(async () => {
      await runtime.telemetry.captureAppError(
        createAppError({ code: "NETWORK_TIMEOUT" }),
        "/login",
      );
    });

    await waitFor(() => {
      expect(badge.getAttribute("data-tone")).toBe("error");
    });
    expect(badge.getAttribute("data-dim")).toBe("false");
    expect(badge.textContent).toBe("×");

    fireEvent.click(trigger);
    expect(
      await screen.findByText(
        "The server took too long to respond. Automatic retry scheduled.",
      ),
    ).toBeTruthy();
  });

  test("passes axe-core audit with zero violations in both Dark and Light modes", async () => {
    const darkStorage = createMemoryStorage({ [THEME_STORAGE_KEY]: "dark" });
    const darkView = renderLanding({
      env: { storage: darkStorage, matchMedia: null, languages: ["en-US"] },
    });
    await screen.findByTestId("login-card");
    const darkAxe = await axe.run(darkView.container);
    expect(darkAxe.violations).toEqual([]);
    cleanup();

    const lightStorage = createMemoryStorage({
      [THEME_STORAGE_KEY]: "light",
      [LOCALE_STORAGE_KEY]: "fr",
    });
    const lightView = renderLanding({
      env: { storage: lightStorage, matchMedia: null, languages: ["fr-FR"] },
    });
    await screen.findByTestId("login-card");
    const lightAxe = await axe.run(lightView.container);
    expect(lightAxe.violations).toEqual([]);
  });
});
