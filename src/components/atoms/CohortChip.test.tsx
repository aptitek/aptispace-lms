import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, test, vi } from "vitest";
import { CohortChip } from "./CohortChip";

afterEach(() => {
  cleanup();
});

describe("CohortChip", () => {
  test("reflects selection state and triggers onSelect callback", () => {
    const onSelect = vi.fn();
    const cohort = {
      id: "apt-26-m1",
      name: "M1 IA & Dev",
      code: "M1-IAD",
      memberCount: 32,
    };

    render(
      <CohortChip cohort={cohort} selected={true} onSelect={onSelect} />,
    );

    const chip = screen.getByTestId("cohort-chip-apt-26-m1");
    expect(chip.getAttribute("aria-pressed")).toBe("true");
    expect(chip.getAttribute("data-selected")).toBe("true");
    expect(chip.textContent).toContain("M1 IA & Dev");

    fireEvent.click(chip);
    expect(onSelect).toHaveBeenCalledWith(cohort);
  });
});
