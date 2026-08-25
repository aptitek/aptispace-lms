import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { CardSecurityLayers } from "./CardSecurityLayers";

describe("CardSecurityLayers Molecule", () => {
  it("renders enhanced preset with guilloche, microtext, and holo logo", () => {
    render(<CardSecurityLayers preset="enhanced" />);
    const container = screen.getByTestId("card-security-layers");
    expect(container).toBeInTheDocument();
    expect(container).toHaveAttribute("data-preset", "enhanced");
    expect(screen.getByTestId("card-security-layers-microtext")).toBeInTheDocument();
    expect(screen.getByTestId("card-security-layers-holo-logo")).toBeInTheDocument();
  });

  it("renders high-security preset with watermark and holo overlay", () => {
    render(<CardSecurityLayers preset="high-security" />);
    expect(screen.getByTestId("card-security-layers-watermark")).toBeInTheDocument();
    expect(screen.getByTestId("card-security-layers-holo-overlay")).toBeInTheDocument();
    expect(screen.getByTestId("card-security-layers-holo-logo")).toBeInTheDocument();
  });

  it("allows custom overrides for each security sub-layer", () => {
    render(
      <CardSecurityLayers
        preset="custom"
        showGuilloche={false}
        showMicrotext={true}
        microtextContent="CONFIDENTIAL • INTERNAL USE ONLY • "
        showHoloLogo={true}
        holoLogoPosition="bottom-left"
        showHoloOverlay={false}
      />
    );
    expect(screen.queryByTestId("card-security-layers-guilloche")).not.toBeInTheDocument();
    expect(screen.getByTestId("card-security-layers-microtext")).toBeInTheDocument();
    expect(screen.getByText(/CONFIDENTIAL • INTERNAL USE ONLY/)).toBeInTheDocument();
    expect(screen.getByTestId("card-security-layers-logo-container")).toHaveClass("bottom-3 left-3");
    expect(screen.queryByTestId("card-security-layers-holo-overlay")).not.toBeInTheDocument();
  });

  it("renders custom children layers when provided", () => {
    render(
      <CardSecurityLayers>
        <div data-testid="custom-uv-layer">UV INK LAYER</div>
      </CardSecurityLayers>
    );
    expect(screen.getByTestId("custom-uv-layer")).toBeInTheDocument();
  });
});
