import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import React from "react";
import { Guilloche } from "./Guilloche";

describe("Guilloche Atom Component", () => {
  it("renders with default variant and testid", () => {
    render(<Guilloche data-testid="guilloche-test" />);
    const el = screen.getByTestId("guilloche-test");
    expect(el).toBeInTheDocument();
    expect(el).toHaveAttribute("data-variant", "blue-gold");
  });

  it("renders with emerald variant", () => {
    render(<Guilloche variant="emerald" data-testid="guilloche-emerald" />);
    const el = screen.getByTestId("guilloche-emerald");
    expect(el).toHaveAttribute("data-variant", "emerald");
  });

  it("renders with violet and slate variants", () => {
    const { unmount } = render(
      <Guilloche variant="violet" data-testid="guilloche-violet" />,
    );
    expect(screen.getByTestId("guilloche-violet")).toHaveAttribute(
      "data-variant",
      "violet",
    );
    unmount();

    render(<Guilloche variant="slate" data-testid="guilloche-slate" />);
    expect(screen.getByTestId("guilloche-slate")).toHaveAttribute(
      "data-variant",
      "slate",
    );
  });
});
