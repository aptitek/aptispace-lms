import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { ThemeProvider } from "~/context/ThemeContext";
import { ThemeSelector } from "./ThemeSelector";

describe("ThemeSelector Component", () => {
  it("renders with default options", () => {
    render(
      <ThemeProvider>
        <ThemeSelector />
      </ThemeProvider>,
    );

    expect(screen.getByTestId("theme-selector")).toBeInTheDocument();
    expect(screen.getByTestId("theme-btn-solarized")).toBeInTheDocument();
    expect(screen.getByTestId("theme-btn-dev")).toBeInTheDocument();
    expect(screen.getByTestId("theme-btn-standard")).toBeInTheDocument();
    expect(screen.getByTestId("mode-btn-light")).toBeInTheDocument();
    expect(screen.getByTestId("mode-btn-dark")).toBeInTheDocument();
    expect(screen.getByTestId("mode-btn-system")).toBeInTheDocument();
  });

  it("changes theme family when clicked", () => {
    render(
      <ThemeProvider>
        <ThemeSelector />
      </ThemeProvider>,
    );

    const devBtn = screen.getByTestId("theme-btn-dev");
    fireEvent.click(devBtn);
    expect(devBtn).toHaveAttribute("aria-checked", "true");
    expect(document.documentElement.getAttribute("data-theme")).toBe("dev");
  });

  it("changes color mode when clicked", () => {
    render(
      <ThemeProvider>
        <ThemeSelector />
      </ThemeProvider>,
    );

    const darkBtn = screen.getByTestId("mode-btn-dark");
    fireEvent.click(darkBtn);
    expect(darkBtn).toHaveAttribute("aria-checked", "true");
    expect(document.documentElement.getAttribute("data-color-mode")).toBe(
      "dark",
    );
  });
});
