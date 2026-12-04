import { getTableConfig } from "drizzle-orm/sqlite-core";
import { describe, expect, test } from "vitest";
import { errorGroups } from "./telemetry";

describe("errorGroups schema", () => {
  test("declares unique fingerprint index and FK index on last_user_id", () => {
    const cfg = getTableConfig(errorGroups);
    expect(cfg.name).toBe("error_groups");
    expect(cfg.indexes.map((i) => i.config.name)).toEqual([
      "idx_error_groups_fingerprint",
      "idx_error_groups_severity_last_seen",
      "idx_error_groups_last_user_id",
    ]);
  });
});
