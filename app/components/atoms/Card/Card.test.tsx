import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import React from "react";
import { Card, FlipCard } from "./Card";

describe("Card Atom Component", () => {
  it("renders with default acrylic variant", () => {
    render(<Card data-testid="card-test">Card Content</Card>);
    const card = screen.getByTestId("card-test");
    expect(card).toBeInTheDocument();
    expect(card).toHaveAttribute("data-variant", "acrylic");
    expect(card).toHaveTextContent("Card Content");
  });

  it("renders with TCG playing card ratio and blueprint finish", () => {
    render(
      <Card ratio="tcg" variant="blueprint" data-testid="tcg-blueprint">
        Trading Card
      </Card>,
    );
    const card = screen.getByTestId("tcg-blueprint");
    expect(card).toBeInTheDocument();
    expect(card).toHaveAttribute("data-variant", "blueprint");
  });

  it("handles 3D flip trigger on click", () => {
    const handleFlip = vi.fn();
    render(
      <Card
        flip
        front={<div>Front Face</div>}
        back={<div>Back Face</div>}
        onFlip={handleFlip}
        data-testid="flip-card-test"
      />,
    );

    const card = screen.getByTestId("flip-card-test");
    expect(card).toHaveAttribute("data-flipped", "false");
    expect(screen.getByText("Front Face")).toBeInTheDocument();

    fireEvent.click(card);
    expect(handleFlip).toHaveBeenCalledWith(true);
  });

  it("renders backward-compatible FlipCard wrapper", () => {
    render(
      <FlipCard
        front={<div>Front</div>}
        back={<div>Back</div>}
        data-testid="flip-alias"
      />,
    );
    expect(screen.getByTestId("flip-alias")).toBeInTheDocument();
  });
});
