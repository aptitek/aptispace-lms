import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { PillBadge } from "./PillBadge";

describe("PillBadge Atom Component", () => {
  it("renders children text with rounded full pill styling", () => {
    render(<PillBadge>ACTIVE CREDENTIAL</PillBadge>);
    expect(screen.getByText("ACTIVE CREDENTIAL")).toBeInTheDocument();
    expect(screen.getByTestId("pill-badge")).toHaveClass("pill-badge");
  });

  it("applies variant and size classes", () => {
    const { container: goldContainer } = render(
      <PillBadge variant="gold" size="xs">
        ADMIN
      </PillBadge>,
    );
    expect(goldContainer.firstChild).toHaveClass("pill-badge--gold");
    expect(goldContainer.firstChild).toHaveClass("pill-badge--xs");

    const { container: glassContainer } = render(
      <PillBadge variant="glass" size="md">
        VERIFIED
      </PillBadge>,
    );
    expect(glassContainer.firstChild).toHaveClass("pill-badge--glass");
    expect(glassContainer.firstChild).toHaveClass("pill-badge--md");
  });

  it("renders pulsing dot when showDot and pulseDot are enabled", () => {
    render(
      <PillBadge showDot pulseDot variant="cyan">
        ONLINE
      </PillBadge>,
    );
    const dot = screen.getByTestId("pill-badge-dot");
    expect(dot).toBeInTheDocument();
    expect(dot).toHaveClass("pill-badge__dot--pulse");
  });

  it("renders leading icon", () => {
    render(
      <PillBadge icon={<span data-testid="custom-icon">⚡</span>}>
        Edge
      </PillBadge>,
    );
    expect(screen.getByTestId("custom-icon")).toBeInTheDocument();
  });
});
