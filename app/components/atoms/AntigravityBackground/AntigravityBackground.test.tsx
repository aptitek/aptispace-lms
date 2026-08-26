import { render } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { AntigravityBackground } from "./AntigravityBackground";

describe("AntigravityBackground Atom", () => {
  beforeEach(() => {
    HTMLCanvasElement.prototype.getContext = vi.fn().mockReturnValue({
      save: vi.fn(),
      restore: vi.fn(),
      scale: vi.fn(),
      translate: vi.fn(),
      rotate: vi.fn(),
      beginPath: vi.fn(),
      moveTo: vi.fn(),
      quadraticCurveTo: vi.fn(),
      closePath: vi.fn(),
      fill: vi.fn(),
      arc: vi.fn(),
      clearRect: vi.fn(),
    });
  });

  it("renders the canvas element with aria-hidden", () => {
    const { container } = render(<AntigravityBackground />);
    const canvas = container.querySelector("canvas");
    expect(canvas).toBeInTheDocument();
    expect(canvas).toHaveAttribute("aria-hidden", "true");
  });

  it("applies custom className prop", () => {
    const { container } = render(
      <AntigravityBackground className="custom-test-class" />,
    );
    const canvas = container.querySelector("canvas");
    expect(canvas).toHaveClass("custom-test-class");
  });

  it("adapts dynamically when data-theme dev is active", () => {
    document.documentElement.setAttribute("data-theme", "dev");
    document.documentElement.setAttribute("data-color-mode", "dark");
    const { container } = render(<AntigravityBackground particleCount={10} />);
    const canvas = container.querySelector("canvas");
    expect(canvas).toBeInTheDocument();
  });
});
