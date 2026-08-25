import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ZenithThemeToggle } from "./ZenithThemeToggle";
import { ThemeProvider } from "~/context/ThemeContext";

describe("ZenithThemeToggle", () => {
  it("renders with role='switch' and correct aria-checked in light mode", () => {
    render(
      <ThemeProvider defaultTheme="light">
        <ZenithThemeToggle isDark={false} />
      </ThemeProvider>,
    );

    const toggle = screen.getByRole("switch");
    expect(toggle).toBeInTheDocument();
    expect(toggle).toHaveAttribute("aria-checked", "false");
  });

  it("renders with aria-checked='true' when in dark mode", () => {
    render(
      <ThemeProvider defaultTheme="dark">
        <ZenithThemeToggle isDark={true} />
      </ThemeProvider>,
    );

    const toggle = screen.getByRole("switch");
    expect(toggle).toBeInTheDocument();
    expect(toggle).toHaveAttribute("aria-checked", "true");
  });

  it("calls onToggle callback when clicked", () => {
    const handleToggle = vi.fn();
    render(
      <ZenithThemeToggle isDark={false} onToggle={handleToggle} />,
    );

    const toggle = screen.getByRole("switch");
    fireEvent.click(toggle);

    expect(handleToggle).toHaveBeenCalledTimes(1);
    expect(handleToggle).toHaveBeenCalledWith(true);
  });

  it("toggles state through ThemeContext when clicked without controlled props", () => {
    render(
      <ThemeProvider defaultTheme="light">
        <ZenithThemeToggle />
      </ThemeProvider>,
    );

    const toggle = screen.getByRole("switch");
    expect(toggle).toHaveAttribute("aria-checked", "false");

    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-checked", "true");
  });

  it("does not fire when disabled", () => {
    const handleToggle = vi.fn();
    render(
      <ZenithThemeToggle isDark={false} onToggle={handleToggle} disabled />,
    );

    const toggle = screen.getByRole("switch");
    expect(toggle).toBeDisabled();

    fireEvent.click(toggle);
    expect(handleToggle).not.toHaveBeenCalled();
  });

  it("renders different sizes (sm, md, lg)", () => {
    const { rerender } = render(<ZenithThemeToggle size="sm" />);
    expect(screen.getByRole("switch")).toHaveClass("zenith-toggle__track--sm");

    rerender(<ZenithThemeToggle size="md" />);
    expect(screen.getByRole("switch")).toHaveClass("zenith-toggle__track--md");

    rerender(<ZenithThemeToggle size="lg" />);
    expect(screen.getByRole("switch")).toHaveClass("zenith-toggle__track--lg");
  });
});
