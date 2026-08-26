import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { FieldHelperText } from "./FieldHelperText";

describe("FieldHelperText Atom Component", () => {
  it("renders idle helper message", () => {
    render(<FieldHelperText>Format: STD-2026-XXXX</FieldHelperText>);
    expect(screen.getByText("Format: STD-2026-XXXX")).toBeInTheDocument();
  });

  it("renders error status with alert role and error styling", () => {
    render(
      <FieldHelperText status="error">
        Le matricule étudiant est invalide
      </FieldHelperText>,
    );
    const alert = screen.getByRole("alert");
    expect(alert).toHaveClass("field-helper--error");
    expect(screen.getByTestId("field-helper-icon")).toBeInTheDocument();
  });

  it("renders success status", () => {
    const { container } = render(
      <FieldHelperText status="success">Code vérifié avec succès</FieldHelperText>,
    );
    expect(container.firstChild).toHaveClass("field-helper--success");
  });

  it("allows hiding default status icon", () => {
    render(
      <FieldHelperText status="info" showIcon={false}>
        Information générale
      </FieldHelperText>,
    );
    expect(screen.queryByTestId("field-helper-icon")).not.toBeInTheDocument();
  });
});
