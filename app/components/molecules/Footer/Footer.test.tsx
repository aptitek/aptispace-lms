import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Footer } from "./Footer";
import i18n from "~/i18n/i18n.config";
import { I18nextProvider } from "react-i18next";

describe("Footer Molecule", () => {
  it("renders aptitek link and logo correctly", () => {
    render(
      <I18nextProvider i18n={i18n}>
        <Footer />
      </I18nextProvider>,
    );

    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "https://aptitek.io");
    expect(link).toHaveAttribute("target", "_blank");

    const img = screen.getByAltText("aptitek.io");
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute("src", "/aptitek-logo.svg");
  });
});
