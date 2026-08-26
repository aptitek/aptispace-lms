import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { PersonaButton } from "./PersonaButton";

describe("PersonaButton Molecule Component", () => {
  it("renders persona name, role and email", () => {
    render(
      <PersonaButton
        name="Aptitek (Administrator)"
        role="ADMIN"
        email="admin@aptispace.io"
        iconType="admin"
        data-testid="admin-persona"
      />,
    );
    expect(screen.getByTestId("admin-persona-name")).toHaveTextContent(
      "Aptitek (Administrator)",
    );
    expect(screen.getByTestId("admin-persona-email")).toHaveTextContent(
      "admin@aptispace.io",
    );
    expect(screen.getByText("ADMIN")).toBeInTheDocument();
  });

  it("handles click callback", () => {
    const handleClick = vi.fn();
    render(
      <PersonaButton
        name="Elena Rostova"
        role="STUDENT"
        onClick={handleClick}
        data-testid="student-persona"
      />,
    );
    fireEvent.click(screen.getByTestId("student-persona"));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
