import { describe, expect, test, vi } from "vitest";
import { buildGuillocheGeometry } from "../../core/onboarding/guilloche-geometry";
import {
  renderGuillocheMask,
  type HoloMaskCanvasCtx,
} from "./holo-mask-canvas";

function createMockMaskCtx(): HoloMaskCanvasCtx & {
  readonly strokeCalls: number;
} {
  let strokeCalls = 0;
  return {
    strokeStyle: "",
    fillStyle: "",
    lineWidth: 1,
    globalAlpha: 1,
    font: "",
    textBaseline: "alphabetic",
    save: vi.fn(),
    restore: vi.fn(),
    clearRect: vi.fn(),
    beginPath: vi.fn(),
    moveTo: vi.fn(),
    lineTo: vi.fn(),
    closePath: vi.fn(),
    arc: vi.fn(),
    stroke: vi.fn(() => {
      strokeCalls += 1;
    }),
    fillText: vi.fn(),
    drawImage: vi.fn(),
    get strokeCalls() {
      return strokeCalls;
    },
  };
}

describe("holo-mask-canvas / renderGuillocheMask", () => {
  test("draws all guilloche waves, rosettes, and security rings onto the holo alpha mask", () => {
    const geo = buildGuillocheGeometry("Aptitek", "medium", 0.5);
    const ctx = createMockMaskCtx();

    renderGuillocheMask(ctx, geo, "currentColor");

    expect(ctx.clearRect).toHaveBeenCalledWith(0, 0, geo.viewWidth, geo.viewHeight);
    expect(ctx.strokeCalls).toBe(
      geo.topWaves.length + geo.bottomWaves.length + geo.rosettes.length + 6,
    );
    expect(ctx.arc).toHaveBeenCalledTimes(6);
  });
});
