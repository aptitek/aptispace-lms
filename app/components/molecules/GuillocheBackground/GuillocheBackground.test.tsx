import { render } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { GuillocheBackground } from "./GuillocheBackground";

describe("GuillocheBackground Molecule Component", () => {
  it("renders SVG with fine security rosette/guilloche paths", () => {
    const { container } = render(<GuillocheBackground />);
    const svg = container.querySelector("svg");
    expect(svg).toBeInTheDocument();
    expect(svg?.querySelectorAll("path").length).toBeGreaterThan(0);
  });

  it("supports theme customization (e.g. blue-gold, emerald, violet)", () => {
    const { container } = render(<GuillocheBackground variant="emerald" />);
    expect(container.querySelector('[data-variant="emerald"]')).toBeInTheDocument();
  });

  it("applies subtle opacity and absolute container positioning", () => {
    const { container } = render(<GuillocheBackground className="test-bg" />);
    const root = container.firstChild as HTMLElement;
    expect(root).toHaveClass("absolute");
    expect(root).toHaveClass("test-bg");
  });
});
