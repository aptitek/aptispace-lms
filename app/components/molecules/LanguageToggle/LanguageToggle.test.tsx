import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { LanguageToggle, DEFAULT_LANGUAGES } from "./LanguageToggle";
import i18n from "~/i18n/i18n.config";
import { I18nextProvider } from "react-i18next";

describe("LanguageToggle Molecule", () => {
  beforeEach(async () => {
    await i18n.changeLanguage("fr");
  });

  it("renders language toggle button with aria-label and displays FR for French", () => {
    render(
      <I18nextProvider i18n={i18n}>
        <LanguageToggle />
      </I18nextProvider>
    );
    const button = screen.getByRole("button");
    expect(button).toBeInTheDocument();
    expect(button).toHaveAttribute("aria-label");
    expect(screen.getByText("FR")).toBeInTheDocument();
  });

  it("displays EN for English when language is switched to English", async () => {
    await i18n.changeLanguage("en");
    render(
      <I18nextProvider i18n={i18n}>
        <LanguageToggle />
      </I18nextProvider>
    );
    expect(screen.getByText("EN")).toBeInTheDocument();
  });

  it("toggles language between French and English when clicked", async () => {
    const onLanguageChange = vi.fn();

    render(
      <I18nextProvider i18n={i18n}>
        <LanguageToggle onLanguageChange={onLanguageChange} />
      </I18nextProvider>
    );

    const button = screen.getByRole("button");
    fireEvent.click(button);

    expect(onLanguageChange).toHaveBeenCalledWith("en");
  });

  it("supports different sizes (sm, md, lg)", () => {
    const { rerender } = render(
      <I18nextProvider i18n={i18n}>
        <LanguageToggle size="sm" />
      </I18nextProvider>
    );
    expect(screen.getByRole("button")).toHaveClass("meridian-toggle__track--sm");

    rerender(
      <I18nextProvider i18n={i18n}>
        <LanguageToggle size="md" />
      </I18nextProvider>
    );
    expect(screen.getByRole("button")).toHaveClass("meridian-toggle__track--md");

    rerender(
      <I18nextProvider i18n={i18n}>
        <LanguageToggle size="lg" />
      </I18nextProvider>
    );
    expect(screen.getByRole("button")).toHaveClass("meridian-toggle__track--lg");
  });

  it("supports multi-language cycling when custom languages list is provided", async () => {
    const onLanguageChange = vi.fn();

    render(
      <I18nextProvider i18n={i18n}>
        <LanguageToggle
          languages={DEFAULT_LANGUAGES}
          onLanguageChange={onLanguageChange}
        />
      </I18nextProvider>
    );

    const button = screen.getByRole("button");
    fireEvent.click(button);
    expect(onLanguageChange).toHaveBeenCalledWith("en");
  });

  it("does not trigger change when disabled", () => {
    const onLanguageChange = vi.fn();

    render(
      <I18nextProvider i18n={i18n}>
        <LanguageToggle disabled onLanguageChange={onLanguageChange} />
      </I18nextProvider>
    );

    const button = screen.getByRole("button");
    expect(button).toBeDisabled();
    fireEvent.click(button);
    expect(onLanguageChange).not.toHaveBeenCalled();
  });
});
