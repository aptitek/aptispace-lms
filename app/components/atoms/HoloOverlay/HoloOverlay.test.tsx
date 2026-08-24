import React from "react";
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { HoloOverlay } from "./HoloOverlay";

describe("HoloOverlay Component", () => {
  it("renders all holographic sheen layers by default", () => {
    render(<HoloOverlay />);

    const root = screen.getByTestId("holo-overlay");
    expect(root).toBeInTheDocument();
    expect(screen.getByTestId("holo-overlay-refraction")).toBeInTheDocument();
    expect(screen.getByTestId("holo-overlay-spotlight")).toBeInTheDocument();
    expect(screen.getByTestId("holo-overlay-glare")).toBeInTheDocument();
  });

  it("renders with custom holoStrength and pattern", () => {
    render(
      <HoloOverlay
        holoStrength={2}
        pattern={{
          maskUrl: "/light.png",
          maskSize: "contain",
          textureUrl: "https://assets.codepen.io/605876/figma-texture.png",
          textureSize: "6cqi",
          mixBlendMode: "hard-light",
          opacity: 0.7,
        }}
      />
    );

    expect(screen.getByTestId("holo-overlay-pattern")).toBeInTheDocument();
    expect(screen.getByTestId("holo-overlay-refraction")).toBeInTheDocument();
  });

  it("allows disabling individual layers", () => {
    render(
      <HoloOverlay
        showRefraction={false}
        showSpotlight={false}
        showGlare={false}
      />
    );

    expect(screen.queryByTestId("holo-overlay-refraction")).not.toBeInTheDocument();
    expect(screen.queryByTestId("holo-overlay-spotlight")).not.toBeInTheDocument();
    expect(screen.queryByTestId("holo-overlay-glare")).not.toBeInTheDocument();
  });

  it("applies custom class names and test id", () => {
    render(
      <HoloOverlay
        className="custom-overlay-class"
        data-testid="custom-holo"
      />
    );

    const root = screen.getByTestId("custom-holo");
    expect(root.className).toContain("custom-overlay-class");
    expect(root.className).toContain("pointer-events-none");
  });
});
