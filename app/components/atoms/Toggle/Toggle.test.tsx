import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import React from "react";
import {
  Toggle,
  ZenithThemeToggle,
  LanguageToggle,
  LanguageSwitcher,
} from "./Toggle";

describe("Toggle Atom Component", () => {
  it("renders switch variant and handles clicks", () => {
    const handleToggle = vi.fn();
    render(
      <Toggle
        checked={false}
        onToggle={handleToggle}
        data-testid="switch-toggle"
      />,
    );

    const btn = screen.getByTestId("switch-toggle");
    expect(btn).toBeInTheDocument();
    expect(btn).toHaveAttribute("data-variant", "switch");

    fireEvent.click(btn);
    expect(handleToggle).toHaveBeenCalledWith(true);
  });

  it("renders zenith celestial variant", () => {
    render(
      <Toggle variant="zenith" checked={true} data-testid="zenith-toggle" />,
    );
    const btn = screen.getByTestId("zenith-toggle");
    expect(btn).toHaveAttribute("data-variant", "zenith");
  });

  it("renders meridian language variant", () => {
    render(
      <Toggle
        variant="meridian"
        activeOption="fr"
        data-testid="meridian-toggle"
      />,
    );
    const btn = screen.getByTestId("meridian-toggle");
    expect(btn).toHaveAttribute("data-variant", "meridian");
    expect(screen.getByText("FR")).toBeInTheDocument();
  });

  it("renders cyber glowing switch", () => {
    render(
      <Toggle variant="cyber" checked={true} data-testid="cyber-toggle" />,
    );
    const btn = screen.getByTestId("cyber-toggle");
    expect(btn).toHaveAttribute("data-variant", "cyber");
  });

  it("renders backward-compatible ZenithThemeToggle, LanguageToggle, and LanguageSwitcher", () => {
    render(<ZenithThemeToggle data-testid="zenith-alias" />);
    expect(screen.getByTestId("zenith-alias")).toBeInTheDocument();

    render(<LanguageToggle data-testid="lang-alias" />);
    expect(screen.getByTestId("lang-alias")).toBeInTheDocument();

    render(<LanguageSwitcher data-testid="lang-switcher" />);
    expect(screen.getByTestId("lang-switcher")).toBeInTheDocument();
  });
});
