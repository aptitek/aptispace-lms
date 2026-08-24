import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { UsernameBadge } from "./UsernameBadge";

describe("UsernameBadge Atom", () => {
  it("renders student surname, given names, and matricule/ID", () => {
    render(
      <UsernameBadge
        surname="DUPONT"
        givenNames="Élise-Marie"
        studentId="STU202688"
      />,
    );
    expect(screen.getByText("DUPONT")).toBeInTheDocument();
    expect(screen.getByText("Élise-Marie")).toBeInTheDocument();
    expect(screen.getByText(/STU202688/)).toBeInTheDocument();
  });
});
