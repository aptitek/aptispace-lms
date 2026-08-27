import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import React from "react";
import { Icon } from "./Icon";

describe("Icon Atom Component", () => {
  it("renders a Lucide icon by name/id", () => {
    const { container } = render(
      <Icon name="Sparkles" data-testid="sparkles-icon" />,
    );
    const iconWrapper = screen.getByTestId("sparkles-icon");
    expect(iconWrapper).toBeInTheDocument();
    const svg = container.querySelector("svg");
    expect(svg).toBeInTheDocument();
  });

  it("renders custom children when provided instead of looking up icon", () => {
    render(
      <Icon data-testid="custom-icon">
        <span data-testid="custom-svg-element">Custom SVG</span>
      </Icon>,
    );
    expect(screen.getByTestId("custom-icon")).toBeInTheDocument();
    expect(screen.getByTestId("custom-svg-element")).toBeInTheDocument();
  });

  it("applies sizing correctly according to recipe size variants", () => {
    const { container } = render(
      <Icon name="Shield" size="lg" data-testid="shield-icon" />,
    );
    const iconWrapper = screen.getByTestId("shield-icon");
    expect(iconWrapper).toBeInTheDocument();
    expect(iconWrapper.className).toContain("ui-icon--size_lg");
    const svg = container.querySelector("svg");
    expect(svg).toBeInTheDocument();
    expect(svg).toHaveClass("w-full");
    expect(svg).toHaveClass("h-full");
  });

  it("renders a Tabler icon by name/id", () => {
    const { container } = render(
      <Icon name="IconHeart" data-testid="tabler-heart" />,
    );
    const iconWrapper = screen.getByTestId("tabler-heart");
    expect(iconWrapper).toBeInTheDocument();
    const svg = container.querySelector("svg");
    expect(svg).toBeInTheDocument();
  });

  it("handles missing/invalid icon name gracefully", () => {
    render(<Icon name={"NonExistentIconXYZ"} data-testid="missing-icon" />);
    const missingWrapper = screen.getByTestId("missing-icon");
    expect(missingWrapper).toBeInTheDocument();
    expect(missingWrapper.className).toContain("ui-icon--missing");
  });
});
