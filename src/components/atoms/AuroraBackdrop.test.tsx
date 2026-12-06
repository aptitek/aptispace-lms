import { cleanup, render, screen } from "@testing-library/react";
import { I18nextProvider } from "react-i18next";
import { afterEach, describe, expect, test } from "vitest";
import { createAppI18n } from "../../client/i18n/instance";
import {
  AuroraBackdrop,
  resolveAuroraBackdropProps,
} from "./AuroraBackdrop";

afterEach(() => {
  cleanup();
});

describe("AuroraBackdrop", () => {
  test("renders non-interactive reapti AuroraBackground with frozen fallback in happy-dom", () => {
    const i18n = createAppI18n("en");
    render(
      <I18nextProvider i18n={i18n}>
        <AuroraBackdrop themeMode="dark" />
      </I18nextProvider>,
    );

    const aurora = screen.getByTestId("onboarding-aurora");
    expect(aurora.getAttribute("data-mode")).toBe("fallback");
    expect(aurora.getAttribute("data-light-mode")).toBe("false");
    expect(aurora.getAttribute("aria-label")).toBe(
      "Ambient Solarized aurora backdrop",
    );
  });

  test("tunes readability-safe opacity and lightMode across dark and light themes", () => {
    const darkCfg = resolveAuroraBackdropProps("dark");
    const lightCfg = resolveAuroraBackdropProps("light");

    expect(darkCfg.mouseInteraction).toBe(false);
    expect(darkCfg.lightMode).toBe(false);
    expect(darkCfg.opacity).toBeLessThanOrEqual(0.5);

    expect(lightCfg.mouseInteraction).toBe(false);
    expect(lightCfg.lightMode).toBe(true);
    expect(lightCfg.opacity).toBeLessThan(darkCfg.opacity);
  });
});
