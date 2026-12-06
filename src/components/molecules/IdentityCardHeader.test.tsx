import { cleanup, render, screen } from "@testing-library/react";
import { I18nextProvider } from "react-i18next";
import { afterEach, describe, expect, test } from "vitest";
import { createAppI18n } from "../../client/i18n/instance";
import { IdentityCardHeader } from "./IdentityCardHeader";

afterEach(() => {
  cleanup();
});

describe("IdentityCardHeader molecule", () => {
  test("renders institution logo and student cohort SplitChip segments", () => {
    const i18n = createAppI18n("en");
    render(
      <I18nextProvider i18n={i18n}>
        <IdentityCardHeader
          institutionName="Aptitek"
          schoolLogoUrl="/aptitek-logo.svg"
          role="student"
          cohort={{ diploma: "M", year: 1, tags: ["IA", "Dev"] }}
          year="2026-2027"
        />
      </I18nextProvider>,
    );

    const logo = screen.getByTestId("profile-institution-logo");
    expect(logo.getAttribute("alt")).toContain("Aptitek");

    const cohortChip = screen.getByTestId("profile-cohort-chip");
    expect(cohortChip.textContent).toContain("M1");
    expect(cohortChip.textContent).toContain("IA");
    expect(cohortChip.textContent).toContain("2026-2027");
  });

  test("renders all-cohorts chip for instructor without cohort and hides chips for admin", () => {
    const i18n = createAppI18n("en");
    const { rerender } = render(
      <I18nextProvider i18n={i18n}>
        <IdentityCardHeader institutionName="Aptitek" role="instructor" />
      </I18nextProvider>,
    );

    expect(screen.getByTestId("profile-all-cohorts-chip").textContent).toContain(
      "All Cohorts",
    );

    rerender(
      <I18nextProvider i18n={i18n}>
        <IdentityCardHeader institutionName="Aptitek" role="admin" year="2026" />
      </I18nextProvider>,
    );

    expect(screen.queryByTestId("profile-cohort-chip")).toBeNull();
    expect(screen.queryByTestId("profile-all-cohorts-chip")).toBeNull();
  });
});
