import { index, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { users } from "./users";

export const userSettings = sqliteTable(
  "user_settings",
  {
    userId: text("user_id")
      .primaryKey()
      .references(() => users.id, { onDelete: "cascade" }),
    locale: text("locale", { enum: ["fr", "en"] }).notNull().default("fr"),
    themeName: text("theme_name", { enum: ["solarized", "debug"] })
      .notNull()
      .default("solarized"),
    themeMode: text("theme_mode", { enum: ["light", "dark", "system"] })
      .notNull()
      .default("system"),
    motionPreference: text("motion_preference", { enum: ["full", "reduced"] })
      .notNull()
      .default("full"),
    contrastPreference: text("contrast_preference", {
      enum: ["standard", "high"],
    })
      .notNull()
      .default("standard"),
    etag: text("etag").notNull(),
    updatedAt: integer("updated_at")
      .notNull()
      .$defaultFn(() => Date.now()),
  },
  (table) => [
    index("idx_user_settings_user_id").on(table.userId),
    index("idx_user_settings_updated_at").on(table.updatedAt),
  ],
);

export type UserSettingsRecord = typeof userSettings.$inferSelect;
