import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import React from "react";
import { Electronics, SecurityChip, NfcCircuit } from "./Electronics";

describe("Electronics Atom Component", () => {
  it("renders dual-interface electronics by default", () => {
    render(<Electronics data-testid="electronics-root" />);
    expect(screen.getByTestId("electronics-root")).toBeInTheDocument();
    expect(screen.getByTestId("electronics-main-antenna")).toBeInTheDocument();
    expect(screen.getByTestId("electronics-chip-plate")).toBeInTheDocument();
  });

  it("renders extensible connector traces", () => {
    render(
      <Electronics
        type="dual-interface"
        connectors={[
          {
            id: "t1",
            from: "chip-C1",
            to: "antenna-feed-top",
            pathType: "orthogonal",
            label: "BUS-1",
          },
        ]}
      />,
    );
    expect(
      screen.getByTestId("electronics-connector-system"),
    ).toBeInTheDocument();
    expect(screen.getByTestId("connector-trace-t1")).toBeInTheDocument();
    expect(screen.getByText("BUS-1")).toBeInTheDocument();
  });

  it("renders backward-compatible SecurityChip and NfcCircuit", () => {
    render(<SecurityChip pinCount={6} finish="silver" />);
    expect(screen.getByTestId("electronics-chip-plate")).toBeInTheDocument();

    render(<NfcCircuit variant="copper" />);
    expect(screen.getByTestId("electronics-main-antenna")).toBeInTheDocument();
  });
});
