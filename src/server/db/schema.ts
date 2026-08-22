import { sqliteTable, text, integer, real, primaryKey } from 'drizzle-orm/sqlite-core'
import { relations } from 'drizzle-orm'

/* =========================================================================
 * 1. Administration & Authentification (Core)
 * ========================================================================= */

export const users = sqliteTable('users', {
  id: text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
  email: text('email').notNull().unique(),
  name: text('name'),
  role: text('role', { enum: ['admin', 'instructor', 'student'] }).notNull().default('student'),
  githubId: text('github_id').unique(),
  legacyPasswordHash: text('legacy_password_hash'),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date())
})

export const schools = sqliteTable('schools', {
  id: text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
  name: text('name').notNull(),
  slug: text('slug').notNull().unique(),
  logoUrl: text('logo_url'),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date())
})

export const cohorts = sqliteTable('cohorts', {
  id: text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
  schoolId: text('school_id')
    .notNull()
    .references(() => schools.id, { onDelete: 'cascade' }),
  name: text('name').notNull(),
  academicYear: text('academic_year').notNull(),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date())
})

export const students = sqliteTable('students', {
  id: text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
  userId: text('user_id')
    .notNull()
    .unique()
    .references(() => users.id, { onDelete: 'cascade' }),
  firstName: text('first_name').notNull(),
  lastName: text('last_name').notNull(),
  photoUrl: text('photo_url'),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date())
})

export const enrollments = sqliteTable('enrollments', {
  studentId: text('student_id')
    .notNull()
    .references(() => students.id, { onDelete: 'cascade' }),
  cohortId: text('cohort_id')
    .notNull()
    .references(() => cohorts.id, { onDelete: 'cascade' }),
  enrolledAt: integer('enrolled_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date())
}, (table) => [
  primaryKey({ columns: [table.studentId, table.cohortId] })
])

/* =========================================================================
 * 2. Ingénierie Pédagogique (Catalog & Content)
 * ========================================================================= */

export const catalogs = sqliteTable('catalogs', {
  id: text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
  name: text('name').notNull(),
  description: text('description'),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date())
})

export const modules = sqliteTable('modules', {
  id: text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
  catalogId: text('catalog_id')
    .notNull()
    .references(() => catalogs.id, { onDelete: 'cascade' }),
  title: text('title').notNull(),
  code: text('code').notNull().unique(),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date())
})

export const activities = sqliteTable('activities', {
  id: text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
  moduleId: text('module_id')
    .notNull()
    .references(() => modules.id, { onDelete: 'cascade' }),
  type: text('type', { enum: ['atom', 'lab', 'evaluation'] }).notNull(),
  title: text('title').notNull(),
  contentUrl: text('content_url'),
  isLegacy: integer('is_legacy', { mode: 'boolean' }).notNull().default(false),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date())
})

export const tags = sqliteTable('tags', {
  id: text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
  name: text('name').notNull().unique(),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date())
})

export const activityTags = sqliteTable('activity_tags', {
  activityId: text('activity_id')
    .notNull()
    .references(() => activities.id, { onDelete: 'cascade' }),
  tagId: text('tag_id')
    .notNull()
    .references(() => tags.id, { onDelete: 'cascade' })
}, (table) => [
  primaryKey({ columns: [table.activityId, table.tagId] })
])

/* =========================================================================
 * 3. Planification & Réalisation (Planning)
 * ========================================================================= */

export const sessions = sqliteTable('sessions', {
  id: text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
  moduleId: text('module_id')
    .notNull()
    .references(() => modules.id, { onDelete: 'cascade' }),
  cohortId: text('cohort_id')
    .notNull()
    .references(() => cohorts.id, { onDelete: 'cascade' }),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date())
})

export const seances = sqliteTable('seances', {
  id: text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
  sessionId: text('session_id')
    .notNull()
    .references(() => sessions.id, { onDelete: 'cascade' }),
  startTime: integer('start_time', { mode: 'timestamp' }).notNull(),
  endTime: integer('end_time', { mode: 'timestamp' }).notNull(),
  location: text('location'),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date())
})

export const seanceActivities = sqliteTable('seance_activities', {
  seanceId: text('seance_id')
    .notNull()
    .references(() => seances.id, { onDelete: 'cascade' }),
  activityId: text('activity_id')
    .notNull()
    .references(() => activities.id, { onDelete: 'cascade' }),
  orderIndex: integer('order_index').default(0)
}, (table) => [
  primaryKey({ columns: [table.seanceId, table.activityId] })
])

export const groups = sqliteTable('groups', {
  id: text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
  sessionId: text('session_id')
    .notNull()
    .references(() => sessions.id, { onDelete: 'cascade' }),
  name: text('name').notNull(),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date())
})

export const groupMembers = sqliteTable('group_members', {
  groupId: text('group_id')
    .notNull()
    .references(() => groups.id, { onDelete: 'cascade' }),
  studentId: text('student_id')
    .notNull()
    .references(() => students.id, { onDelete: 'cascade' }),
  joinedAt: integer('joined_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date())
}, (table) => [
  primaryKey({ columns: [table.groupId, table.studentId] })
])

/* =========================================================================
 * 4. Rendus & Évaluations (Assessments)
 * ========================================================================= */

export const submissions = sqliteTable('submissions', {
  id: text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
  activityId: text('activity_id')
    .notNull()
    .references(() => activities.id, { onDelete: 'cascade' }),
  studentId: text('student_id')
    .references(() => students.id, { onDelete: 'set null' }),
  groupId: text('group_id')
    .references(() => groups.id, { onDelete: 'set null' }),
  submissionUrl: text('submission_url').notNull(),
  submissionType: text('submission_type', { enum: ['individual', 'group'] }).notNull().default('individual'),
  submittedAt: integer('submitted_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date())
})

export const criteria = sqliteTable('criteria', {
  id: text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
  activityId: text('activity_id')
    .notNull()
    .references(() => activities.id, { onDelete: 'cascade' }),
  name: text('name').notNull(),
  maxPoints: real('max_points').notNull().default(20),
  coefficient: real('coefficient').notNull().default(1),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date())
})

export const grades = sqliteTable('grades', {
  id: text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
  criteriaId: text('criteria_id')
    .notNull()
    .references(() => criteria.id, { onDelete: 'cascade' }),
  submissionId: text('submission_id')
    .notNull()
    .references(() => submissions.id, { onDelete: 'cascade' }),
  score: real('score').notNull(),
  feedback: text('feedback'),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date())
})

/* =========================================================================
 * 5. Traçabilité (System)
 * ========================================================================= */

export const auditLogs = sqliteTable('audit_logs', {
  id: text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
  tableName: text('table_name').notNull(),
  recordId: text('record_id').notNull(),
  action: text('action', { enum: ['INSERT', 'UPDATE', 'DELETE'] }).notNull(),
  userId: text('user_id').references(() => users.id, { onDelete: 'set null' }),
  oldValues: text('old_values'), // JSON serialized
  newValues: text('new_values'), // JSON serialized
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date())
})

/* =========================================================================
 * Relations Definitions
 * ========================================================================= */

export const usersRelations = relations(users, ({ one, many }) => ({
  student: one(students, { fields: [users.id], references: [students.userId] }),
  auditLogs: many(auditLogs)
}))

export const schoolsRelations = relations(schools, ({ many }) => ({
  cohorts: many(cohorts)
}))

export const cohortsRelations = relations(cohorts, ({ one, many }) => ({
  school: one(schools, { fields: [cohorts.schoolId], references: [schools.id] }),
  enrollments: many(enrollments),
  sessions: many(sessions)
}))

export const studentsRelations = relations(students, ({ one, many }) => ({
  user: one(users, { fields: [students.userId], references: [users.id] }),
  enrollments: many(enrollments),
  groupMemberships: many(groupMembers),
  submissions: many(submissions)
}))

export const enrollmentsRelations = relations(enrollments, ({ one }) => ({
  student: one(students, { fields: [enrollments.studentId], references: [students.id] }),
  cohort: one(cohorts, { fields: [enrollments.cohortId], references: [cohorts.id] })
}))

export const catalogsRelations = relations(catalogs, ({ many }) => ({
  modules: many(modules)
}))

export const modulesRelations = relations(modules, ({ one, many }) => ({
  catalog: one(catalogs, { fields: [modules.catalogId], references: [catalogs.id] }),
  activities: many(activities),
  sessions: many(sessions)
}))

export const activitiesRelations = relations(activities, ({ one, many }) => ({
  module: one(modules, { fields: [activities.moduleId], references: [modules.id] }),
  activityTags: many(activityTags),
  seanceActivities: many(seanceActivities),
  criteria: many(criteria),
  submissions: many(submissions)
}))

export const tagsRelations = relations(tags, ({ many }) => ({
  activityTags: many(activityTags)
}))

export const activityTagsRelations = relations(activityTags, ({ one }) => ({
  activity: one(activities, { fields: [activityTags.activityId], references: [activities.id] }),
  tag: one(tags, { fields: [activityTags.tagId], references: [tags.id] })
}))

export const sessionsRelations = relations(sessions, ({ one, many }) => ({
  module: one(modules, { fields: [sessions.moduleId], references: [modules.id] }),
  cohort: one(cohorts, { fields: [sessions.cohortId], references: [cohorts.id] }),
  seances: many(seances),
  groups: many(groups)
}))

export const seancesRelations = relations(seances, ({ one, many }) => ({
  session: one(sessions, { fields: [seances.sessionId], references: [sessions.id] }),
  seanceActivities: many(seanceActivities)
}))

export const seanceActivitiesRelations = relations(seanceActivities, ({ one }) => ({
  seance: one(seances, { fields: [seanceActivities.seanceId], references: [seances.id] }),
  activity: one(activities, { fields: [seanceActivities.activityId], references: [activities.id] })
}))

export const groupsRelations = relations(groups, ({ one, many }) => ({
  session: one(sessions, { fields: [groups.sessionId], references: [sessions.id] }),
  members: many(groupMembers),
  submissions: many(submissions)
}))

export const groupMembersRelations = relations(groupMembers, ({ one }) => ({
  group: one(groups, { fields: [groupMembers.groupId], references: [groups.id] }),
  student: one(students, { fields: [groupMembers.studentId], references: [students.id] })
}))

export const submissionsRelations = relations(submissions, ({ one, many }) => ({
  activity: one(activities, { fields: [submissions.activityId], references: [activities.id] }),
  student: one(students, { fields: [submissions.studentId], references: [students.id] }),
  group: one(groups, { fields: [submissions.groupId], references: [groups.id] }),
  grades: many(grades)
}))

export const criteriaRelations = relations(criteria, ({ one, many }) => ({
  activity: one(activities, { fields: [criteria.activityId], references: [activities.id] }),
  grades: many(grades)
}))

export const gradesRelations = relations(grades, ({ one }) => ({
  criterion: one(criteria, { fields: [grades.criteriaId], references: [criteria.id] }),
  submission: one(submissions, { fields: [grades.submissionId], references: [submissions.id] })
}))

export const auditLogsRelations = relations(auditLogs, ({ one }) => ({
  user: one(users, { fields: [auditLogs.userId], references: [users.id] })
}))
