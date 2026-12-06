import { cleanup, render } from "@testing-library/react";
import { useRef } from "react";
import { afterEach, describe, expect, test, vi } from "vitest";
import { useThemeCanvasEffect } from "./use-theme-canvas";

afterEach(() => {
  cleanup();
});

function ProbeCanvas(props: { readonly onDraw: () => void }) {
  const ref = useRef<HTMLCanvasElement | null>(null);
  useThemeCanvasEffect(ref, props.onDraw);
  return <canvas ref={ref} data-testid="probe-canvas" />;
}

describe("useThemeCanvasEffect hook", () => {
  test("mounts cleanly when 2D canvas context is unavailable in headless DOM", () => {
    const onDraw = vi.fn();
    const { getByTestId } = render(<ProbeCanvas onDraw={onDraw} />);
    expect(getByTestId("probe-canvas")).toBeTruthy();
    expect(onDraw).not.toHaveBeenCalled();
  });
});
