import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import axe from "axe-core";
import { I18nextProvider } from "react-i18next";
import { createRoutesStub, MemoryRouter, Outlet, Route, Routes } from "react-router";
import { afterEach, describe, expect, test } from "vitest";
import SettingsLayoutRoute from "../app/routes/_app.settings";
import SettingsPreferencesRoute from "../app/routes/_app.settings.preferences";
import SettingsProfileRoute from "../app/routes/_app.settings.profile";
import SettingsSecurityRoute from "../app/routes/_app.settings.security";
import { createAppI18n } from "../src/client/i18n/instance";
import { createBrowserClientRuntime } from "../src/client/runtime";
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
    affiliations: [],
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

function BootstrapOutletHost() {
  return <Outlet context={SAMPLE_BOOTSTRAP} />;
}

describe("Settings routes (Preferences Outbox, Profile R2 & Zero-Trust Security)", () => {
  test("coalesces rapid Preference changes into offline outbox and passes axe-core", async () => {
    const i18n = createAppI18n("fr");
    const runtime = createBrowserClientRuntime(false);

    const { container } = render(
      <I18nextProvider i18n={i18n}>
        <SystemStatusProvider runtime={runtime}>
          <MemoryRouter initialEntries={["/settings/preferences"]}>
            <Routes>
              <Route element={<BootstrapOutletHost />}>
                <Route path="settings" element={<SettingsLayoutRoute />}>
                  <Route
                    path="preferences"
                    element={<SettingsPreferencesRoute />}
                  />
                </Route>
              </Route>
            </Routes>
          </MemoryRouter>
        </SystemStatusProvider>
      </I18nextProvider>,
    );

    fireEvent.click(screen.getByTestId("pref-locale-en"));
    fireEvent.click(screen.getByTestId("pref-mode-dark"));
    expect(i18n.language).toBe("en");

    await new Promise((r) => setTimeout(r, 15));
    expect(runtime.outbox.getSnapshot().pendingCount).toBe(1);
    expect((await axe.run(container)).violations).toEqual([]);
  });

  test("renders Profile and Security settings views with zero axe-core violations", async () => {
    const i18n = createAppI18n("fr");
    const runtime = createBrowserClientRuntime(true);

    const StubProfile = createRoutesStub([
      {
        path: "/",
        Component: BootstrapOutletHost,
        children: [{ path: "profile", Component: SettingsProfileRoute }],
      },
    ]);

    const { container: profileContainer } = render(
      <I18nextProvider i18n={i18n}>
        <SystemStatusProvider runtime={runtime}>
          <StubProfile initialEntries={["/profile"]} />
        </SystemStatusProvider>
      </I18nextProvider>,
    );
    expect(await screen.findByTestId("settings-profile-view")).toBeTruthy();
    expect((await axe.run(profileContainer)).violations).toEqual([]);
    cleanup();

    const StubSecurity = createRoutesStub([
      {
        path: "/security",
        Component: SettingsSecurityRoute,
        loader: () => ({
          sessions: [
            {
              id: "s_1",
              deviceLabel: "Firefox • Linux",
              issuedAt: 1_700_000_000_000,
              expiresAt: 1_700_600_000_000,
              lastExtendedAt: 1_700_000_000_000,
              isCurrent: true,
            },
            {
              id: "s_2",
              deviceLabel: "Safari • iOS",
              issuedAt: 1_700_000_000_000,
              expiresAt: 1_700_600_000_000,
              lastExtendedAt: 1_700_000_000_000,
              isCurrent: false,
            },
          ],
        }),
      },
    ]);

    const { container: securityContainer } = render(
      <I18nextProvider i18n={i18n}>
        <SystemStatusProvider runtime={runtime}>
          <StubSecurity initialEntries={["/security"]} />
        </SystemStatusProvider>
      </I18nextProvider>,
    );
    expect(await screen.findByTestId("revoke-other-sessions-btn")).toBeTruthy();
    expect((await axe.run(securityContainer)).violations).toEqual([]);
  });
});
