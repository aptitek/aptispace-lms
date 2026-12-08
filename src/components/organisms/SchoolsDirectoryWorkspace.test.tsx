import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { I18nextProvider } from "react-i18next";
import { afterEach, describe, expect, test, vi } from "vitest";
import { createAppI18n } from "../../client/i18n/instance";
import { DEV_SCHOOLS_CATALOG } from "../../core/schools/catalog";
import { SchoolsDirectoryWorkspace } from "./SchoolsDirectoryWorkspace";

afterEach(() => {
  cleanup();
});

describe("SchoolsDirectoryWorkspace", () => {
  test("highlights schools, selects cohorts, collapses accordion, and emits toasts", () => {
    const i18n = createAppI18n("en");
    const onNotify = vi.fn();

    render(
      <I18nextProvider i18n={i18n}>
        <SchoolsDirectoryWorkspace
          schools={DEV_SCHOOLS_CATALOG}
          onNotify={onNotify}
        />
      </I18nextProvider>,
    );

    expect(screen.getByTestId("schools-workspace")).toBeTruthy();
    expect(screen.getByTestId("accordion-schools-filter-summary").textContent).toBe(
      "Aptitek",
    );

    fireEvent.click(screen.getByTestId("school-tile-school-nova-tech"));
    expect(onNotify).toHaveBeenCalledWith({
      id: "school-selected",
      message: "School selected: Nova Tech Institute",
    });
    expect(screen.getByTestId("accordion-schools-filter-summary").textContent).toBe(
      "Nova Tech Institute",
    );

    fireEvent.click(screen.getByTestId("cohort-chip-nova-26-m1"));
    expect(onNotify).toHaveBeenCalledWith({
      id: "cohort-selected",
      message: "Cohort selected: M1 Distributed Web (Nova Tech Institute)",
    });

    fireEvent.click(screen.getByTestId("add-school-btn"));
    expect(onNotify).toHaveBeenCalledWith({
      id: "add-school",
      message: "Add school action triggered (dev mode)",
    });

    fireEvent.click(screen.getByTestId("add-cohort-btn-2026-2027"));
    expect(onNotify).toHaveBeenCalledWith({
      id: "add-cohort",
      message: "Add cohort to 2026-2027 for Nova Tech Institute (dev mode)",
    });

    fireEvent.click(screen.getByTestId("accordion-schools-filter-trigger"));
    expect(
      screen
        .getByTestId("accordion-schools-filter-panel")
        .hasAttribute("hidden"),
    ).toBe(true);
  });
});
