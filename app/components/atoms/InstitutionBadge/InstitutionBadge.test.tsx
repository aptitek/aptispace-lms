import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { InstitutionBadge } from "./InstitutionBadge";

describe("InstitutionBadge Atom", () => {
  it("renders school name and logo or crest", () => {
    render(
      <InstitutionBadge
        institutionName="Aptispace Institute"
        subTitle="Paris Campus"
      />,
    );
    expect(screen.getByText("Aptispace Institute")).toBeInTheDocument();
    expect(screen.getByText("Paris Campus")).toBeInTheDocument();
  });

  it("renders institution crest/emblem icon", () => {
    const { container } = render(<InstitutionBadge institutionName="School" />);
    expect(container.querySelector("svg")).toBeInTheDocument();
  });
});
