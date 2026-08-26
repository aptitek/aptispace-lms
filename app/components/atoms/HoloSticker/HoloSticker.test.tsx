import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import React from "react";
import { HoloSticker } from "./HoloSticker";

describe("HoloSticker Atom Component", () => {
  it("renders with child content, refraction, and spotlight layers", () => {
    render(
      <HoloSticker data-testid="test-holo-sticker">
        <div>Holographic Security Shield</div>
      </HoloSticker>,
    );

    expect(screen.getByTestId("test-holo-sticker")).toBeInTheDocument();
    expect(screen.getByText("Holographic Security Shield")).toBeInTheDocument();
    expect(
      screen.getByTestId("test-holo-sticker-refraction"),
    ).toBeInTheDocument();
    expect(
      screen.getByTestId("test-holo-sticker-spotlight"),
    ).toBeInTheDocument();
  });
});
