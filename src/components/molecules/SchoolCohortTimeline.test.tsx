import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { I18nextProvider } from "react-i18next";
import { afterEach, describe, expect, test, vi } from "vitest";
import { createAppI18n } from "../../client/i18n/instance";
import { DEV_SCHOOLS_CATALOG } from "../../core/schools/catalog";
import { SchoolCohortTimeline } from "./SchoolCohortTimeline";

afterEach(() => {
  cleanup();
});

describe("SchoolCohortTimeline", () => {
  test("renders academic years with selectable cohort chips and add buttons", () => {
    const i18n = createAppI18n("en");
    const onSelectCohort = vi.fn();
    const onAddCohort = vi.fn();
    const school = DEV_SCHOOLS_CATALOG[0];
    if (!school) throw new Error("Missing dev school fixture");

    render(
      <I18nextProvider i18n={i18n}>
        <SchoolCohortTimeline
          school={school}
          selectedCohortId="apt-26-m1"
          orientation="horizontal"
          onSelectCohort={onSelectCohort}
          onAddCohort={onAddCohort}
        />
      </I18nextProvider>,
    );

    const timeline = screen.getByTestId("schools-cohort-timeline");
    expect(timeline.getAttribute("data-orientation")).toBe("horizontal");
    expect(timeline.getAttribute("data-labels")).toBe("between");
    expect(screen.getByText("2026")).toBeTruthy();
    expect(screen.getByText("2028")).toBeTruthy();

    fireEvent.click(screen.getByTestId("cohort-chip-apt-26-m2"));
    expect(onSelectCohort).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByTestId("add-cohort-btn-2026-2027"));
    expect(onAddCohort).toHaveBeenCalledWith(school.academicYears[1]);
  });
});
