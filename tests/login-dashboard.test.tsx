import { cleanup, render, screen } from "@testing-library/react";
import axe from "axe-core";
import { I18nextProvider } from "react-i18next";
import { createRoutesStub, MemoryRouter } from "react-router";
import { afterEach, describe, expect, test } from "vitest";
import { DashboardOverview } from "../app/routes/_app._index";
import PublicLayout from "../app/routes/_public";
import LoginRoute from "../app/routes/_public.login";
import { createAppI18n } from "../src/client/i18n/instance";
import { createBrowserClientRuntime } from "../src/client/runtime";
import { ClientPreferencesProvider } from "../src/client/state/client-preferences-context";
import { SystemStatusProvider } from "../src/client/state/system-status-context";
import type { AppBootstrapPayload } from "../src/core/contracts/settings";

afterEach(() => {
  cleanup();
});

const SAMPLE_BOOTSTRAP: AppBootstrapPayload = {
  user: {
    id: "018bcfe5-6800-7abc-8def-112233445566",
    email: "camille.martin@aptispace.edu",
    firstName: "Camille",
    lastName: "Martin",
    displayName: "Camille Martin",
    avatarUrl: null,
    globalRole: "student",
    affiliations: [
      {
        id: "aff_1",
        institutionId: "inst_1",
        institutionName: "Institut AptiTek",
        cohortId: "coh_1",
        cohortName: "M2 Cloud & Sécurité",
        role: "student",
      },
    ],
  },
  preferences: {
    locale: "fr",
    themeName: "solarized",
    themeMode: "light",
    motionPreference: "full",
    contrastPreference: "standard",
    etag: 'W/"pref-01"',
    updatedAt: 1_700_000_000_000,
  },
  etag: 'W/"boot-01"',
  loadedAt: 1_700_000_000_000,
};

describe("Login & Dashboard views (offline detection & WCAG axe-core)", () => {
  test("renders Login view with offline detection and zero axe-core violations", async () => {
    const i18n = createAppI18n("fr");
    const offlineRuntime = createBrowserClientRuntime(false);

    const Stub = createRoutesStub([
      {
        path: "/",
        Component: PublicLayout,
        children: [{ path: "login", Component: LoginRoute }],
      },
    ]);

    const { container } = render(
      <I18nextProvider i18n={i18n}>
        <ClientPreferencesProvider
          env={{ storage: null, matchMedia: null, languages: ["fr-FR"] }}
        >
          <SystemStatusProvider runtime={offlineRuntime}>
            <Stub initialEntries={["/login"]} />
          </SystemStatusProvider>
        </ClientPreferencesProvider>
      </I18nextProvider>,
    );

    expect(await screen.findByTestId("login-offline-banner")).toBeTruthy();
    const submitBtn = screen.getByTestId("login-submit-btn");
    expect(submitBtn.hasAttribute("disabled")).toBe(true);

    const axeRes = await axe.run(container);
    expect(axeRes.violations).toEqual([]);
  });

  test("renders Dashboard view with user affiliations, ETag, and zero axe-core violations", async () => {
    const i18n = createAppI18n("fr");
    const runtime = createBrowserClientRuntime(true);

    const { container } = render(
      <I18nextProvider i18n={i18n}>
        <SystemStatusProvider runtime={runtime}>
          <MemoryRouter initialEntries={["/"]}>
            <DashboardOverview bootstrap={SAMPLE_BOOTSTRAP} />
          </MemoryRouter>
        </SystemStatusProvider>
      </I18nextProvider>,
    );

    expect(screen.getByTestId("dashboard-etag-text").textContent).toContain(
      'W/"boot-01"',
    );
    expect(screen.getByText("M2 Cloud & Sécurité")).toBeTruthy();

    const axeRes = await axe.run(container);
    expect(axeRes.violations).toEqual([]);
  });
});
