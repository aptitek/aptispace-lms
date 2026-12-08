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
  test("renders role-shaped editable avatar, role chip, and GitHub handle chip for student, instructor, and admin", () => {
    const i18n = createAppI18n("en");
    const cases = [
      {
        role: "student" as const,
        label: "Student",
        avatarShape: "pill",
        chipShape: "asymmetric",
      },
      {
        role: "instructor" as const,
        label: "Instructor",
        avatarShape: "ghost-ish",
        chipShape: "arch",
      },
      {
        role: "admin" as const,
        label: "Admin",
        avatarShape: "9-sided-cookie",
        chipShape: "bun",
      },
    ];

    for (const c of cases) {
      render(
        <I18nextProvider i18n={i18n}>
          <IdentityCardAvatar
            profile={{ ...DEV_ONBOARDING_PROFILE, role: c.role }}
          />
        </I18nextProvider>,
      );

      expect(
        screen
          .getByTestId("profile-card-editable-avatar-shape")
          .getAttribute("data-shape"),
      ).toBe(c.avatarShape);
      const roleChip = screen.getByTestId("profile-role-chip");
      expect(roleChip.textContent).toContain(c.label);
      expect(roleChip.getAttribute("data-shape")).toBe(c.chipShape);
      expect(screen.getByTestId("profile-github-chip").textContent).toContain(
        "dev-cadet",
      );
      cleanup();
    }
  });
});
