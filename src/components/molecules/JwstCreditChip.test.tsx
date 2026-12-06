import { cleanup, render, screen } from "@testing-library/react";
import { I18nextProvider } from "react-i18next";
import { afterEach, describe, expect, test } from "vitest";
import { createAppI18n } from "../../client/i18n/instance";
import { JWST_DEEP_FIELD_CREDIT_URL, JwstCreditChip } from "./JwstCreditChip";

afterEach(() => {
  cleanup();
});

describe("JwstCreditChip", () => {
  test("renders localized JWST Deep Field credit SplitChip with solarized NASA SVG logo", () => {
    const enI18n = createAppI18n("en");
    const { rerender } = render(
      <I18nextProvider i18n={enI18n}>
        <JwstCreditChip />
      </I18nextProvider>,
    );

    const chip = screen.getByTestId("jwst-credit-chip");
    expect(chip.textContent).toContain("JWST Deep Field");
    expect(chip.textContent).toContain("NASA, ESA, CSA, STScI");

    const logo = screen.getByAltText("NASA logo");
    expect(logo.getAttribute("src")).toBe("/nasa-logo.svg");

    const link = screen.getByRole("link", {
      name: "View NASA James Webb Space Telescope First Deep Field",
    });
    expect(link.getAttribute("href")).toBe(JWST_DEEP_FIELD_CREDIT_URL);

    const frI18n = createAppI18n("fr");
    rerender(
      <I18nextProvider i18n={frI18n}>
        <JwstCreditChip />
      </I18nextProvider>,
    );
    expect(screen.getByTestId("jwst-credit-chip").textContent).toContain(
      "Champ profond JWST",
    );
  });
});
