import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { I18nextProvider } from "react-i18next";
import { afterEach, describe, expect, test, vi } from "vitest";
import { createAppI18n } from "../../client/i18n/instance";
import { LandingNavRail } from "./LandingNavRail";

afterEach(() => {
  cleanup();
});

describe("LandingNavRail", () => {
  test("renders reapti PillNavRail in compact hover-pill mode with brand, switches, and diagnostic trigger", () => {
    const i18n = createAppI18n("en");
    const onToggleTheme = vi.fn();
    const onToggleLocale = vi.fn();
    const onOpenCenter = vi.fn();

    render(
      <I18nextProvider i18n={i18n}>
        <LandingNavRail
          themeMode="dark"
          locale="en"
          status="synced"
          pendingCount={0}
          incidentCount={0}
          isCenterOpen={false}
          onToggleTheme={onToggleTheme}
          onToggleLocale={onToggleLocale}
          onOpenCenter={onOpenCenter}
        />
      </I18nextProvider>,
    );

    const pillRail = screen.getByTestId("landing-pill-nav-rail");
    expect(pillRail.getAttribute("data-mode")).toBe("compact");
    expect(pillRail.getAttribute("data-side")).toBe("left");
    expect(
      screen.getByTestId("landing-pill-nav-rail-pill-schools"),
    ).toBeTruthy();
    expect(screen.getByTestId("landing-pill-nav-rail-home-pill")).toBeTruthy();
    expect(screen.getByTestId("landing-rail-favicon").getAttribute("src")).toBe(
      "/favicon.svg",
    );
    expect(
      screen.getByTestId("landing-rail-brand-wordmark").textContent,
    ).toBe("AptiSpace");

    fireEvent.click(screen.getByTestId("rail-diagnostic-trigger"));
    expect(onOpenCenter).toHaveBeenCalledTimes(1);
  });
});
