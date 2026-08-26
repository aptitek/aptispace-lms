import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Ribbon } from "./Ribbon";

describe("Ribbon Atom", () => {
  it("renders default ALPHA text in top-right position", () => {
    render(<Ribbon />);
    expect(screen.getByText("ALPHA")).toBeInTheDocument();
    expect(screen.getByLabelText("Status: ALPHA")).toBeInTheDocument();
  });

  it("renders custom text and variant correctly", () => {
    render(<Ribbon text="BETA" variant="cyan" position="top-left" size="sm" />);
    expect(screen.getByText("BETA")).toBeInTheDocument();
  });

  it("renders custom children if passed", () => {
    render(
      <Ribbon>
        <span>CUSTOM BADGE</span>
      </Ribbon>,
    );
    expect(screen.getByText("CUSTOM BADGE")).toBeInTheDocument();
  });
});
