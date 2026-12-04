import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import axe from "axe-core";
import { afterEach, describe, expect, test, vi } from "vitest";
import { ActionButton } from "./ActionButton";

afterEach(() => {
  cleanup();
});

describe("ActionButton", () => {
  test("renders accessible M3E button with explicit type, tone, click handler, and zero axe violations", async () => {
    const handleClick = vi.fn();
    const { container } = render(
      <ActionButton
        label="Enregistrer"
        tone="secondary"
        dataTestId="save-btn"
        onClick={handleClick}
      />,
    );

    const btn = screen.getByTestId("save-btn");
    expect(btn.getAttribute("type")).toBe("button");
    expect(btn.textContent).toBe("Enregistrer");
    fireEvent.click(btn);
    expect(handleClick).toHaveBeenCalledTimes(1);

    const results = await axe.run(container);
    expect(results.violations).toEqual([]);
  });
});
