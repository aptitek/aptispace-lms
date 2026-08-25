import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Badge } from "./Badge";

describe("Badge Atom Component", () => {
  it("renders children text correctly", () => {
    render(<Badge>Official</Badge>);
    expect(screen.getByText("Official")).toBeInTheDocument();
  });

  it("applies variant styles (default, gold, success, outline)", () => {
    const { container: gold } = render(<Badge variant="gold">Gold Badge</Badge>);
    expect(gold.firstChild).toHaveClass("text-[var(--solarized-yellow)]");

    const { container: outline } = render(<Badge variant="outline">Outline Badge</Badge>);
    expect(outline.firstChild).toHaveClass("border");
  });

  it("supports icon and custom className", () => {
    render(
      <Badge icon={<span data-testid="badge-icon">★</span>} className="custom-badge">
        Star
      </Badge>,
    );
    expect(screen.getByTestId("badge-icon")).toBeInTheDocument();
    expect(screen.getByText("Star").parentElement).toHaveClass("custom-badge");
  });
});
