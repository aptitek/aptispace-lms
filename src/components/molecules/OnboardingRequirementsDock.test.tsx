import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { I18nextProvider } from "react-i18next";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, test, vi } from "vitest";
import { createAppI18n } from "../../client/i18n/instance";
import { evaluateOnboardingProgress } from "../../core/onboarding/profile";
import { OnboardingRequirementsDock } from "./OnboardingRequirementsDock";

afterEach(() => {
  cleanup();
});

describe("OnboardingRequirementsDock molecule", () => {
  test("disables submit button while fields are incomplete and displays progress", () => {
    const i18n = createAppI18n("en");
    const onValidate = vi.fn();
    const progress = evaluateOnboardingProgress(
      {
        firstName: "Alex",
        familyName: "",
        email: "",
        avatarUrl: "",
        role: "student",
      },
      "aptitek.io",
    );

    render(
      <I18nextProvider i18n={i18n}>
        <MemoryRouter>
          <OnboardingRequirementsDock
            progress={progress}
            submissionState="idle"
            onValidate={onValidate}
          />
        </MemoryRouter>
      </I18nextProvider>,
    );

    const timeline = screen.getByTestId("onboarding-requirements-list");
    expect(timeline.getAttribute("data-orientation")).toBe("vertical");
    expect(timeline.getAttribute("data-variant")).toBe("compact");
    expect(timeline.getAttribute("data-interactive")).toBe("false");
    expect(
      screen.getByTestId("timeline-node-badge-firstName").getAttribute("data-tone"),
    ).toBe("success");
    expect(
      screen.getByTestId("timeline-node-badge-familyName").getAttribute("data-tone"),
    ).toBe("muted");
    const items = screen.getAllByRole("listitem");
    expect(items).toHaveLength(3);
    expect(items[0]?.getAttribute("data-tone")).toBe("success");
    expect(items[1]?.getAttribute("data-tone")).toBe("muted");
    expect(items[1]?.getAttribute("data-active")).toBe("true");
    expect(items[2]?.getAttribute("data-tone")).toBe("muted");

    expect(
      screen.getByTestId("requirement-firstName").getAttribute("data-status"),
    ).toBe("complete");
    expect(
      screen.getByTestId("requirement-familyName").getAttribute("data-status"),
    ).toBe("pending");
    expect(screen.getByTestId("onboarding-progress-chip").textContent).toContain(
      "1 / 3 Completed",
    );

    const submit = screen.getByTestId("onboarding-submit-btn");
    expect(submit.hasAttribute("disabled")).toBe(true);
    fireEvent.click(submit);
    expect(onValidate).not.toHaveBeenCalled();
  });

  test("enables submission when complete and displays dev confirmation banner", () => {
    const i18n = createAppI18n("en");
    const onValidate = vi.fn();
    const progress = evaluateOnboardingProgress(
      {
        firstName: "Alex",
        familyName: "MERCER",
        email: "alex.mercer@aptitek.io",
        avatarUrl: "",
        role: "student",
      },
      "aptitek.io",
    );

    render(
      <I18nextProvider i18n={i18n}>
        <MemoryRouter>
          <OnboardingRequirementsDock
            progress={progress}
            submissionState="submitted"
            submittedSummary={{
              fullName: "Alex MERCER",
              email: "alex.mercer@aptitek.io",
            }}
            onValidate={onValidate}
          />
        </MemoryRouter>
      </I18nextProvider>,
    );

    const items = screen.getAllByRole("listitem");
    expect(items.every((item) => item.getAttribute("data-tone") === "success")).toBe(
      true,
    );
    expect(items[2]?.getAttribute("data-active")).toBe("true");

    const submit = screen.getByTestId("onboarding-submit-btn");
    expect(submit.hasAttribute("disabled")).toBe(false);
    fireEvent.click(submit);
    expect(onValidate).toHaveBeenCalledTimes(1);

    expect(
      screen.getByTestId("onboarding-dev-submitted").textContent,
    ).toContain("Alex MERCER");
  });
});
