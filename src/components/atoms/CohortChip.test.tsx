import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { I18nextProvider } from "react-i18next";
import { afterEach, describe, expect, test, vi } from "vitest";
import { createAppI18n } from "../../client/i18n/instance";
import { CohortChip } from "./CohortChip";

afterEach(() => {
  cleanup();
});

describe("CohortChip", () => {
  test("renders segmented SplitChip and triggers onSelect callback", () => {
    const i18n = createAppI18n("en");
    const onSelect = vi.fn();
    const cohort = {
      id: "apt-26-m1",
      name: "M1 IA & Dev",
      diploma: "M",
      year: 1,
      tags: ["IA", "Dev"],
    };

    render(
      <I18nextProvider i18n={i18n}>
        <CohortChip cohort={cohort} selected={true} onSelect={onSelect} />
      </I18nextProvider>,
    );

    const chip = screen.getByTestId("cohort-chip-apt-26-m1");
    expect(chip.getAttribute("aria-pressed")).toBe("true");
    expect(chip.getAttribute("data-selected")).toBe("true");
    expect(chip.textContent).toContain("M1");
    expect(chip.textContent).toContain("IA");
    expect(chip.textContent).toContain("Dev");

    fireEvent.click(chip);
    expect(onSelect).toHaveBeenCalledWith(cohort);
  });
});
