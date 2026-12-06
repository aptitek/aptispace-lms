import { cleanup, render, screen } from "@testing-library/react";
import { I18nextProvider } from "react-i18next";
import { afterEach, describe, expect, test } from "vitest";
import { createAppI18n } from "../../client/i18n/instance";
import { DEV_ONBOARDING_PROFILE } from "../../core/onboarding/profile";
import { IdentityCardAvatar } from "./IdentityCardAvatar";

afterEach(() => {
  cleanup();
});

describe("IdentityCardAvatar molecule", () => {
  test("renders editable avatar, role chip, and GitHub handle chip", () => {
    const i18n = createAppI18n("en");
    render(
      <I18nextProvider i18n={i18n}>
        <IdentityCardAvatar profile={DEV_ONBOARDING_PROFILE} />
      </I18nextProvider>,
    );

    expect(screen.getByTestId("profile-card-editable-avatar")).toBeTruthy();
    expect(screen.getByTestId("profile-role-chip").textContent).toContain(
      "Student",
    );
    expect(screen.getByTestId("profile-github-chip").textContent).toContain(
      "dev-cadet",
    );
  });
});
