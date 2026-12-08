import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { I18nextProvider } from "react-i18next";
import { afterEach, describe, expect, test, vi } from "vitest";
import { createAppI18n } from "../../client/i18n/instance";
import { DEV_ONBOARDING_PROFILE } from "../../core/onboarding/profile";
import { RailUserAvatar } from "./RailUserAvatar";

afterEach(() => {
  cleanup();
});

describe("RailUserAvatar", () => {
  test("renders role shape/tone avatar with hover-revealed textless red logout and optional blue stop impersonating buttons", () => {
    const i18n = createAppI18n("en");
    const onLogout = vi.fn();
    const onStopImpersonating = vi.fn();

    render(
      <I18nextProvider i18n={i18n}>
        <RailUserAvatar
          profile={{
            ...DEV_ONBOARDING_PROFILE,
            firstName: "Camille",
            familyName: "MARTIN",
            role: "admin",
          }}
          locale="en"
          isImpersonating
          onLogout={onLogout}
          onStopImpersonating={onStopImpersonating}
        />
      </I18nextProvider>,
    );

    const avatar = screen.getByTestId("rail-user-avatar");
    expect(avatar.getAttribute("data-shape")).toBe("9-sided-cookie");
    expect(avatar.getAttribute("data-tone")).toBe("tertiary");

    const shell = screen.getByTestId("rail-user-avatar-shell");
    const trigger = screen.getByTestId("rail-user-avatar-trigger");
    expect(shell.getAttribute("data-open")).toBe("false");
    fireEvent.click(trigger);
    expect(shell.getAttribute("data-open")).toBe("true");
    expect(trigger.getAttribute("aria-expanded")).toBe("true");

    const pill = screen.getByTestId("rail-user-menu");
    expect(pill.getAttribute("data-pill")).toBe("true");

    const stopBtn = screen.getByTestId("rail-stop-impersonating-btn");
    expect(stopBtn.getAttribute("aria-label")).toBe("Stop impersonating");
    expect(stopBtn.textContent?.trim()).toBe("");
    fireEvent.click(stopBtn);
    expect(onStopImpersonating).toHaveBeenCalledTimes(1);

    const logoutBtn = screen.getByTestId("rail-logout-btn");
    expect(logoutBtn.getAttribute("aria-label")).toBe("Sign out");
    expect(logoutBtn.textContent?.trim()).toBe("");
    fireEvent.click(logoutBtn);
    expect(onLogout).toHaveBeenCalledTimes(1);
  });

  test("applies pill shape for student and ghost-ish shape for instructor", () => {
    const i18n = createAppI18n("en");
    render(
      <I18nextProvider i18n={i18n}>
        <RailUserAvatar
          profile={{ ...DEV_ONBOARDING_PROFILE, role: "student" }}
          locale="en"
          onLogout={vi.fn()}
        />
      </I18nextProvider>,
    );
    expect(
      screen.getByTestId("rail-user-avatar").getAttribute("data-shape"),
    ).toBe("pill");
    cleanup();

    render(
      <I18nextProvider i18n={i18n}>
        <RailUserAvatar
          profile={{ ...DEV_ONBOARDING_PROFILE, role: "instructor" }}
          locale="en"
          onLogout={vi.fn()}
        />
      </I18nextProvider>,
    );
    expect(
      screen.getByTestId("rail-user-avatar").getAttribute("data-shape"),
    ).toBe("ghost-ish");
  });
});
