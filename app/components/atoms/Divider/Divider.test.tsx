import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Divider } from "./Divider";

describe("Divider Atom Component", () => {
  it("renders a simple horizontal separator without text", () => {
    render(<Divider data-testid="test-divider" />);
    const divider = screen.getByTestId("test-divider");
    expect(divider).toHaveAttribute("role", "separator");
    expect(divider).toHaveAttribute("aria-orientation", "horizontal");
  });

  it("renders with children label in the middle", () => {
    render(<Divider data-testid="test-divider">OR CONTINUE</Divider>);
    expect(screen.getByText("OR CONTINUE")).toBeInTheDocument();
    expect(screen.getByTestId("test-divider-content")).toBeInTheDocument();
  });

  it("supports vertical orientation", () => {
    render(<Divider orientation="vertical" data-testid="vertical-divider" />);
    const divider = screen.getByTestId("vertical-divider");
    expect(divider).toHaveAttribute("aria-orientation", "vertical");
  });
});
