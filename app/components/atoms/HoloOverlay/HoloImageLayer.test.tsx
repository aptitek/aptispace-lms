import React from "react";
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { HoloImageLayer } from "./HoloImageLayer";

describe("HoloImageLayer Component", () => {
  it("renders image element with given source and alt", () => {
    render(
      <HoloImageLayer
        src="https://example.com/portrait.png"
        alt="User Portrait"
      />
    );

    const img = screen.getByAltText("User Portrait");
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute("src", "https://example.com/portrait.png");
  });

  it("applies parallax class when enabled", () => {
    render(
      <HoloImageLayer
        src="https://example.com/portrait.png"
        parallax={true}
      />
    );

    const root = screen.getByTestId("holo-image-layer");
    expect(root.className).toContain("holo-image-parallax");
  });
});
