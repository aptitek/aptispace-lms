import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, test, vi } from "vitest";
import { buildGuillocheGeometry } from "../../core/onboarding/guilloche-geometry";
import {
  CardGuilloche,
  renderGuillocheCanvas,
  type GuillocheCanvasCtx,
} from "./CardGuilloche";

afterEach(() => {
  cleanup();
});

describe("CardGuilloche atom", () => {
  test("renders retina-oversampled pre-baked iridescent guilloche canvas without extra DOM overlays", () => {
    render(<CardGuilloche seed="Aptitek" />);

    const canvas = screen.getByTestId("id-card-guilloche");
    expect(canvas.getAttribute("width")).toBe("856");
    expect(canvas.getAttribute("height")).toBe("540");
    expect(canvas.getAttribute("data-seed")).toBe("Aptitek");
    expect(screen.queryByTestId("id-card-guilloche-holo")).toBeNull();
  });

  test("strokes iridescent gradient waves, spirograph rosettes, and concentric rings onto 2D context", () => {
    const stroke = vi.fn();
    const addColorStop = vi.fn();
    const mockCtx: GuillocheCanvasCtx = {
      save: vi.fn(),
      restore: vi.fn(),
      setTransform: vi.fn(),
      clearRect: vi.fn(),
      beginPath: vi.fn(),
      moveTo: vi.fn(),
      lineTo: vi.fn(),
      closePath: vi.fn(),
      arc: vi.fn(),
      stroke,
      setLineDash: vi.fn(),
      createLinearGradient: () => ({ addColorStop }),
      lineWidth: 1,
      globalAlpha: 1,
      strokeStyle: "",
    };

    renderGuillocheCanvas(mockCtx, buildGuillocheGeometry("Aptitek"), {
      primary: "currentColor",
      secondary: "currentColor",
      warning: "currentColor",
      accent: "currentColor",
    });

    expect(addColorStop).toHaveBeenCalledTimes(8);
    expect(stroke).toHaveBeenCalled();
  });
});
