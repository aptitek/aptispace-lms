import { describe, expect, test } from "vitest";
import {
  buildOnboardingMrzData,
  composeOnboardingEmail,
  DEV_ONBOARDING_PROFILE,
  DEV_ONBOARDING_SCHOOL,
  evaluateOnboardingProgress,
  extractEmailPrefix,
  resolveAvatarShapeForRole,
} from "./profile";

describe("Onboarding profile helpers and progress evaluation", () => {
  test("maps roles to distinct M3E avatar shapes", () => {
    expect(resolveAvatarShapeForRole("student")).toBe("circle");
    expect(resolveAvatarShapeForRole("instructor")).toBe("square");
    expect(resolveAvatarShapeForRole("admin")).toBe("hexagon");
  });

  test("extracts email prefixes and enforces fixed institutional domain", () => {
    expect(extractEmailPrefix("alex.mercer@aptitek.io")).toBe("alex.mercer");
    expect(extractEmailPrefix("alex")).toBe("alex");
    expect(composeOnboardingEmail("alex.mercer", "aptitek.io")).toBe(
      "alex.mercer@aptitek.io",
    );
    expect(composeOnboardingEmail("alex@evil.com", "aptitek.io")).toBe(
      "alex@aptitek.io",
    );
    expect(composeOnboardingEmail("alex@gmail.com", "")).toBe("alex@gmail.com");
  });

  test("builds default ICAO 9303 MRZ payload from onboarding fields", () => {
    const mrz = buildOnboardingMrzData({
      schoolId: "aptitek",
      userId: 42,
      firstName: "Camille",
      familyName: "Martin",
    });
    expect(mrz.issuingState).toBe("APT");
    expect(mrz.documentNumber).toBe("0042");
    expect(mrz.surname).toBe("MARTIN");
    expect(mrz.givenNames).toBe("CAMILLE");
  });

  test("evaluates onboarding completion progress across all 3 required fields", () => {
    const emptyProgress = evaluateOnboardingProgress(
      DEV_ONBOARDING_PROFILE,
      DEV_ONBOARDING_SCHOOL.emailDomain,
    );
    expect(emptyProgress.completedCount).toBe(0);
    expect(emptyProgress.isComplete).toBe(false);
    expect(emptyProgress.missingKeys).toEqual([
      "firstName",
      "familyName",
      "email",
    ]);

    const completeProgress = evaluateOnboardingProgress(
      {
        ...DEV_ONBOARDING_PROFILE,
        firstName: "Camille",
        familyName: "MARTIN",
        email: "camille.martin@aptitek.io",
      },
      DEV_ONBOARDING_SCHOOL.emailDomain,
    );
    expect(completeProgress.completedCount).toBe(3);
    expect(completeProgress.isComplete).toBe(true);
    expect(completeProgress.missingKeys).toEqual([]);
  });
});
