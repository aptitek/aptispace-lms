import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Ribbon } from "./Ribbon";

describe("Ribbon Atom", () => {
  it("renders default ALPHA text in top-right position", () => {
    render(<Ribbon />);
    expect(screen.getByText("ALPHA")).toBeInTheDocument();
    expect(screen.getByLabelText("Status: ALPHA")).toBeInTheDocument();
    const ribbonEl = screen.getByTestId("ribbon");
    expect(ribbonEl).toHaveAttribute("data-position", "top-right");
    expect(ribbonEl).toHaveAttribute("data-material", "solid");
    expect(ribbonEl).toHaveAttribute("data-color", "pink");
    expect(ribbonEl).toHaveAttribute("data-size", "md");
  });

  it("renders custom text, material, color, and position correctly", () => {
    render(
      <Ribbon
        text="BETA"
        material="solid"
        color="cyan"
        position="top-left"
        size="sm"
        data-testid="beta-ribbon"
      />,
    );
    expect(screen.getByText("BETA")).toBeInTheDocument();
    const ribbonEl = screen.getByTestId("beta-ribbon");
    expect(ribbonEl).toHaveAttribute("data-position", "top-left");
    expect(ribbonEl).toHaveAttribute("data-material", "solid");
    expect(ribbonEl).toHaveAttribute("data-color", "cyan");
    expect(ribbonEl).toHaveAttribute("data-size", "sm");
  });

  it("renders custom children if passed", () => {
    render(
      <Ribbon>
        <span>CUSTOM BADGE</span>
      </Ribbon>,
    );
    expect(screen.getByText("CUSTOM BADGE")).toBeInTheDocument();
  });

  it("supports color prop", () => {
    render(<Ribbon text="STABLE" color="success" size="lg" />);
    const ribbonEl = screen.getByTestId("ribbon");
    expect(ribbonEl).toHaveAttribute("data-color", "success");
    expect(ribbonEl).toHaveAttribute("data-size", "lg");
  });

  it("renders bottom-right and bottom-left positions correctly", () => {
    const { rerender } = render(<Ribbon text="DEV" position="bottom-right" />);
    expect(screen.getByTestId("ribbon")).toHaveAttribute(
      "data-position",
      "bottom-right",
    );

    rerender(<Ribbon text="DEV" position="bottom-left" />);
    expect(screen.getByTestId("ribbon")).toHaveAttribute(
      "data-position",
      "bottom-left",
    );
  });

  it("applies custom className and bannerClassName", () => {
    render(
      <Ribbon
        text="PREVIEW"
        className="custom-root-class"
        bannerClassName="custom-banner-class"
      />,
    );
    const root = screen.getByTestId("ribbon");
    const banner = screen.getByTestId("ribbon-banner");
    expect(root.className).toContain("custom-root-class");
    expect(banner.className).toContain("custom-banner-class");
  });

  it("supports custom aria-label", () => {
    render(<Ribbon text="V1.0" aria-label="Version 1.0 Release" />);
    expect(screen.getByLabelText("Version 1.0 Release")).toBeInTheDocument();
  });
});
