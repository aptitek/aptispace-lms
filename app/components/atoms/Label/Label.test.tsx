import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import React from "react";
import { Label, FieldLabel, FieldHelperText } from "./Label";

describe("Label Atom Component", () => {
  it("renders static label with helper text and required star", () => {
    render(
      <Label
        required
        helperText="Enter full official name"
        errorText={undefined}
      >
        Cardholder Name
      </Label>,
    );
    expect(screen.getByText("Cardholder Name")).toBeInTheDocument();
    expect(screen.getByTestId("required-indicator")).toBeInTheDocument();
    expect(screen.getByTestId("label-helper-text")).toHaveTextContent(
      "Enter full official name",
    );
  });

  it("handles inline edit mode on click, typing, and save", () => {
    const handleSave = vi.fn();
    render(
      <Label isEditable value="Jane Doe" onSave={handleSave}>
        Jane Doe
      </Label>,
    );

    const label = screen.getByTestId("label");
    fireEvent.click(label);

    const input = screen.getByTestId("label-edit-input");
    expect(input).toBeInTheDocument();
    expect(input).toHaveValue("Jane Doe");

    fireEvent.change(input, { target: { value: "Jane Smith" } });
    fireEvent.keyDown(input, { key: "Enter" });

    expect(handleSave).toHaveBeenCalledWith("Jane Smith");
  });

  it("renders backward-compatible FieldLabel and FieldHelperText", () => {
    render(<FieldLabel>Email</FieldLabel>);
    expect(screen.getByText("Email")).toBeInTheDocument();

    render(<FieldHelperText variant="error">Invalid email</FieldHelperText>);
    expect(screen.getByText("Invalid email")).toBeInTheDocument();
  });
});
