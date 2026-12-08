import { describe, expect, test } from "vitest";
import {
  normalizeRole,
  resolveCohortDiplomaTone,
  resolveRoleVisualToken,
} from "./role-tokens";

describe("Role & Cohort visual tokens", () => {
  test("maps student, instructor, and admin to distinct M3E avatar and chip shapes with Solarized tones", () => {
    expect(resolveRoleVisualToken("student")).toMatchObject({
      role: "student",
      shape: "pill",
      chipShape: "asymmetric",
      avatarTone: "primary",
      chipTone: "primary",
    });
    expect(resolveRoleVisualToken("instructor")).toMatchObject({
      role: "instructor",
      shape: "ghost-ish",
      chipShape: "arch",
      avatarTone: "secondary",
      chipTone: "secondary",
    });
    expect(resolveRoleVisualToken("admin")).toMatchObject({
      role: "admin",
      shape: "9-sided-cookie",
      chipShape: "bun",
      avatarTone: "tertiary",
      chipTone: "tertiary",
    });
  });

  test("normalizes teacher and administrator aliases and falls back to student", () => {
    expect(normalizeRole("teacher")).toBe("instructor");
    expect(normalizeRole("Administrator")).toBe("admin");
    expect(normalizeRole(undefined)).toBe("student");
    expect(resolveRoleVisualToken("teacher").shape).toBe("ghost-ish");
    expect(resolveRoleVisualToken("teacher").chipShape).toBe("arch");
  });

  test("maps cohort diploma levels to distinct tones", () => {
    expect(resolveCohortDiplomaTone("B")).toBe("secondary");
    expect(resolveCohortDiplomaTone("M")).toBe("tertiary");
    expect(resolveCohortDiplomaTone("D")).toBe("error");
    expect(resolveCohortDiplomaTone("L")).toBe("info");
  });
});
