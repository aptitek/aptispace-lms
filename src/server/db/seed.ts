import { eq, or, and } from 'drizzle-orm'
import {
  type Database,
  users,
  students,
  schools,
  cohorts,
  enrollments,
  catalogs,
  modules
} from './index'
import {
  MOCK_ADMIN_PERSONA,
  MOCK_STUDENT_PERSONA,
  MOCK_SCHOOLS,
  MOCK_CATALOGS,
  MOCK_MODULES
} from '../../shared/mockData'
import type { Env } from '../types'

/**
 * Validates if the current runtime environment is authorized for mock database seeding.
 * Dev seeding is strictly restricted from production runs.
 */
export function isDevEnvironment(env?: Env): boolean {
  if (!env) return true
  const environment = env.ENVIRONMENT || 'development'
  return environment.toLowerCase() !== 'production'
}

export interface SeedResult {
  seeded: boolean
  message: string
  counts: {
    schools: number
    cohorts: number
    users: number
    students: number
    enrollments: number
    catalogs: number
    modules: number
  }
}

/**
 * Idempotently seeds the development database with explicit mock data.
 * Will safely bypass existing rows to maintain data integrity and prevent unique constraint errors.
 */
export async function seedDevDatabase(db: Database, env?: Env): Promise<SeedResult> {
  if (!isDevEnvironment(env)) {
    throw new Error('Database seeding is strictly forbidden in production environment')
  }

  const counts = {
    schools: 0,
    cohorts: 0,
    users: 0,
    students: 0,
    enrollments: 0,
    catalogs: 0,
    modules: 0
  }

  const now = new Date()

  // 1. Seed Schools & Cohorts
  for (const schoolData of MOCK_SCHOOLS) {
    const existingSchool = await db
      .select({ id: schools.id })
      .from(schools)
      .where(or(eq(schools.id, schoolData.id), eq(schools.slug, schoolData.slug)))
      .get()

    if (!existingSchool) {
      await db.insert(schools).values({
        id: schoolData.id,
        name: schoolData.name,
        slug: schoolData.slug,
        logoUrl: schoolData.logoUrl,
        createdAt: now,
        updatedAt: now
      })
      counts.schools++
    }

    for (const cohortData of schoolData.cohorts) {
      const existingCohort = await db
        .select({ id: cohorts.id })
        .from(cohorts)
        .where(eq(cohorts.id, cohortData.id))
        .get()

      if (!existingCohort) {
        await db.insert(cohorts).values({
          id: cohortData.id,
          schoolId: schoolData.id,
          name: cohortData.name,
          academicYear: cohortData.academicYear,
          createdAt: now,
          updatedAt: now
        })
        counts.cohorts++
      }
    }
  }

  // 2. Seed Admin User
  const existingAdmin = await db
    .select({ id: users.id })
    .from(users)
    .where(
      or(
        eq(users.id, MOCK_ADMIN_PERSONA.id),
        eq(users.githubId, MOCK_ADMIN_PERSONA.githubUsername),
        eq(users.email, MOCK_ADMIN_PERSONA.email)
      )
    )
    .get()

  if (!existingAdmin) {
    await db.insert(users).values({
      id: MOCK_ADMIN_PERSONA.id,
      email: MOCK_ADMIN_PERSONA.email,
      name: MOCK_ADMIN_PERSONA.name,
      role: 'admin',
      githubId: MOCK_ADMIN_PERSONA.githubUsername,
      createdAt: now,
      updatedAt: now
    })
    counts.users++
  }

  // 3. Seed Student User & Profile
  const existingStudentUser = await db
    .select({ id: users.id })
    .from(users)
    .where(
      or(
        eq(users.id, MOCK_STUDENT_PERSONA.id),
        eq(users.githubId, MOCK_STUDENT_PERSONA.githubUsername),
        eq(users.email, MOCK_STUDENT_PERSONA.email)
      )
    )
    .get()

  const studentUserId = existingStudentUser?.id || MOCK_STUDENT_PERSONA.id

  if (!existingStudentUser) {
    await db.insert(users).values({
      id: MOCK_STUDENT_PERSONA.id,
      email: MOCK_STUDENT_PERSONA.email,
      name: MOCK_STUDENT_PERSONA.name,
      role: 'student',
      githubId: MOCK_STUDENT_PERSONA.githubUsername,
      createdAt: now,
      updatedAt: now
    })
    counts.users++
  }

  // Check student table record
  const studentEntityId = 'stu-elena-rostova'
  const existingStudent = await db
    .select({ id: students.id })
    .from(students)
    .where(or(eq(students.id, studentEntityId), eq(students.userId, studentUserId)))
    .get()

  if (!existingStudent) {
    await db.insert(students).values({
      id: studentEntityId,
      userId: studentUserId,
      firstName: MOCK_STUDENT_PERSONA.studentProfile?.firstName || 'Elena',
      lastName: MOCK_STUDENT_PERSONA.studentProfile?.lastName || 'ROSTOVA',
      photoUrl: MOCK_STUDENT_PERSONA.studentProfile?.photoUrl || null,
      createdAt: now,
      updatedAt: now
    })
    counts.students++
  }

  // 4. Seed Student Enrollment in AptiSpace Masters Cohort
  if (MOCK_STUDENT_PERSONA.cohortId) {
    const studentRecordId = existingStudent?.id || studentEntityId
    const existingEnrollment = await db
      .select({ studentId: enrollments.studentId })
      .from(enrollments)
      .where(
        and(
          eq(enrollments.studentId, studentRecordId),
          eq(enrollments.cohortId, MOCK_STUDENT_PERSONA.cohortId)
        )
      )
      .get()

    if (!existingEnrollment) {
      await db.insert(enrollments).values({
        studentId: studentRecordId,
        cohortId: MOCK_STUDENT_PERSONA.cohortId,
        enrolledAt: now
      })
      counts.enrollments++
    }
  }

  // 5. Seed Catalogs & Modules
  for (const cat of MOCK_CATALOGS) {
    const existingCat = await db
      .select({ id: catalogs.id })
      .from(catalogs)
      .where(eq(catalogs.id, cat.id))
      .get()

    if (!existingCat) {
      await db.insert(catalogs).values({
        id: cat.id,
        name: cat.name,
        description: cat.description,
        createdAt: now,
        updatedAt: now
      })
      counts.catalogs++
    }
  }

  for (const mod of MOCK_MODULES) {
    const existingMod = await db
      .select({ id: modules.id })
      .from(modules)
      .where(or(eq(modules.id, mod.id), eq(modules.code, mod.code)))
      .get()

    if (!existingMod) {
      await db.insert(modules).values({
        id: mod.id,
        catalogId: mod.catalogId,
        title: mod.title,
        code: mod.code,
        createdAt: now,
        updatedAt: now
      })
      counts.modules++
    }
  }

  return {
    seeded: true,
    message: 'Development database seeded successfully',
    counts
  }
}
