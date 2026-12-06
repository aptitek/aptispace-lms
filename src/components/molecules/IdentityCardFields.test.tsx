import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { I18nextProvider } from "react-i18next";
import { afterEach, describe, expect, test, vi } from "vitest";
import { createAppI18n } from "../../client/i18n/instance";
import { DEV_ONBOARDING_PROFILE } from "../../core/onboarding/profile";
import { IdentityCardFields } from "./IdentityCardFields";

afterEach(() => {
  cleanup();
});

describe("IdentityCardFields molecule", () => {
  test("commits name edits and derives institutional email prefix until overridden", () => {
    const i18n = createAppI18n("en");
    const onFieldChange = vi.fn();

    render(
      <I18nextProvider i18n={i18n}>
        <IdentityCardFields
          profile={DEV_ONBOARDING_PROFILE}
          cleanDomain="aptitek.io"
          usernamePattern="{first}.{last}"
          onFieldChange={onFieldChange}
        />
      </I18nextProvider>,
    );

    fireEvent.click(screen.getByTestId("id-card-first-name-edit-btn"));
    const firstInput = screen.getByTestId("id-card-first-name-value");
    firstInput.textContent = "Alex";
    fireEvent.input(firstInput);
    fireEvent.keyDown(firstInput, { key: "Enter" });

    expect(onFieldChange).toHaveBeenCalledWith("firstName", "Alex");
    expect(onFieldChange).toHaveBeenCalledWith("emailPrefix", "alex");
  });
});
