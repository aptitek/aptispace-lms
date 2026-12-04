import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const appItems = sqliteTable("app_items", {
  id: integer("id").primaryKey(),
  title: text("title").notNull(),
});

export {
  affiliations,
  cohorts,
  institutions,
  users,
  type UserRecord,
} from "./users";
export {
  authSessions,
  loginRateLimits,
  type AuthSessionRecord,
} from "./auth";
export { userSettings, type UserSettingsRecord } from "./settings";
export { errorGroups } from "./telemetry";
