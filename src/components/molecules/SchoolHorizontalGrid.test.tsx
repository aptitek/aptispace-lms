import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { I18nextProvider } from "react-i18next";
import { afterEach, describe, expect, test, vi } from "vitest";
import { createAppI18n } from "../../client/i18n/instance";
import { DEV_SCHOOLS_CATALOG } from "../../core/schools/catalog";
import { SchoolHorizontalGrid } from "./SchoolHorizontalGrid";

afterEach(() => {
  cleanup();
});

describe("SchoolHorizontalGrid", () => {
  test("renders horizontal reapti ItemGrid with schools and trailing add button", () => {
    const i18n = createAppI18n("en");
    const onSelectSchool = vi.fn();
    const onAddSchool = vi.fn();

    render(
      <I18nextProvider i18n={i18n}>
        <SchoolHorizontalGrid
          schools={DEV_SCHOOLS_CATALOG}
          selectedSchoolId="school-aptitek"
          onSelectSchool={onSelectSchool}
          onAddSchool={onAddSchool}
        />
      </I18nextProvider>,
    );

    const grid = screen.getByTestId("schools-item-grid");
    expect(grid.getAttribute("data-orientation")).toBe("horizontal");
    expect(grid.getAttribute("data-tracks")).toBe("1");

    fireEvent.click(screen.getByTestId("school-tile-school-nova-tech"));
    expect(onSelectSchool).toHaveBeenCalledWith(DEV_SCHOOLS_CATALOG[1]);

    fireEvent.click(screen.getByTestId("add-school-btn"));
    expect(onAddSchool).toHaveBeenCalledTimes(1);
  });
});
