import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import axe from "axe-core";
import { I18nextProvider } from "react-i18next";
import { createRoutesStub, RouterContextProvider } from "react-router";
import { afterEach, describe, expect, test } from "vitest";
import PublicLayout from "../app/routes/_public";
import { loader as authGitHubLoader } from "../app/routes/_public.auth-github";
import LoginRoute from "../app/routes/_public.login";
import OnboardingRoute from "../app/routes/_public.onboarding";
import SchoolsRoute from "../app/routes/_public.schools";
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

afterEach(() => {
  cleanup();
});

function createMemoryStorage(
  initial: Readonly<Record<string, string>> = {},
): StorageLike {
  const store = new Map<string, string>(Object.entries(initial));
  return {
    getItem: (key) => store.get(key) ?? null,
    setItem: (key, value) => {
      store.set(key, value);
    },
  };
}

function renderPublicFlow(options: {
  readonly initialPath: string;
  readonly env: BrowserPreferenceEnv;
}) {
  const i18n = createAppI18n("en");
  const runtime = createBrowserClientRuntime(true);
  const Stub = createRoutesStub([
    {
      path: "/",
      Component: PublicLayout,
      children: [
        { path: "login", Component: LoginRoute },
        { path: "onboarding", Component: OnboardingRoute },
        { path: "schools", Component: SchoolsRoute },
      ],
    },
  ]);

  return render(
    <I18nextProvider i18n={i18n}>
      <ClientPreferencesProvider env={options.env}>
        <SystemStatusProvider runtime={runtime}>
          <Stub initialEntries={[options.initialPath]} />
        </SystemStatusProvider>
      </ClientPreferencesProvider>
    </I18nextProvider>,
  );
}

function commitEditableField(testId: string, nextValue: string) {
  fireEvent.click(screen.getByTestId(`${testId}-edit-btn`));
  const valueEl = screen.getByTestId(`${testId}-value`);
  valueEl.textContent = nextValue;
  fireEvent.input(valueEl);
  fireEvent.keyDown(valueEl, { key: "Enter" });
}

describe("Dev Onboarding flow (GitHub CTA -> Editable ID-1 Card & WCAG axe-core)", () => {
  test("navigates from Login GitHub button to Onboarding and completes the ID-1 card", async () => {
    const storage = createMemoryStorage();
    renderPublicFlow({
      initialPath: "/login",
      env: { storage, matchMedia: null, languages: ["en-US"] },
    });

    const githubBtn = await screen.findByTestId("login-submit-btn");
    fireEvent.click(githubBtn);

    await screen.findByTestId("onboarding-workspace");
    expect(screen.queryByTestId("landing-galaxy")).toBeNull();
    expect(screen.queryByTestId("jwst-credit-chip")).toBeNull();
    expect(screen.getByTestId("onboarding-progress-chip").textContent).toContain(
      "0 / 3 Completed",
    );

    const submitBtn = screen.getByTestId("onboarding-submit-btn");
    expect(submitBtn.hasAttribute("disabled")).toBe(true);

    commitEditableField("id-card-first-name", "Camille");
    expect(
      screen.getByTestId("requirement-firstName").getAttribute("data-status"),
    ).toBe("complete");
    commitEditableField("id-card-family-name", "Martin");
    expect(
      screen.getByTestId("requirement-familyName").getAttribute("data-status"),
    ).toBe("complete");
    expect(
      screen.getByTestId("requirement-email").getAttribute("data-status"),
    ).toBe("complete");

    await waitFor(() => {
      expect(
        screen.getByTestId("onboarding-submit-btn").hasAttribute("disabled"),
      ).toBe(false);
    });

    expect(screen.getByTestId("mrz-zone-code").textContent).toContain(
      "MARTIN<<CAMILLE",
    );
    const flipBtn = screen.getByTestId("identity-card-flip-btn");
    fireEvent.click(flipBtn);
    expect(
      screen.getByTestId("identity-flip-card").getAttribute("data-flipped"),
    ).toBe("true");
    expect(screen.getByTestId("onboarding-progress-chip").textContent).toContain(
      "Ready to Continue",
    );

    fireEvent.click(screen.getByTestId("onboarding-submit-btn"));
    await screen.findByTestId("schools-workspace");
    expect(screen.getByTestId("schools-item-grid")).toBeTruthy();
    expect(screen.getByTestId("schools-cohort-timeline")).toBeTruthy();
  });

  test("redirects /auth/github directly to /onboarding in dev mode", () => {
    const context = new RouterContextProvider();
    const plainUrl = "http://localhost:5173/auth/github";
    const plainRes = authGitHubLoader({
      request: new Request(plainUrl),
      url: new URL(plainUrl),
      pattern: "auth/github",
      params: {},
      context,
    });
    expect(plainRes.status).toBe(302);
    expect(plainRes.headers.get("Location")).toBe("/onboarding");

    const redirectUrl =
      "http://localhost:5173/auth/github?redirect=%2Fdashboard";
    const withRedirectRes = authGitHubLoader({
      request: new Request(redirectUrl),
      url: new URL(redirectUrl),
      pattern: "auth/github",
      params: {},
      context,
    });
    expect(withRedirectRes.status).toBe(302);
    expect(withRedirectRes.headers.get("Location")).toBe(
      "/onboarding?redirect=%2Fdashboard",
    );
  });

  test("passes axe-core audit with zero violations in Dark (EN) and Light (FR) modes", async () => {
    const darkView = renderPublicFlow({
      initialPath: "/onboarding",
      env: {
        storage: createMemoryStorage({ [THEME_STORAGE_KEY]: "dark" }),
        matchMedia: null,
        languages: ["en-US"],
      },
    });
    await screen.findByTestId("editable-identity-card");
    const darkAxe = await axe.run(darkView.container);
    expect(darkAxe.violations).toEqual([]);
    cleanup();

    const lightView = renderPublicFlow({
      initialPath: "/onboarding",
      env: {
        storage: createMemoryStorage({
          [THEME_STORAGE_KEY]: "light",
          [LOCALE_STORAGE_KEY]: "fr",
        }),
        matchMedia: null,
        languages: ["fr-FR"],
      },
    });
    await screen.findByTestId("editable-identity-card");
    const lightAxe = await axe.run(lightView.container);
    expect(lightAxe.violations).toEqual([]);
  });
});
