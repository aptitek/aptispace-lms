import { getTableConfig } from "drizzle-orm/sqlite-core";
import { describe, expect, test } from "vitest";
import { affiliations, cohorts, institutions, users } from "./users";

describe("users, institutions, cohorts & affiliations schema", () => {
  test("declares explicit indexes for email, slug, and all foreign keys", () => {
    const userCfg = getTableConfig(users);
    expect(userCfg.name).toBe("users");
    expect(userCfg.indexes.map((i) => i.config.name)).toEqual([
      "idx_users_email",
      "idx_users_role_status",
    ]);

    const instCfg = getTableConfig(institutions);
    expect(instCfg.indexes.map((i) => i.config.name)).toContain(
      "idx_institutions_slug",
    );
    expect(instCfg.columns.map((c) => c.name)).toContain("username_pattern");

    const cohortCfg = getTableConfig(cohorts);
    expect(cohortCfg.indexes.map((i) => i.config.name)).toEqual([
      "idx_cohorts_institution_id",
      "idx_cohorts_institution_year",
    ]);
    const cohortCols = cohortCfg.columns.map((c) => c.name);
    expect(cohortCols).toContain("level_year");
    expect(cohortCols).toContain("tags_json");
    expect(cohortCols).toContain("academic_year_start");
    expect(cohortCols).toContain("academic_year_end");

    const affCfg = getTableConfig(affiliations);
    expect(affCfg.indexes.map((i) => i.config.name)).toEqual([
      "idx_affiliations_user_id",
      "idx_affiliations_institution_id",
      "idx_affiliations_cohort_id",
      "idx_affiliations_user_institution",
    ]);
  });
});
