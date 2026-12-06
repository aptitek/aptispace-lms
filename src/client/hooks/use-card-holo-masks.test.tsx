import { cleanup, render, screen } from "@testing-library/react";
import { useRef } from "react";
import { afterEach, describe, expect, test } from "vitest";
import { useCardHoloMasks } from "./use-card-holo-masks";

afterEach(() => {
  cleanup();
});

function HoloMaskHarness() {
  const ref = useRef<HTMLDivElement | null>(null);
  const masks = useCardHoloMasks(ref, "Aptitek", "/aptitek-logo.svg");
  return (
    <div ref={ref} data-testid="holo-mask-harness">
      <span data-testid="front-mask">{masks.front ?? "none"}</span>
      <span data-testid="back-mask">{masks.back ?? "none"}</span>
    </div>
  );
}

describe("useCardHoloMasks", () => {
  test("mounts cleanly in happy-dom without throwing when canvas blob is unavailable", () => {
    render(<HoloMaskHarness />);
    expect(screen.getByTestId("holo-mask-harness")).toBeTruthy();
    expect(screen.getByTestId("front-mask").textContent).toBe("none");
  });
});
