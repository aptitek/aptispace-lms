import React from "react";
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import {
  Id1Ratio,
  ISO_7810_ID1_WIDTH_MM,
  ISO_7810_ID1_HEIGHT_MM,
  ISO_7810_ID1_RADIUS_MM,
  ISO_7810_ID1_THICKNESS_MM,
  ISO_7810_ID1_ASPECT_RATIO_LANDSCAPE,
  ISO_7810_ID1_ASPECT_RATIO_PORTRAIT,
  ISO_7816_CHIP_LEFT_MM,
  ISO_7816_CHIP_TOP_MM,
  ISO_7816_CHIP_WIDTH_MM,
  ISO_7816_CHIP_HEIGHT_MM,
} from "./Id1Ratio";

describe("ISO/IEC 7810 & 7816 Constants", () => {
  it("defines standard ISO/IEC 7810 ID-1 dimensions accurately", () => {
    expect(ISO_7810_ID1_WIDTH_MM).toBeCloseTo(85.6, 2);
    expect(ISO_7810_ID1_HEIGHT_MM).toBeCloseTo(53.98, 2);
    expect(ISO_7810_ID1_RADIUS_MM).toBeCloseTo(3.18, 2);
    expect(ISO_7810_ID1_THICKNESS_MM).toBeCloseTo(0.76, 2);
    expect(ISO_7810_ID1_ASPECT_RATIO_LANDSCAPE).toBe("85.60 / 53.98");
    expect(ISO_7810_ID1_ASPECT_RATIO_PORTRAIT).toBe("53.98 / 85.60");
  });

  it("defines standard ISO/IEC 7816-2 chip contact coordinates accurately", () => {
    expect(ISO_7816_CHIP_LEFT_MM).toBeCloseTo(10.25, 2);
    expect(ISO_7816_CHIP_TOP_MM).toBeCloseTo(19.23, 2);
    expect(ISO_7816_CHIP_WIDTH_MM).toBeCloseTo(12.0, 2);
    expect(ISO_7816_CHIP_HEIGHT_MM).toBeCloseTo(10.5, 2);
  });
});

describe("Id1Ratio Component", () => {
  it("renders landscape ID-1 ratio container by default", () => {
    render(
      <Id1Ratio>
        <div data-testid="child-content">ID-1 Content</div>
      </Id1Ratio>
    );

    const container = screen.getByTestId("id1-ratio-container");
    expect(container).toBeInTheDocument();
    expect(container).toHaveAttribute("data-orientation", "landscape");
    expect(container).toHaveAttribute("data-size", "md");
    expect(screen.getByTestId("child-content")).toBeInTheDocument();
  });

  it("renders portrait orientation with correct aspect ratio", () => {
    render(
      <Id1Ratio orientation="portrait" size="sm">
        <span>Portrait ID-1</span>
      </Id1Ratio>
    );

    const container = screen.getByTestId("id1-ratio-container");
    expect(container).toHaveAttribute("data-orientation", "portrait");
    expect(container).toHaveAttribute("data-size", "sm");
  });

  it("renders physical size preset with mm dimensions", () => {
    render(
      <Id1Ratio size="physical">
        <span>Physical 1:1</span>
      </Id1Ratio>
    );

    const container = screen.getByTestId("id1-ratio-container");
    expect(container).toHaveAttribute("data-size", "physical");
    expect(container.className).toContain("w-[85.60mm]");
    expect(container.className).toContain("h-[53.98mm]");
  });

  it("supports unrounded corners when rounded is false", () => {
    render(
      <Id1Ratio rounded={false}>
        <span>Square Corners</span>
      </Id1Ratio>
    );

    const container = screen.getByTestId("id1-ratio-container");
    expect(container.className).not.toContain("rounded-");
  });

  it("passes accessibility attributes and custom className", () => {
    render(
      <Id1Ratio
        aria-label="Student ID Format"
        className="custom-border-class"
        data-testid="custom-id"
      >
        <span>Content</span>
      </Id1Ratio>
    );

    const container = screen.getByTestId("custom-id");
    expect(container).toHaveAttribute("aria-label", "Student ID Format");
    expect(container.className).toContain("custom-border-class");
  });
});
