import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import React from "react";
import { ThemeProvider } from "~/context/ThemeContext";
import {
  Toggle,
  ZenithThemeToggle,
  LanguageToggle,
  LanguageSwitcher,
  DevThemeToggle,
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

  it("renders dev theme toggle in dev mode and toggles theme", () => {
    const handleToggle = vi.fn();
    render(
      <ThemeProvider defaultThemeFamily="solarized">
        <DevThemeToggle
          isDev={true}
          onToggle={handleToggle}
          data-testid="dev-toggle"
        />
      </ThemeProvider>,
    );

    const btn = screen.getByTestId("dev-toggle");
    expect(btn).toBeInTheDocument();
    expect(btn).toHaveAttribute("data-variant", "dev");
    expect(screen.getByText("SOL")).toBeInTheDocument();

    fireEvent.click(btn);
    expect(handleToggle).toHaveBeenCalledWith(true);
  });

  it("does NOT render dev theme toggle when isDev is false", () => {
    render(<DevThemeToggle isDev={false} data-testid="dev-toggle-hidden" />);
    expect(screen.queryByTestId("dev-toggle-hidden")).not.toBeInTheDocument();
  });

  it("renders all toggles correctly under dev theme provider", () => {
    render(
      <ThemeProvider defaultThemeFamily="dev">
        <ZenithThemeToggle data-testid="zenith-dev" />
        <LanguageToggle data-testid="meridian-dev" />
        <LanguageSwitcher data-testid="switcher-dev" />
        <Toggle variant="cyber" checked={true} data-testid="cyber-dev" />
        <Toggle variant="switch" checked={true} data-testid="switch-dev" />
      </ThemeProvider>,
    );

    expect(screen.getByTestId("zenith-dev")).toBeInTheDocument();
    expect(screen.getByTestId("meridian-dev")).toBeInTheDocument();
    expect(screen.getByTestId("switcher-dev")).toBeInTheDocument();
    expect(screen.getByTestId("cyber-dev")).toBeInTheDocument();
    expect(screen.getByTestId("switch-dev")).toBeInTheDocument();
  });
});
