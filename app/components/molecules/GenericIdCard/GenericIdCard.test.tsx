import React from "react";
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { GenericIdCard } from "./GenericIdCard";

describe("GenericIdCard Component", () => {
  it("renders standard blank ID-1 card substrate by default", () => {
    render(<GenericIdCard />);

    const card = screen.getByTestId("generic-id-card");
    expect(card).toBeInTheDocument();

    const placeholder = screen.getByTestId("empty-card-placeholder");
    expect(placeholder).toBeInTheDocument();
  });

  it("renders chip-slot with empty substrate cavity", () => {
    render(<GenericIdCard showChipSlot />);

    const chipSlot = screen.getByTestId("chip-slot-container");
    expect(chipSlot).toBeInTheDocument();

    const cavity = screen.getByTestId("chip-slot-cavity");
    expect(cavity).toBeInTheDocument();
    expect(screen.getByText("C1")).toBeInTheDocument();
    expect(screen.getByText("C8")).toBeInTheDocument();
  });

  it("renders active security microchip in chip slot", () => {
    render(
      <GenericIdCard
        showChipSlot
        chipType="security-chip"
        chipFinish="gold"
        chipPinCount={8}
      />,
    );

    const chipSlot = screen.getByTestId("chip-slot-container");
    expect(chipSlot).toBeInTheDocument();

    const securityChip = screen.getByTestId("card-contact-chip");
    expect(securityChip).toBeInTheDocument();
  });

  it("renders chip blueprint mode", () => {
    render(<GenericIdCard showChipSlot chipType="blueprint" />);

    const blueprintChip = screen.getByTestId("chip-slot-blueprint");
    expect(blueprintChip).toBeInTheDocument();
    expect(screen.getByText("7816-2")).toBeInTheDocument();
  });

  it("renders chip on the right when chipSide is right or rotation is 180", () => {
    const { rerender } = render(
      <GenericIdCard showChipSlot chipSide="right" />,
    );

    let chipSlot = screen.getByTestId("chip-slot-container");
    expect(chipSlot.className).toContain("right-");

    rerender(<GenericIdCard showChipSlot rotation={180} />);
    chipSlot = screen.getByTestId("chip-slot-container");
    expect(chipSlot.className).toContain("right-");
  });

  it("passes chipSide right to NFC circuit when rotated 180", () => {
    render(<GenericIdCard variant="transparent" rotation={180} />);

    const nfcCircuit = screen.getByTestId("card-nfc-circuit");
    expect(nfcCircuit).toHaveAttribute("data-chip-side", "right");
  });

  it("renders custom children slotted into the card", () => {
    render(
      <GenericIdCard>
        <div data-testid="custom-card-content">
          <h1>Student ID</h1>
          <p>John Doe</p>
        </div>
      </GenericIdCard>,
    );

    expect(screen.getByTestId("custom-card-content")).toBeInTheDocument();
    expect(
      screen.queryByTestId("empty-card-placeholder"),
    ).not.toBeInTheDocument();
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
    expect(nfcCircuit).toHaveAttribute("data-finish", "gold");
  });

  it("renders ICAO 9303 TD1 (Type 1) MRZ slot when showMrzSlot is true", () => {
    render(<GenericIdCard showMrzSlot />);

    const mrzSlot = screen.getByTestId("td1-mrz-slot-container");
    expect(mrzSlot).toBeInTheDocument();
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

  it("passes accessibility alt label", () => {
    render(<GenericIdCard alt="Custom Student Badge" />);

    const region = screen.getByRole("region", { name: "Custom Student Badge" });
    expect(region).toBeInTheDocument();
  });

  it("renders modular security layers (Guilloche, Microtext, Holo Logo)", () => {
    render(
      <GenericIdCard
        showGuilloche
        showMicrotext
        showHoloLogo
        holoLogoPosition="top-right"
      />,
    );

    expect(screen.getByTestId("card-guilloche-layer")).toBeInTheDocument();
    expect(screen.getByTestId("card-microtext-layer")).toBeInTheDocument();
    expect(screen.getByTestId("card-holo-logo")).toBeInTheDocument();
  });
});
