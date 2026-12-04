import { getTableConfig } from "drizzle-orm/sqlite-core";
import { describe, expect, test } from "vitest";
import { userSettings } from "./settings";

describe("userSettings schema", () => {
  test("indexes user_id foreign key and updated_at timestamp", () => {
    const cfg = getTableConfig(userSettings);
    expect(cfg.name).toBe("user_settings");
    expect(cfg.indexes.map((i) => i.config.name)).toEqual([
      "idx_user_settings_user_id",
      "idx_user_settings_updated_at",
    ]);
  });
});
