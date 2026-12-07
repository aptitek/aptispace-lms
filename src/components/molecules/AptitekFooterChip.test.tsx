import { cleanup, render, screen } from "@testing-library/react";
import { I18nextProvider } from "react-i18next";
import { afterEach, describe, expect, test } from "vitest";
import { createAppI18n } from "../../client/i18n/instance";
import { AptitekFooterChip } from "./AptitekFooterChip";

afterEach(() => {
  cleanup();
});

describe("AptitekFooterChip", () => {
  test("renders localized Made by / Créé par SplitChip with Aptitek logo", () => {
    const enI18n = createAppI18n("en");
    const { rerender } = render(
      <I18nextProvider i18n={enI18n}>
        <AptitekFooterChip />
      </I18nextProvider>,
    );

    const chip = screen.getByTestId("aptitek-footer-chip");
    expect(chip.textContent).toContain("Made by");
    expect(screen.getByAltText("Aptitek logo").getAttribute("src")).toBe(
      "/aptitek-logo.svg",
    );

    const frI18n = createAppI18n("fr");
    rerender(
      <I18nextProvider i18n={frI18n}>
        <AptitekFooterChip />
      </I18nextProvider>,
    );
    expect(screen.getByTestId("aptitek-footer-chip").textContent).toContain(
      "Créé par",
    );
    expect(screen.getByAltText("Logo Aptitek").getAttribute("src")).toBe(
      "/aptitek-logo.svg",
    );

    rerender(
      <I18nextProvider i18n={enI18n}>
        <AptitekFooterChip showJwstCredit />
      </I18nextProvider>,
    );
    expect(screen.getByTestId("aptitek-footer-chip").textContent).toContain(
      "JWST Deep Field",
    );
    expect(screen.getByAltText("NASA logo").getAttribute("src")).toBe(
      "/nasa-logo.svg",
    );
  });
});
