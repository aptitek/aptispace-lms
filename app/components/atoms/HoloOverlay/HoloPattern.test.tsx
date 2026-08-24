import React from "react";
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { HoloPattern } from "./HoloPattern";

describe("HoloPattern Component", () => {
  it("renders pattern container with default properties", () => {
    render(
      <HoloPattern>
        <div data-testid="pattern-child">Refraction Child</div>
      </HoloPattern>
    );

    const root = screen.getByTestId("holo-pattern");
    expect(root).toBeInTheDocument();
    expect(screen.getByTestId("pattern-child")).toBeInTheDocument();
    expect(root.className).toContain("holo-pattern");
  });

  it("applies mask class when maskUrl is provided", () => {
    render(
      <HoloPattern
        maskUrl="/security-seal.png"
        maskSize="cover"
        textureUrl="https://example.com/guilloche.png"
        textureSize="8cqi"
        mixBlendMode="hard-light"
        opacity={0.8}
      >
        <div>Masked Content</div>
      </HoloPattern>
    );

    const root = screen.getByTestId("holo-pattern");
    expect(root.className).toContain("holo-pattern--mask");
  });
});
