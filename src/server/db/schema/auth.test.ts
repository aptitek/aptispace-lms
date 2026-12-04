import { getTableConfig } from "drizzle-orm/sqlite-core";
import { describe, expect, test } from "vitest";
import { authSessions, loginRateLimits } from "./auth";

describe("authSessions & loginRateLimits schema", () => {
  test("declares token hash unique index, user+expires composite index, and rate-limit index", () => {
    const sessCfg = getTableConfig(authSessions);
    expect(sessCfg.name).toBe("auth_sessions");
    expect(sessCfg.indexes.map((i) => i.config.name)).toEqual([
      "idx_auth_sessions_token_hash",
      "idx_auth_sessions_user_id",
      "idx_auth_sessions_user_expires",
      "idx_auth_sessions_expires_at",
    ]);

    const rateCfg = getTableConfig(loginRateLimits);
    expect(rateCfg.indexes.map((i) => i.config.name)).toContain(
      "idx_login_rate_limits_locked_until",
    );
  });
});
