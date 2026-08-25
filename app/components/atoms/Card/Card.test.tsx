import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Card } from "./Card";

describe("Card Atom", () => {
  it("renders children content correctly", () => {
    render(<Card><span>Card Content</span></Card>);
    expect(screen.getByText("Card Content")).toBeInTheDocument();
  });

  it("applies acrylic variant class by default", () => {
    const { container } = render(<Card>Acrylic Card</Card>);
    const cardEl = container.firstElementChild as HTMLElement;
    expect(cardEl).toHaveClass("m3-container-transform");
    expect(cardEl).toHaveClass("login-card-acrylic");
  });

  it("applies filled, outlined, and elevated variant classes", () => {
    const { container: filledCont } = render(<Card variant="filled">Filled</Card>);
    expect(filledCont.firstElementChild).toHaveClass("login-card-filled");

    const { container: outlinedCont } = render(<Card variant="outlined">Outlined</Card>);
    expect(outlinedCont.firstElementChild).toHaveClass("login-card-outlined");

    const { container: elevatedCont } = render(<Card variant="elevated">Elevated</Card>);
    expect(elevatedCont.firstElementChild).toHaveClass("login-card-elevated");
  });

  it("adds spring-tactile class when interactive is true", () => {
    const { container } = render(<Card interactive>Interactive Card</Card>);
    expect(container.firstElementChild).toHaveClass("spring-tactile");
  });
});
