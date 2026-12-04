import { describe, expect, test } from "vitest";
import { AuthenticatedUserSchema, UpdateProfileInputSchema } from "./user";

describe("user contracts (Zod v4)", () => {
  test("validates authenticated user payload and trims profile updates", () => {
    const userRes = AuthenticatedUserSchema.safeParse({
      id: "018bcfe5-6800-7abc-8def-112233445566",
      email: "ada@aptispace.io",
      firstName: "Ada",
      lastName: "Lovelace",
      displayName: "Ada Lovelace",
      avatarUrl: null,
      globalRole: "instructor",
      affiliations: [
        {
          id: "aff_1",
          institutionId: "inst_1",
          institutionName: "AptiTek Academy",
          cohortId: null,
          cohortName: null,
          role: "instructor",
        },
      ],
    });
    expect(userRes.success).toBe(true);

    const profileRes = UpdateProfileInputSchema.safeParse({
      firstName: "  Ada ",
      lastName: " Lovelace  ",
      displayName: " Prof. Ada Lovelace ",
    });
    expect(profileRes.success).toBe(true);
    if (profileRes.success) {
      expect(profileRes.data).toEqual({
        firstName: "Ada",
        lastName: "Lovelace",
        displayName: "Prof. Ada Lovelace",
      });
    }

    expect(
      UpdateProfileInputSchema.safeParse({
        firstName: "   ",
        lastName: "Lovelace",
        displayName: "Ada",
      }).success,
    ).toBe(false);
  });
});
