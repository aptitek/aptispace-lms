import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, test, vi } from "vitest";
import { buildElectronicsGeometry } from "../../core/onboarding/electronics-geometry";
import {
  CardElectronics,
  renderElectronicsCanvas,
  type ElectronicsCanvasCtx,
} from "./CardElectronics";

afterEach(() => {
  cleanup();
});

describe("CardElectronics atom", () => {
  test("renders retina-oversampled electronics canvas layer for front and back sides", () => {
    render(<CardElectronics side="front" chipView="back" />);
    const frontCanvas = screen.getByTestId("id-card-electronics-front");
    expect(frontCanvas.getAttribute("width")).toBe("856");
    expect(frontCanvas.getAttribute("height")).toBe("540");
    expect(frontCanvas.getAttribute("data-chip-view")).toBe("back");
  });

  test("draws outer/inner coils and chip geometry onto a 2D context", () => {
    const roundRect = vi.fn();
    const mockCtx: ElectronicsCanvasCtx = {
      save: vi.fn(),
      restore: vi.fn(),
      setTransform: vi.fn(),
      clearRect: vi.fn(),
      translate: vi.fn(),
      scale: vi.fn(),
      beginPath: vi.fn(),
      roundRect,
      arc: vi.fn(),
      fill: vi.fn(),
      stroke: vi.fn(),
      setLineDash: vi.fn(),
      createLinearGradient: () => ({ addColorStop: vi.fn() }),
      lineWidth: 1,
      lineCap: "round",
      lineJoin: "round",
      globalAlpha: 1,
      fillStyle: "",
      strokeStyle: "",
    };

    renderElectronicsCanvas(
      mockCtx,
      buildElectronicsGeometry("back"),
      "front",
      {
        primary: "currentColor",
        highlight: "currentColor",
        glow: "currentColor",
        groove: "currentColor",
      },
    );

    expect(roundRect).toHaveBeenCalled();
  });
});
