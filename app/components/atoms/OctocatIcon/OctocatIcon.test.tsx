import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import React from "react";
import { OctocatIcon } from "./OctocatIcon";

describe("OctocatIcon", () => {
  it("renders with default size", () => {
    render(<OctocatIcon />);
    const icon = screen.getByTestId("octocat-icon");
    expect(icon).toBeInTheDocument();
    expect(icon).toHaveAttribute("width", "24");
    expect(icon).toHaveAttribute("height", "24");
  });

  it("applies custom preset size and custom class", () => {
    render(<OctocatIcon size="lg" className="custom-icon" />);
    const icon = screen.getByTestId("octocat-icon");
    expect(icon).toHaveAttribute("width", "32");
    expect(icon).toHaveAttribute("height", "32");
    expect(icon).toHaveClass("custom-icon");
  });

  it("applies numeric custom pixel size", () => {
    render(<OctocatIcon size={40} />);
    const icon = screen.getByTestId("octocat-icon");
    expect(icon).toHaveAttribute("width", "40");
    expect(icon).toHaveAttribute("height", "40");
  });

  it("applies glow variant class", () => {
    render(<OctocatIcon variant="glow" />);
    const icon = screen.getByTestId("octocat-icon");
    expect(icon).toHaveClass("drop-shadow-[0_0_8px_var(--solarized-cyan)]");
  });
});
