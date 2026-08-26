import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { FieldLabel } from "./FieldLabel";

describe("FieldLabel Atom Component", () => {
  it("renders label text correctly", () => {
    render(<FieldLabel htmlFor="username">Matricule Étudiant</FieldLabel>);
    expect(screen.getByText("Matricule Étudiant")).toBeInTheDocument();
    expect(screen.getByTestId("field-label")).toHaveAttribute("for", "username");
  });

  it("renders required star when required is true", () => {
    render(<FieldLabel required>Nom de Famille</FieldLabel>);
    expect(screen.getByTestId("required-star")).toBeInTheDocument();
    expect(screen.getByTestId("required-star")).toHaveTextContent("★");
  });

  it("applies variant and size classes", () => {
    const { container: scifiContainer } = render(
      <FieldLabel variant="scifi" size="xs">
        Edge Node
      </FieldLabel>,
    );
    expect(scifiContainer.firstChild).toHaveClass("field-label--scifi");
    expect(scifiContainer.firstChild).toHaveClass("field-label--xs");

    const { container: monoContainer } = render(
      <FieldLabel variant="mono" size="md">
        ISO Specification
      </FieldLabel>,
    );
    expect(monoContainer.firstChild).toHaveClass("field-label--mono");
    expect(monoContainer.firstChild).toHaveClass("field-label--md");
  });

  it("renders optional badge", () => {
    render(
      <FieldLabel badge={<span data-testid="test-badge">AUTO</span>}>
        Security Chip ID
      </FieldLabel>,
    );
    expect(screen.getByTestId("test-badge")).toBeInTheDocument();
  });
});
