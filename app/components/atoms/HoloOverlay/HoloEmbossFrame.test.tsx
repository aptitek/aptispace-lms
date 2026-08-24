import React from "react";
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { HoloEmbossFrame } from "./HoloEmbossFrame";

describe("HoloEmbossFrame Component", () => {
  it("renders frame with child content and copyright text", () => {
    render(
      <HoloEmbossFrame copyrightText="TechTrades © 2025">
        <div>Card Inner Details</div>
      </HoloEmbossFrame>
    );

    expect(screen.getByText("Card Inner Details")).toBeInTheDocument();
    expect(screen.getByText("TechTrades © 2025")).toBeInTheDocument();
    expect(screen.getByTestId("holo-emboss-frame-border")).toBeInTheDocument();
  });

  it("renders author name, role, and custom slots", () => {
    render(
      <HoloEmbossFrame
        authorName="Jhey Tompkins"
        authorRole="Staff Design Engineer"
        signatureSlot={<div data-testid="test-signature">SIG</div>}
        badgeSlot={<div data-testid="test-badge">BADGE</div>}
      />
    );

    expect(screen.getByText("Jhey Tompkins")).toBeInTheDocument();
    expect(screen.getByText("Staff Design Engineer")).toBeInTheDocument();
    expect(screen.getByTestId("test-signature")).toBeInTheDocument();
    expect(screen.getByTestId("test-badge")).toBeInTheDocument();
  });
});
