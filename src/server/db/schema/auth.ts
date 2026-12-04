import {
  index,
  integer,
  sqliteTable,
  text,
  uniqueIndex,
} from "drizzle-orm/sqlite-core";
import { createUuidV7 } from "../../../core/id/uuidv7";
import { users } from "./users";

export const authSessions = sqliteTable(
  "auth_sessions",
  {
    id: text("id")
      .primaryKey()
      .$defaultFn(() => createUuidV7()),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    sessionTokenHash: text("session_token_hash").notNull(),
    userAgent: text("user_agent"),
    ipHash: text("ip_hash"),
    deviceLabel: text("device_label").notNull(),
    issuedAt: integer("issued_at").notNull(),
    expiresAt: integer("expires_at").notNull(),
    lastExtendedAt: integer("last_extended_at").notNull(),
    revokedAt: integer("revoked_at"),
  },
  (table) => [
    uniqueIndex("idx_auth_sessions_token_hash").on(table.sessionTokenHash),
    index("idx_auth_sessions_user_id").on(table.userId),
    index("idx_auth_sessions_user_expires").on(table.userId, table.expiresAt),
    index("idx_auth_sessions_expires_at").on(table.expiresAt),
  ],
);

export const loginRateLimits = sqliteTable(
  "login_rate_limits",
  {
    scopeKey: text("scope_key").primaryKey(),
    attempts: integer("attempts").notNull().default(0),
    windowStartedAt: integer("window_started_at").notNull(),
    lockedUntil: integer("locked_until"),
    updatedAt: integer("updated_at").notNull(),
  },
  (table) => [index("idx_login_rate_limits_locked_until").on(table.lockedUntil)],
);

export type AuthSessionRecord = typeof authSessions.$inferSelect;
