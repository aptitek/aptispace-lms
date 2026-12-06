import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, test } from "vitest";
import { BrandWordmark } from "./BrandWordmark";

afterEach(() => {
  cleanup();
});

describe("BrandWordmark", () => {
  test("renders Apti and Space segments with their respective typography classes", () => {
    render(<BrandWordmark />);

    const mark = screen.getByTestId("brand-wordmark");
    expect(mark.textContent).toBe("AptiSpace");
    expect(mark.querySelector(".brand-wordmark-apti")?.textContent).toBe(
      "Apti",
    );
    expect(mark.querySelector(".brand-wordmark-space")?.textContent).toBe(
      "Space",
    );
  });
});
