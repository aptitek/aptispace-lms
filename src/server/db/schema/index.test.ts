import { getTableName } from "drizzle-orm";
import { describe, expect, test } from "vitest";
import {
  affiliations,
  appItems,
  authSessions,
  cohorts,
  errorGroups,
  institutions,
  loginRateLimits,
  userSettings,
  users,
} from "./index";

describe("db schema index", () => {
  test("re-exports all modular LMS D1 tables with expected SQL table names", () => {
    expect(getTableName(appItems)).toBe("app_items");
    expect(getTableName(users)).toBe("users");
    expect(getTableName(institutions)).toBe("institutions");
    expect(getTableName(cohorts)).toBe("cohorts");
    expect(getTableName(affiliations)).toBe("affiliations");
    expect(getTableName(authSessions)).toBe("auth_sessions");
    expect(getTableName(loginRateLimits)).toBe("login_rate_limits");
    expect(getTableName(userSettings)).toBe("user_settings");
    expect(getTableName(errorGroups)).toBe("error_groups");
  });
});
