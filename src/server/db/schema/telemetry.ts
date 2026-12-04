import {
  index,
  integer,
  sqliteTable,
  text,
  uniqueIndex,
} from "drizzle-orm/sqlite-core";
import { createUuidV7 } from "../../../core/id/uuidv7";
import { users } from "./users";

export const errorGroups = sqliteTable(
  "error_groups",
  {
    id: text("id")
      .primaryKey()
      .$defaultFn(() => createUuidV7()),
    fingerprint: text("fingerprint").notNull(),
    code: text("code").notNull(),
    severity: text("severity", {
      enum: ["info", "warning", "error", "fatal"],
    }).notNull(),
    route: text("route").notNull(),
    normalizedMessage: text("normalized_message").notNull(),
    occurrences: integer("occurrences").notNull().default(1),
    firstSeenAt: integer("first_seen_at").notNull(),
    lastSeenAt: integer("last_seen_at").notNull(),
    lastTraceId: text("last_trace_id").notNull(),
    sampleR2Key: text("sample_r2_key"),
    lastUserId: text("last_user_id").references(() => users.id, {
      onDelete: "set null",
    }),
    status: text("status", {
      enum: ["open", "investigating", "resolved", "ignored"],
    })
      .notNull()
      .default("open"),
  },
  (table) => [
    uniqueIndex("idx_error_groups_fingerprint").on(table.fingerprint),
    index("idx_error_groups_severity_last_seen").on(
      table.severity,
      table.lastSeenAt,
    ),
    index("idx_error_groups_last_user_id").on(table.lastUserId),
  ],
);
