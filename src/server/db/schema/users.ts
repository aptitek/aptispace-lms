import {
  index,
  integer,
  sqliteTable,
  text,
  uniqueIndex,
} from "drizzle-orm/sqlite-core";
import { createUuidV7 } from "../../../core/id/uuidv7";

export const users = sqliteTable(
  "users",
  {
    id: text("id")
      .primaryKey()
      .$defaultFn(() => createUuidV7()),
    email: text("email").notNull(),
    passwordHash: text("password_hash"),
    firstName: text("first_name").notNull(),
    lastName: text("last_name").notNull(),
    displayName: text("display_name"),
    avatarKey: text("avatar_key"),
    globalRole: text("global_role", {
      enum: ["admin", "instructor", "student"],
    })
      .notNull()
      .default("student"),
    accountStatus: text("account_status", {
      enum: ["active", "locked", "disabled"],
    })
      .notNull()
      .default("active"),
    lastSeenAt: integer("last_seen_at"),
    createdAt: integer("created_at")
      .notNull()
      .$defaultFn(() => Date.now()),
    updatedAt: integer("updated_at")
      .notNull()
      .$defaultFn(() => Date.now()),
  },
  (table) => [
    uniqueIndex("idx_users_email").on(table.email),
    index("idx_users_role_status").on(table.globalRole, table.accountStatus),
  ],
);

export const institutions = sqliteTable(
  "institutions",
  {
    id: text("id")
      .primaryKey()
      .$defaultFn(() => createUuidV7()),
    name: text("name").notNull(),
    slug: text("slug").notNull(),
    type: text("type", { enum: ["academic", "company", "individual"] })
      .notNull()
      .default("academic"),
    logoKey: text("logo_key"),
    emailDomain: text("email_domain"),
    usernamePattern: text("username_pattern"),
    createdAt: integer("created_at")
      .notNull()
      .$defaultFn(() => Date.now()),
    updatedAt: integer("updated_at")
      .notNull()
      .$defaultFn(() => Date.now()),
  },
  (table) => [uniqueIndex("idx_institutions_slug").on(table.slug)],
);

export const cohorts = sqliteTable(
  "cohorts",
  {
    id: text("id")
      .primaryKey()
      .$defaultFn(() => createUuidV7()),
    institutionId: text("institution_id")
      .notNull()
      .references(() => institutions.id, { onDelete: "cascade" }),
    name: text("name").notNull(),
    diploma: text("diploma"),
    levelYear: integer("level_year"),
    tagsJson: text("tags_json").notNull().default("[]"),
    academicYear: integer("academic_year"),
    academicYearStart: integer("academic_year_start"),
    academicYearEnd: integer("academic_year_end"),
    startAt: integer("start_at"),
    endAt: integer("end_at"),
    createdAt: integer("created_at")
      .notNull()
      .$defaultFn(() => Date.now()),
    updatedAt: integer("updated_at")
      .notNull()
      .$defaultFn(() => Date.now()),
  },
  (table) => [
    index("idx_cohorts_institution_id").on(table.institutionId),
    index("idx_cohorts_institution_year").on(
      table.institutionId,
      table.academicYearStart,
    ),
  ],
);

export const affiliations = sqliteTable(
  "affiliations",
  {
    id: text("id")
      .primaryKey()
      .$defaultFn(() => createUuidV7()),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    institutionId: text("institution_id")
      .notNull()
      .references(() => institutions.id, { onDelete: "cascade" }),
    cohortId: text("cohort_id").references(() => cohorts.id, {
      onDelete: "set null",
    }),
    institutionalEmail: text("institutional_email").notNull(),
    role: text("role", { enum: ["admin", "instructor", "student"] })
      .notNull()
      .default("student"),
    state: text("state", { enum: ["active", "archived"] })
      .notNull()
      .default("active"),
    createdAt: integer("created_at")
      .notNull()
      .$defaultFn(() => Date.now()),
    updatedAt: integer("updated_at")
      .notNull()
      .$defaultFn(() => Date.now()),
  },
  (table) => [
    index("idx_affiliations_user_id").on(table.userId),
    index("idx_affiliations_institution_id").on(table.institutionId),
    index("idx_affiliations_cohort_id").on(table.cohortId),
    uniqueIndex("idx_affiliations_user_institution").on(
      table.userId,
      table.institutionId,
    ),
  ],
);

export type UserRecord = typeof users.$inferSelect;
