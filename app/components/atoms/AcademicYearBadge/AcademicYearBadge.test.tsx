import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { AcademicYearBadge } from "./AcademicYearBadge";

describe("AcademicYearBadge Atom", () => {
  it("renders academic year text and validity label", () => {
    render(<AcademicYearBadge year="2025 - 2026" />);
    expect(screen.getByText("2025 - 2026")).toBeInTheDocument();
  });

  it("shows active status indicator", () => {
    const { container } = render(<AcademicYearBadge year="2025 - 2026" isActive />);
    expect(container.querySelector('[data-testid="active-dot"]')).toBeInTheDocument();
  });
});
