import { cleanup, render, screen } from "@testing-library/react";
import { I18nextProvider } from "react-i18next";
import { afterEach, describe, expect, test } from "vitest";
import { createAppI18n } from "../../client/i18n/instance";
import {
  GalaxyBackdrop,
  LANDING_GALAXY_SPIKES,
  resolveGalaxyBackdropConfig,
} from "./GalaxyBackdrop";

afterEach(() => {
  cleanup();
});

describe("GalaxyBackdrop", () => {
  test("renders reapti Galaxy with 6 spikes and degrades cleanly in happy-dom without WebGL", () => {
    const i18n = createAppI18n("en");
    render(
      <I18nextProvider i18n={i18n}>
        <GalaxyBackdrop />
      </I18nextProvider>,
    );

    const galaxy = screen.getByTestId("landing-galaxy");
    expect(galaxy.getAttribute("data-spikes")).toBe(
      String(LANDING_GALAXY_SPIKES),
    );
    expect(galaxy.getAttribute("data-mode")).toBe("fallback");
    expect(galaxy.getAttribute("aria-label")).toBe(
      "Interactive AptiSpace starfield backdrop",
    );
  });

  test("freezes continuous WebGL RAF loop when interactive=false while keeping single-frame starfield", () => {
    const active = resolveGalaxyBackdropConfig(true);
    expect(active.disableAnimation).toBe(false);
    expect(active.mouseInteraction).toBe(true);
    expect(active.mouseRepulsion).toBe(true);

    const passive = resolveGalaxyBackdropConfig(false);
    expect(passive.disableAnimation).toBe(true);
    expect(passive.mouseInteraction).toBe(false);
    expect(passive.mouseRepulsion).toBe(false);
  });
});
