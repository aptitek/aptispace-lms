import React from "react";
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { GenericIdCard } from "./GenericIdCard";

describe("GenericIdCard Component", () => {
  it("renders standard blank ID-1 card substrate by default", () => {
    render(<GenericIdCard />);

    const card = screen.getByTestId("generic-id-card");
    expect(card).toBeInTheDocument();
    expect(card).toHaveAttribute("data-orientation", "landscape");

    const placeholder = screen.getByTestId("empty-card-placeholder");
    expect(placeholder).toBeInTheDocument();
  });

  it("renders blueprint mode with technical measurement indicators and chip coordinates", () => {
    render(<GenericIdCard variant="blueprint" />);

    const blueprintOverlay = screen.getByTestId("blueprint-overlay");
    expect(blueprintOverlay).toBeInTheDocument();

    const widthMarker = screen.getByTestId("blueprint-width-marker");
    expect(widthMarker).toHaveTextContent("85.60 mm");

    const heightMarker = screen.getByTestId("blueprint-height-marker");
    expect(heightMarker).toHaveTextContent("53.98 mm");

    const chipCoords = screen.getByTestId("blueprint-chip-coords");
    expect(chipCoords).toHaveTextContent("10.25 mm");
    expect(chipCoords).toHaveTextContent("19.23 mm");
  });

  it("renders chip-slot variant with empty substrate cavity", () => {
    render(<GenericIdCard variant="chip-slot" />);

    const chipSlot = screen.getByTestId("chip-slot-container");
    expect(chipSlot).toBeInTheDocument();
    expect(chipSlot.className).toContain("left-[11.97%]");
    expect(chipSlot.className).toContain("top-[35.62%]");

    const cavity = screen.getByTestId("chip-slot-cavity");
    expect(cavity).toBeInTheDocument();
    expect(screen.getByText("C1")).toBeInTheDocument();
    expect(screen.getByText("C8")).toBeInTheDocument();
  });

  it("renders active security microchip in chip slot", () => {
    render(
      <GenericIdCard
        variant="chip-slot"
        chipType="security-chip"
        chipFinish="gold"
        chipPinCount={8}
      />
    );

    const chipSlot = screen.getByTestId("chip-slot-container");
    expect(chipSlot).toBeInTheDocument();

    const securityChip = screen.getByTestId("chip-contacts-8");
    expect(securityChip).toBeInTheDocument();
  });

  it("renders chip blueprint mode", () => {
    render(<GenericIdCard showChipSlot chipType="blueprint" />);

    const blueprintChip = screen.getByTestId("chip-slot-blueprint");
    expect(blueprintChip).toBeInTheDocument();
    expect(screen.getByText("7816-2")).toBeInTheDocument();
  });

  it("renders physical millimeter chip position when size is physical", () => {
    render(<GenericIdCard variant="chip-slot" size="physical" />);

    const chipSlot = screen.getByTestId("chip-slot-container");
    expect(chipSlot.className).toContain("left-[10.25mm]");
    expect(chipSlot.className).toContain("top-[19.23mm]");
    expect(chipSlot.className).toContain("w-[12.0mm]");
    expect(chipSlot.className).toContain("h-[10.5mm]");
  });

  it("renders chip on the right when chipSide is right or rotation is 180", () => {
    const { rerender } = render(
      <GenericIdCard variant="chip-slot" chipSide="right" />
    );

    let chipSlot = screen.getByTestId("chip-slot-container");
    expect(chipSlot.className).toContain("right-[11.97%]");
    expect(chipSlot.className).toContain("top-[35.62%]");

    rerender(<GenericIdCard variant="chip-slot" rotation={180} />);
    chipSlot = screen.getByTestId("chip-slot-container");
    expect(chipSlot.className).toContain("right-[11.97%]");

    rerender(
      <GenericIdCard variant="chip-slot" size="physical" chipSide="right" />
    );
    chipSlot = screen.getByTestId("chip-slot-container");
    expect(chipSlot.className).toContain("right-[10.25mm]");
    expect(chipSlot.className).toContain("top-[19.23mm]");
  });

  it("passes chipSide right to NFC circuit when rotated 180", () => {
    render(<GenericIdCard variant="transparent" rotation={180} />);

    const nfcCircuit = screen.getByTestId("card-nfc-circuit");
    expect(nfcCircuit).toHaveAttribute("data-chip-side", "right");
  });

  it("renders showDimensionsGuide on blank variant", () => {
    render(<GenericIdCard variant="blank" showDimensionsGuide />);

    expect(screen.getByTestId("blueprint-overlay")).toBeInTheDocument();
  });

  it("renders custom children slotted into the card", () => {
    render(
      <GenericIdCard>
        <div data-testid="custom-card-content">
          <h1>Student ID</h1>
          <p>John Doe</p>
        </div>
      </GenericIdCard>
    );

    expect(screen.getByTestId("custom-card-content")).toBeInTheDocument();
    expect(screen.queryByTestId("empty-card-placeholder")).not.toBeInTheDocument();
  });

  it("supports orientation portrait and size variants", () => {
    render(
      <GenericIdCard
        orientation="portrait"
        size="lg"
        variant="matte"
        face="verso"
      />
    );

    const card = screen.getByTestId("generic-id-card");
    expect(card).toHaveAttribute("data-orientation", "portrait");
    expect(card).toHaveAttribute("data-size", "lg");

    const innerRegion = screen.getByRole("region");
    expect(innerRegion).toHaveAttribute("data-variant", "matte");
    expect(innerRegion).toHaveAttribute("data-face", "verso");

    // In portrait, width is 53.98mm and height is 85.60mm
    render(
      <GenericIdCard
        orientation="portrait"
        variant="blueprint"
        data-testid="portrait-blueprint"
      />
    );
    expect(screen.getAllByTestId("blueprint-width-marker")[0]).toHaveTextContent("53.98 mm");
    expect(screen.getAllByTestId("blueprint-height-marker")[0]).toHaveTextContent("85.60 mm");
  });

  it("renders NFC circuit when variant is transparent", () => {
    render(<GenericIdCard variant="transparent" />);

    const nfcCircuit = screen.getByTestId("card-nfc-circuit");
    expect(nfcCircuit).toBeInTheDocument();
  });

  it("renders NFC circuit when showNfcCircuit is true with custom nfcVariant", () => {
    render(<GenericIdCard showNfcCircuit nfcVariant="gold" nfcTurns={5} />);

    const nfcCircuit = screen.getByTestId("card-nfc-circuit");
    expect(nfcCircuit).toBeInTheDocument();
    expect(nfcCircuit).toHaveAttribute("data-variant", "gold");
  });

  it("renders ICAO 9303 TD1 (Type 1) MRZ slot when showMrzSlot is true", () => {
    render(<GenericIdCard showMrzSlot />);

    const mrzSlot = screen.getByTestId("td1-mrz-slot-container");
    expect(mrzSlot).toBeInTheDocument();
    expect(
      screen.getByRole("region", {
        name: /(Machine Readable Zone|Zone de lecture automatique)/i,
      })
    ).toBeInTheDocument();
  });

  it("renders custom 3x30 MRZ lines in TD1 slot", () => {
    const customLines: [string, string, string] = [
      "I<UTOSTU856053987<<<<<<<<<<<<<<<",
      "9608246M2809014UTO<<<<<<<<<<<4",
      "MARTIN<<ALEXANDRE<<<<<<<<<<<<<",
    ];

    render(<GenericIdCard mrzLines={customLines} showMrzValidation />);

    expect(screen.getByTestId("td1-mrz-slot-container")).toBeInTheDocument();
    expect(screen.getByText(/MARTIN<<ALEXANDRE/i)).toBeInTheDocument();
  });

  it("renders custom slotted component in mrzSlot", () => {
    render(
      <GenericIdCard
        mrzSlot={<div data-testid="custom-mrz-element">Custom MRZ Barcode</div>}
      />
    );

    expect(screen.getByTestId("td1-mrz-slot-container")).toBeInTheDocument();
    expect(screen.getByTestId("custom-mrz-element")).toBeInTheDocument();
  });

  it("renders TD1 MRZ blueprint measurement guidelines in blueprint mode", () => {
    render(<GenericIdCard variant="blueprint" />);

    const mrzCoords = screen.getByTestId("blueprint-mrz-coords");
    expect(mrzCoords).toBeInTheDocument();
    expect(mrzCoords).toHaveTextContent(/21[,.]50\s*mm/i);
    expect(mrzCoords).toHaveTextContent("3×30");
  });

  it("passes accessibility alt label", () => {
    render(<GenericIdCard alt="Custom Student Badge" />);

    const region = screen.getByRole("region", { name: "Custom Student Badge" });
    expect(region).toBeInTheDocument();
  });

  it("renders multi-layer security features with holographic logo", () => {
    render(
      <GenericIdCard
        showSecurityLayers
        securityPreset="enhanced"
        showHoloLogo
        holoLogoPosition="top-right"
      />
    );

    expect(screen.getByTestId("card-security-layers")).toBeInTheDocument();
    expect(screen.getByTestId("card-security-layers-holo-logo")).toBeInTheDocument();
    expect(screen.getByTestId("card-security-layers-microtext")).toBeInTheDocument();
  });

  it("renders high-security preset with optical refraction overlay", () => {
    render(
      <GenericIdCard
        securityPreset="high-security"
        holoStrength={1.5}
      />
    );

    expect(screen.getByTestId("card-security-layers")).toBeInTheDocument();
    expect(screen.getByTestId("card-security-layers-watermark")).toBeInTheDocument();
    expect(screen.getByTestId("card-security-layers-holo-overlay")).toBeInTheDocument();
  });

  it("applies rounded corners to card substrate when rounded is true and removes them when false", () => {
    const { rerender } = render(<GenericIdCard rounded={true} />);
    const cardRegion = screen.getByRole("region");
    const container = screen.getByTestId("generic-id-card");

    expect(cardRegion.className).toContain("rounded-");
    expect(container.className).toContain("rounded-");

    rerender(<GenericIdCard rounded={false} />);
    expect(cardRegion.className).not.toContain("rounded-");
    expect(container.className).not.toContain("rounded-");
  });

  it("applies physical 3.18mm rounded corners in physical size mode", () => {
    render(<GenericIdCard size="physical" rounded={true} />);
    const cardRegion = screen.getByRole("region");
    const container = screen.getByTestId("generic-id-card");

    expect(cardRegion.className).toContain("rounded-[3.18mm]");
    expect(container.className).toContain("rounded-[3.18mm]");
  });

  it("supports custom roundedClassName", () => {
    render(<GenericIdCard roundedClassName="rounded-3xl" />);
    const cardRegion = screen.getByRole("region");
    const container = screen.getByTestId("generic-id-card");

    expect(cardRegion.className).toContain("rounded-3xl");
    expect(container.className).toContain("rounded-3xl");
  });
});
