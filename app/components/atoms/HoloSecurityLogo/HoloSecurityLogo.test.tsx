import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { HoloSecurityLogo } from "./HoloSecurityLogo";

describe("HoloSecurityLogo Atom", () => {
  it("renders with default props and accessibility attributes", () => {
    render(<HoloSecurityLogo />);
    const logo = screen.getByTestId("holo-security-logo");
    expect(logo).toBeInTheDocument();
    expect(logo).toHaveAttribute("role", "img");
    expect(logo).toHaveAttribute("data-size", "md");
    expect(logo).toHaveAttribute("data-variant", "crest");
    expect(logo).toHaveAttribute("data-finish", "hologram-rainbow");
  });

  it("renders custom ring text and central variant elements", () => {
    render(
      <HoloSecurityLogo
        variant="shield"
        ringText="OFFICIAL EXAM CREDENTIAL"
        size="lg"
        finish="gold-foil"
        shape="octagon"
      />
    );
    const logo = screen.getByTestId("holo-security-logo");
    expect(logo).toHaveAttribute("data-variant", "shield");
    expect(logo).toHaveAttribute("data-finish", "gold-foil");
    expect(screen.getByTestId("holo-security-logo-shield")).toBeInTheDocument();
    expect(screen.getByText("OFFICIAL EXAM CREDENTIAL")).toBeInTheDocument();
  });

  it("renders custom children when supplied", () => {
    render(
      <HoloSecurityLogo variant="custom">
        <span data-testid="custom-emblem">CUSTOM</span>
      </HoloSecurityLogo>
    );
    expect(screen.getByTestId("custom-emblem")).toBeInTheDocument();
  });

  it("renders optical refraction and spotlight overlays by default", () => {
    render(<HoloSecurityLogo />);
    expect(screen.getByTestId("holo-security-logo-refraction")).toBeInTheDocument();
    expect(screen.getByTestId("holo-security-logo-spotlight")).toBeInTheDocument();
  });

  it("can disable optical layers and microtext ring", () => {
    render(
      <HoloSecurityLogo
        showRefraction={false}
        showSpotlight={false}
        showMicrotextRing={false}
      />
    );
    expect(screen.queryByTestId("holo-security-logo-refraction")).not.toBeInTheDocument();
    expect(screen.queryByTestId("holo-security-logo-spotlight")).not.toBeInTheDocument();
  });
});
