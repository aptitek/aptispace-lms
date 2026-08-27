import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { TextField } from "./TextField";

describe("TextField Atom Component", () => {
  it("renders input with label and helper text", () => {
    render(
      <TextField
        label="Student ID"
        helperText="Enter your 8-character student ID"
        placeholder="STD-2026"
      />,
    );
    expect(screen.getByLabelText(/Student ID/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText("STD-2026")).toBeInTheDocument();
    expect(
      screen.getByText("Enter your 8-character student ID"),
    ).toBeInTheDocument();
  });

  it("applies glass material and rounded-full styles by default", () => {
    render(<TextField data-testid="test-input" />);
    const wrapper = screen.getByTestId("test-input-wrapper");
    expect(wrapper).toHaveAttribute("data-material", "glass");
    expect(wrapper).toHaveAttribute("data-rounding", "full");
  });

  it("handles error state with aria-invalid and error styling", () => {
    render(
      <TextField
        label="Email"
        status="error"
        helperText="Invalid academic email"
        data-testid="email-input"
      />,
    );
    const input = screen.getByTestId("email-input");
    expect(input).toHaveAttribute("aria-invalid", "true");
    const wrapper = screen.getByTestId("email-input-wrapper");
    expect(wrapper).toHaveAttribute("data-status", "error");
  });

  it("renders leading and trailing icons", () => {
    render(
      <TextField
        leadingIcon={<span data-testid="lead-icon">🔍</span>}
        trailingIcon={<span data-testid="trail-icon">✓</span>}
        data-testid="search-input"
      />,
    );
    expect(screen.getByTestId("lead-icon")).toBeInTheDocument();
    expect(screen.getByTestId("trail-icon")).toBeInTheDocument();
  });

  it("renders leading and trailing icons by icon ID name", () => {
    const { container } = render(
      <TextField
        leadingIcon="Search"
        trailingIcon="UserCheck"
        data-testid="icon-id-input"
      />,
    );
    const svgs = container.querySelectorAll("svg");
    expect(svgs).toHaveLength(2);
  });
});
