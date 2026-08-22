export interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  error?: string
  timestamp: string
}

/* =========================================================================
 * 1. Administration & Authentification (Core)
 * ========================================================================= */

export type UserRole = 'admin' | 'instructor' | 'student'

export interface User {
  id: string
  email: string
  name?: string | null
  role: UserRole
  githubId?: string | null
  createdAt: string
  updatedAt: string
}

export interface School {
  id: string
  name: string
  slug: string
  logoUrl?: string | null
  createdAt: string
  updatedAt: string
}

export interface Cohort {
  id: string
  schoolId: string
  name: string
  academicYear: string
  createdAt: string
  updatedAt: string
}

export interface Student {
  id: string
  userId: string
  firstName: string
  lastName: string
  photoUrl?: string | null
  createdAt: string
  updatedAt: string
}

export interface Enrollment {
  studentId: string
  cohortId: string
  enrolledAt: string
}

/* =========================================================================
 * 2. Ingénierie Pédagogique (Catalog & Content)
 * ========================================================================= */

export interface Catalog {
  id: string
  name: string
  description?: string | null
  createdAt: string
  updatedAt: string
}

export interface Module {
  id: string
  catalogId: string
  title: string
  code: string
  createdAt: string
  updatedAt: string
}

export type ActivityType = 'atom' | 'lab' | 'evaluation'

export interface Activity {
  id: string
  moduleId: string
  type: ActivityType
  title: string
  contentUrl?: string | null
  isLegacy: boolean
  createdAt: string
  updatedAt: string
}

export interface Tag {
  id: string
  name: string
  createdAt: string
}

export interface ActivityTag {
  activityId: string
  tagId: string
}

/* =========================================================================
 * 3. Planification & Réalisation (Planning)
 * ========================================================================= */

export interface Session {
  id: string
  moduleId: string
  cohortId: string
  createdAt: string
  updatedAt: string
}

export interface Seance {
  id: string
  sessionId: string
  startTime: string
  endTime: string
  location?: string | null
  createdAt: string
  updatedAt: string
}

export interface SeanceActivity {
  seanceId: string
  activityId: string
  orderIndex: number
}

export interface Group {
  id: string
  sessionId: string
  name: string
  createdAt: string
  updatedAt: string
}

export interface GroupMember {
  groupId: string
  studentId: string
  joinedAt: string
}

/* =========================================================================
 * 4. Rendus & Évaluations (Assessments)
 * ========================================================================= */

export type SubmissionType = 'individual' | 'group'

export interface Submission {
  id: string
  activityId: string
  studentId?: string | null
  groupId?: string | null
  submissionUrl: string
  submissionType: SubmissionType
  submittedAt: string
  updatedAt: string
}

export interface Criterion {
  id: string
  activityId: string
  name: string
  maxPoints: number
  coefficient: number
  createdAt: string
}

export interface Grade {
  id: string
  criteriaId: string
  submissionId: string
  score: number
  feedback?: string | null
  createdAt: string
  updatedAt: string
}

/* =========================================================================
 * 5. Traçabilité (System)
 * ========================================================================= */

export type AuditAction = 'INSERT' | 'UPDATE' | 'DELETE'

export interface AuditLog {
  id: string
  tableName: string
  recordId: string
  action: AuditAction
  userId?: string | null
  oldValues?: string | null
  newValues?: string | null
  createdAt: string
}
