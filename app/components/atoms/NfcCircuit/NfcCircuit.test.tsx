import React from "react";
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { NfcCircuit } from "./NfcCircuit";

describe("NfcCircuit Atom Component", () => {
  it("renders NFC circuit with continuous spiral antenna coils by default", () => {
    render(<NfcCircuit />);

    const container = screen.getByTestId("nfc-circuit-container");
    expect(container).toBeInTheDocument();
    expect(container).toHaveAttribute("data-variant", "copper");

    const mainCoil = screen.getByTestId("nfc-main-coil");
    expect(mainCoil).toBeInTheDocument();
    expect(mainCoil.getAttribute("d")).toContain("M 50.00 24.00");
  });

  it("renders with gold metallic finish and cyan-laser finish", () => {
    const { rerender } = render(<NfcCircuit variant="gold" />);
    expect(screen.getByTestId("nfc-circuit-container")).toHaveAttribute(
      "data-variant",
      "gold"
    );

    rerender(<NfcCircuit variant="cyan-laser" />);
    expect(screen.getByTestId("nfc-circuit-container")).toHaveAttribute(
      "data-variant",
      "cyan-laser"
    );
  });

  it("renders microchip silicon die and bonding pads when hasChipDie is true", () => {
    render(<NfcCircuit hasChipDie />);

    const chipDie = screen.getByTestId("nfc-chip-die");
    expect(chipDie).toBeInTheDocument();
    expect(screen.getByText("NFC")).toBeInTheDocument();
  });

  it("omits chip die when hasChipDie is false", () => {
    render(<NfcCircuit hasChipDie={false} />);

    expect(screen.queryByTestId("nfc-chip-die")).not.toBeInTheDocument();
  });

  it("renders crossover jumper bridge when showBridgeJumper is true", () => {
    render(<NfcCircuit showBridgeJumper />);

    const jumper = screen.getByTestId("nfc-jumper-bridge");
    expect(jumper).toBeInTheDocument();
  });

  it("renders secondary coupling coil when showCouplingLoop is true", () => {
    render(<NfcCircuit showCouplingLoop />);

    const couplingCoil = screen.getByTestId("nfc-coupling-coil");
    expect(couplingCoil).toBeInTheDocument();
  });

  it("adjusts coil path dynamically according to turns prop", () => {
    const { rerender } = render(<NfcCircuit turns={2} />);
    const coil2Turns = screen.getByTestId("nfc-main-coil").getAttribute("d");

    rerender(<NfcCircuit turns={5} />);
    const coil5Turns = screen.getByTestId("nfc-main-coil").getAttribute("d");

    expect(coil2Turns).not.toEqual(coil5Turns);
  });

  it("positions coupling loop on the left by default and supports chipSide='right'", () => {
    const { rerender } = render(<NfcCircuit />);
    expect(screen.getByTestId("nfc-circuit-container")).toHaveAttribute(
      "data-chip-side",
      "left"
    );

    const couplingCoilLeft = screen.getByTestId("nfc-coupling-coil").getAttribute("d");
    // Starts at X = (162.5 - 177/2) + 16 = 74.0 + 16 = 90.00, Y = (244.9 - 162/2) = 163.90
    expect(couplingCoilLeft).toContain("M 90.00 163.90");

    rerender(<NfcCircuit chipSide="right" />);
    expect(screen.getByTestId("nfc-circuit-container")).toHaveAttribute(
      "data-chip-side",
      "right"
    );
    const couplingCoilRight = screen.getByTestId("nfc-coupling-coil").getAttribute("d");
    expect(couplingCoilRight).not.toEqual(couplingCoilLeft);
  });
});
