import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { I18nextProvider } from "react-i18next";
import { afterEach, describe, expect, test, vi } from "vitest";
import { createAppI18n } from "../../client/i18n/instance";
import { LandingPreferenceSwitches } from "./LandingPreferenceSwitches";

afterEach(() => {
  cleanup();
});

describe("LandingPreferenceSwitches", () => {
  test("renders theme, language, and aurora effects reapti switches and dispatches toggles", () => {
    const i18n = createAppI18n("en");
    const onToggleTheme = vi.fn();
    const onToggleLocale = vi.fn();
    const onToggleEffects = vi.fn();

    render(
      <I18nextProvider i18n={i18n}>
        <LandingPreferenceSwitches
          themeMode="dark"
          locale="en"
          effectsEnabled
          onToggleTheme={onToggleTheme}
          onToggleLocale={onToggleLocale}
          onToggleEffects={onToggleEffects}
        />
      </I18nextProvider>,
    );

    const themeSwitch = screen.getByTestId("landing-theme-switch");
    const localeSwitch = screen.getByTestId("landing-locale-switch");
    const effectsSwitch = screen.getByTestId("landing-effects-switch");

    expect(themeSwitch.getAttribute("data-checked")).toBe("true");
    expect(localeSwitch.getAttribute("data-checked")).toBe("false");
    expect(effectsSwitch.getAttribute("data-checked")).toBe("true");
    expect(themeSwitch.getAttribute("data-size")).toBe("medium");
    expect(localeSwitch.getAttribute("data-size")).toBe("medium");
    expect(effectsSwitch.getAttribute("data-size")).toBe("medium");

    fireEvent(themeSwitch, new Event("change", { bubbles: true }));
    fireEvent(localeSwitch, new Event("change", { bubbles: true }));
    fireEvent(effectsSwitch, new Event("change", { bubbles: true }));

    expect(onToggleTheme).toHaveBeenCalledTimes(1);
    expect(onToggleLocale).toHaveBeenCalledTimes(1);
    expect(onToggleEffects).toHaveBeenCalledTimes(1);
  });
});
