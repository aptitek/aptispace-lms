import { describe, expect, test } from "vitest";
import {
  resolveCohortDiplomaTone,
  resolveRoleVisualToken,
} from "./role-tokens";

describe("Role & Cohort visual tokens", () => {
  test("maps student, instructor, and admin to distinct M3E shapes and Solarized tones", () => {
    expect(resolveRoleVisualToken("student")).toMatchObject({
      shape: "circle",
      avatarTone: "primary",
      chipTone: "primary",
    });
    expect(resolveRoleVisualToken("instructor")).toMatchObject({
      shape: "square",
      avatarTone: "secondary",
      chipTone: "secondary",
    });
    expect(resolveRoleVisualToken("admin")).toMatchObject({
      shape: "hexagon",
      avatarTone: "tertiary",
      chipTone: "tertiary",
    });
  });

  test("maps cohort diploma levels to distinct tones", () => {
    expect(resolveCohortDiplomaTone("B")).toBe("secondary");
    expect(resolveCohortDiplomaTone("M")).toBe("tertiary");
    expect(resolveCohortDiplomaTone("D")).toBe("error");
    expect(resolveCohortDiplomaTone("L")).toBe("info");
  });
});
