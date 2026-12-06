import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { I18nextProvider } from "react-i18next";
import { afterEach, describe, expect, test, vi } from "vitest";
import { createAppI18n } from "../../client/i18n/instance";
import {
  buildOnboardingMrzData,
  DEV_ONBOARDING_PROFILE,
  DEV_ONBOARDING_SCHOOL,
} from "../../core/onboarding/profile";
import { EditableIdentityCard } from "./EditableIdentityCard";

afterEach(() => {
  cleanup();
});

function commitEditableField(testId: string, nextValue: string) {
  const editBtn = screen.getByTestId(`${testId}-edit-btn`);
  fireEvent.click(editBtn);
  const valueEl = screen.getByTestId(`${testId}-value`);
  valueEl.textContent = nextValue;
  fireEvent.input(valueEl);
  fireEvent.keyDown(valueEl, { key: "Enter" });
}

describe("EditableIdentityCard organism", () => {
  test("renders front editable fields, GitHub chip, and live MRZ on back face", () => {
    const i18n = createAppI18n("en");
    const onFieldChange = vi.fn();
    const profile = {
      ...DEV_ONBOARDING_PROFILE,
      firstName: "Alex",
      familyName: "MERCER",
      email: "alex.mercer@aptitek.io",
    };

    render(
      <I18nextProvider i18n={i18n}>
        <EditableIdentityCard
          institutionName={DEV_ONBOARDING_SCHOOL.name}
          schoolLogoUrl={DEV_ONBOARDING_SCHOOL.logoUrl}
          cohort={DEV_ONBOARDING_SCHOOL.defaultCohort}
          year={DEV_ONBOARDING_SCHOOL.cohortYear}
          emailDomain={DEV_ONBOARDING_SCHOOL.emailDomain}
          usernamePattern={DEV_ONBOARDING_SCHOOL.usernamePattern}
          profile={profile}
          mrzData={buildOnboardingMrzData({
            schoolId: DEV_ONBOARDING_SCHOOL.id,
            firstName: profile.firstName,
            familyName: profile.familyName,
          })}
          onFieldChange={onFieldChange}
        />
      </I18nextProvider>,
    );

    expect(screen.getByTestId("profile-github-chip").textContent).toContain(
      "dev-cadet",
    );
    expect(screen.getByTestId("id-card-email-suffix").textContent).toBe(
      "aptitek.io",
    );
    expect(screen.getByTestId("mrz-zone-code").textContent).toContain(
      "MERCER<<ALEX",
    );
  });

  test("auto-derives institutional email prefix when first and family names change", () => {
    const i18n = createAppI18n("en");
    const onFieldChange = vi.fn();

    render(
      <I18nextProvider i18n={i18n}>
        <EditableIdentityCard
          institutionName={DEV_ONBOARDING_SCHOOL.name}
          schoolLogoUrl={DEV_ONBOARDING_SCHOOL.logoUrl}
          cohort={DEV_ONBOARDING_SCHOOL.defaultCohort}
          year={DEV_ONBOARDING_SCHOOL.cohortYear}
          emailDomain={DEV_ONBOARDING_SCHOOL.emailDomain}
          usernamePattern={DEV_ONBOARDING_SCHOOL.usernamePattern}
          profile={DEV_ONBOARDING_PROFILE}
          mrzData={buildOnboardingMrzData({
            schoolId: DEV_ONBOARDING_SCHOOL.id,
          })}
          onFieldChange={onFieldChange}
        />
      </I18nextProvider>,
    );

    commitEditableField("id-card-first-name", "Camille");
    expect(onFieldChange).toHaveBeenCalledWith("firstName", "Camille");
    expect(onFieldChange).toHaveBeenCalledWith("emailPrefix", "camille");

    commitEditableField("id-card-family-name", "martin");
    expect(onFieldChange).toHaveBeenCalledWith("familyName", "MARTIN");
  });
});
