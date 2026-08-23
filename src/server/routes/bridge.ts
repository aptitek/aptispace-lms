import { Hono } from 'hono'
import { eq, inArray } from 'drizzle-orm'
import { createDb, users, students, enrollments, schools, cohorts, auditLogs } from '../db'
import type { Env, AppVariables } from '../types'
import type {
  ApiResponse,
  BridgeBatchQueryRequest,
  BridgeBatchQueryResponse,
  BridgeBatchSyncRequest,
  BridgeBatchSyncResult,
  BridgeSchoolDto,
  BridgeUserProfileDto,
  BridgeDebugDumpRequest,
  BridgeDebugDumpResponse
} from '../../shared'

export const bridgeRouter = new Hono<{ Bindings: Env; Variables: AppVariables }>()

// Static reference data for schools & cohorts
export const MASTER_SCHOOLS: BridgeSchoolDto[] = [
  {
    id: 'sch-aptispace',
    name: 'AptiSpace Academy',
    shortName: 'AptiSpace',
    logoUrl: '/favicon.svg',
    emailDomain: 'aptispace.edu',
    emailFormat: 'firstname.lastname',
    cohorts: [
      { id: 'coh-2026-a', name: 'Cohort 2026-A' },
      { id: 'coh-2026-b', name: 'Cohort 2026-B' },
      { id: 'coh-masters', name: 'Edge Architect Track' },
      { id: 'coh-research', name: 'Quantum Core Lab' }
    ]
  },
  {
    id: 'sch-epitech',
    name: 'Epitech Digital',
    shortName: 'Epitech',
    logoUrl: 'https://cdn.worldvectorlogo.com/logos/epitech.svg',
    emailDomain: 'epitech.eu',
    emailFormat: 'firstname.lastname',
    cohorts: [
      { id: 'coh-promo-2026', name: 'Promo 2026' },
      { id: 'coh-promo-2027', name: 'Promo 2027' },
      { id: 'coh-msc', name: 'MSc Master' }
    ]
  },
  {
    id: 'sch-polytechnique',
    name: 'École Polytechnique',
    shortName: 'Polytechnique',
    emailDomain: 'polytechnique.edu',
    emailFormat: 'firstname.lastname',
    cohorts: [
      { id: 'coh-x2026', name: 'Promo X2026' },
      { id: 'coh-x2025', name: 'Promo X2025' },
      { id: 'coh-inf', name: 'Master Info' }
    ]
  }
]

import { MOCK_STUDENT_PERSONA } from '../../shared/mockData'

// In-memory persistent cache for mock / fast edge session fallback
const inMemoryProfiles = new Map<string, BridgeUserProfileDto>()

// Default fallback profile generator
const getDefaultProfile = (userId: string = 'usr-aptitek'): BridgeUserProfileDto => {
  if (userId === MOCK_STUDENT_PERSONA.id || userId.toLowerCase().includes('elena')) {
    return {
      id: userId,
      firstName: MOCK_STUDENT_PERSONA.studentProfile?.firstName || 'Elena',
      familyName: MOCK_STUDENT_PERSONA.studentProfile?.lastName || 'ROSTOVA',
      avatarUrl: MOCK_STUDENT_PERSONA.avatarUrl,
      selectedSchools: [MASTER_SCHOOLS[0]],
      selectedCohorts: { 'sch-aptispace': ['coh-masters'] },
      schoolEmails: { 'sch-aptispace': 'elena.rostova' },
      updatedAt: new Date().toISOString()
    }
  }

  return {
    id: userId,
    firstName: 'Alex',
    familyName: 'DUPONT',
    avatarUrl: 'https://avatars.githubusercontent.com/aptitek',
    selectedSchools: [MASTER_SCHOOLS[0]],
    selectedCohorts: { 'sch-aptispace': ['coh-2026-a'] },
    schoolEmails: { 'sch-aptispace': 'alex.dupont' },
    updatedAt: new Date().toISOString()
  }
}

// ETag generator helper
const generateETag = (data: unknown): string => {
  const str = JSON.stringify(data)
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i)
    hash = (hash << 5) - hash + char
    hash |= 0
  }
  return `W/"${Math.abs(hash).toString(16)}"`
}

/**
 * 1. GET /api/bridge/schools
 * Provides reference data with Edge caching and ETag headers
 */
bridgeRouter.get('/schools', (c) => {
  const etag = generateETag(MASTER_SCHOOLS)
  const ifNoneMatch = c.req.header('If-None-Match')

  c.header('Cache-Control', 'public, max-age=300, s-maxage=1800, stale-while-revalidate=86400')
  c.header('ETag', etag)

  if (ifNoneMatch && ifNoneMatch === etag) {
    return c.body(null, 304)
  }

  const response: ApiResponse<BridgeSchoolDto[]> = {
    success: true,
    data: MASTER_SCHOOLS,
    timestamp: new Date().toISOString()
  }
  return c.json(response)
})

/**
 * 2. GET /api/bridge/profile
 * Retrieves persisted student profile & enrollments with ETag edge validation
 */
bridgeRouter.get('/profile', async (c) => {
  const userId = c.req.query('userId') || 'usr-aptitek'
  let profile = inMemoryProfiles.get(userId)

  if (!profile && c.env?.DB) {
    try {
      const db = createDb(c.env.DB)
      const studentRecord = await db
        .select()
        .from(students)
        .where(eq(students.userId, userId))
        .get()

      if (studentRecord) {
        // Fetch enrollments
        const studentEnrollments = await db
          .select()
          .from(enrollments)
          .where(eq(enrollments.studentId, studentRecord.id))
          .all()

        const cohortIds = studentEnrollments.map((e) => e.cohortId)
        const selectedCohorts: Record<string, string[]> = {}
        const matchedSchools: BridgeSchoolDto[] = []

        MASTER_SCHOOLS.forEach((school) => {
          const matching = school.cohorts.filter((coh) => cohortIds.includes(coh.id))
          if (matching.length > 0) {
            selectedCohorts[school.id] = matching.map((m) => m.id)
            matchedSchools.push(school)
          }
        })

        profile = {
          id: userId,
          firstName: studentRecord.firstName,
          familyName: studentRecord.lastName,
          avatarUrl: studentRecord.photoUrl || `https://avatars.githubusercontent.com/aptitek`,
          selectedSchools: matchedSchools.length > 0 ? matchedSchools : [MASTER_SCHOOLS[0]],
          selectedCohorts: Object.keys(selectedCohorts).length > 0 ? selectedCohorts : { 'sch-aptispace': ['coh-2026-a'] },
          schoolEmails: {},
          updatedAt: studentRecord.updatedAt.toISOString()
        }
        inMemoryProfiles.set(userId, profile)
      }
    } catch (err) {
      console.warn('D1 profile retrieval warning:', err)
    }
  }

  if (!profile) {
    profile = getDefaultProfile(userId)
  }

  const etag = generateETag(profile)
  const ifNoneMatch = c.req.header('If-None-Match')

  c.header('Cache-Control', 'private, max-age=60, stale-while-revalidate=300')
  c.header('ETag', etag)

  if (ifNoneMatch && ifNoneMatch === etag) {
    return c.body(null, 304)
  }

  const response: ApiResponse<BridgeUserProfileDto> = {
    success: true,
    data: profile,
    timestamp: new Date().toISOString()
  }
  return c.json(response)
})

/**
 * 3. POST /api/bridge/batch-query
 * Resolves multiple data keys in 1 single Cloudflare Worker roundtrip
 */
bridgeRouter.post('/batch-query', async (c) => {
  try {
    const body = (await c.req.json()) as BridgeBatchQueryRequest
    const keys = body.keys || []
    const results: Record<string, unknown> = {}

    for (const key of keys) {
      switch (key) {
        case 'schools':
          results.schools = MASTER_SCHOOLS
          break
        case 'profile': {
          const userId = (body.params?.userId as string) || 'usr-aptitek'
          results.profile = inMemoryProfiles.get(userId) || getDefaultProfile(userId)
          break
        }
        case 'health':
          results.health = { status: 'healthy', runtime: 'cloudflare-workers' }
          break
        case 'system':
          results.system = { version: '0.1.0', edgeZone: 'auto' }
          break
        default:
          results[key] = null
          break
      }
    }

    const response: ApiResponse<BridgeBatchQueryResponse> = {
      success: true,
      data: { results },
      timestamp: new Date().toISOString()
    }
    return c.json(response)
  } catch (error) {
    const msg = error instanceof Error ? error.message : 'Invalid batch query request'
    const response: ApiResponse = {
      success: false,
      error: msg,
      timestamp: new Date().toISOString()
    }
    return c.json(response, 400)
  }
})

/**
 * 4. POST /api/bridge/sync
 * Flushes batched client mutations with D1 persistence in 1 single Worker invocation
 */
bridgeRouter.post('/sync', async (c) => {
  try {
    const body = (await c.req.json()) as BridgeBatchSyncRequest
    const mutations = body.mutations || []
    const processedIds: string[] = []
    const failedIds: { id: string; error: string }[] = []

    for (const mut of mutations) {
      try {
        switch (mut.type) {
          case 'UPDATE_PROFILE': {
            const p = mut.payload as Partial<BridgeUserProfileDto> & { userId?: string }
            const targetUserId = p.userId || p.id || 'usr-aptitek'

            const current = inMemoryProfiles.get(targetUserId) || getDefaultProfile(targetUserId)
            const updatedProfile: BridgeUserProfileDto = {
              ...current,
              firstName: p.firstName || current.firstName,
              familyName: p.familyName || current.familyName,
              avatarUrl: p.avatarUrl || current.avatarUrl,
              selectedSchools: p.selectedSchools || current.selectedSchools,
              selectedCohorts: p.selectedCohorts || current.selectedCohorts,
              schoolEmails: p.schoolEmails || current.schoolEmails,
              updatedAt: new Date().toISOString()
            }

            inMemoryProfiles.set(targetUserId, updatedProfile)

            // D1 SQLite Persistence
            if (c.env?.DB) {
              try {
                const db = createDb(c.env.DB)

                // 1. Update user
                await db
                  .update(users)
                  .set({
                    name: `${updatedProfile.firstName} ${updatedProfile.familyName}`,
                    updatedAt: new Date()
                  })
                  .where(eq(users.id, targetUserId))

                // 2. Find or create student
                let student = await db
                  .select()
                  .from(students)
                  .where(eq(students.userId, targetUserId))
                  .get()

                const studentId = student?.id || crypto.randomUUID()
                if (!student) {
                  await db.insert(students).values({
                    id: studentId,
                    userId: targetUserId,
                    firstName: updatedProfile.firstName,
                    lastName: updatedProfile.familyName,
                    photoUrl: updatedProfile.avatarUrl,
                    createdAt: new Date(),
                    updatedAt: new Date()
                  })
                } else {
                  await db
                    .update(students)
                    .set({
                      firstName: updatedProfile.firstName,
                      lastName: updatedProfile.familyName,
                      photoUrl: updatedProfile.avatarUrl,
                      updatedAt: new Date()
                    })
                    .where(eq(students.id, studentId))
                }

                // 3. Ensure schools & cohorts exist in D1
                for (const sch of updatedProfile.selectedSchools) {
                  await db
                    .insert(schools)
                    .values({
                      id: sch.id,
                      name: sch.name,
                      slug: sch.shortName.toLowerCase(),
                      logoUrl: sch.logoUrl || null,
                      createdAt: new Date(),
                      updatedAt: new Date()
                    })
                    .onConflictDoNothing()

                  for (const coh of sch.cohorts) {
                    await db
                      .insert(cohorts)
                      .values({
                        id: coh.id,
                        schoolId: sch.id,
                        name: coh.name,
                        academicYear: '2025-2026',
                        createdAt: new Date(),
                        updatedAt: new Date()
                      })
                      .onConflictDoNothing()
                  }
                }

                // 4. Update enrollments for selected cohorts
                const allSelectedCohortIds = Object.values(updatedProfile.selectedCohorts).flat()
                for (const cohId of allSelectedCohortIds) {
                  await db
                    .insert(enrollments)
                    .values({
                      studentId,
                      cohortId: cohId,
                      enrolledAt: new Date()
                    })
                    .onConflictDoNothing()
                }

                // 5. Record audit log
                await db.insert(auditLogs).values({
                  id: crypto.randomUUID(),
                  tableName: 'students',
                  recordId: studentId,
                  action: 'UPDATE',
                  userId: targetUserId,
                  newValues: JSON.stringify(updatedProfile),
                  createdAt: new Date()
                })
              } catch (dbErr) {
                console.warn('D1 sync persistence warning:', dbErr)
              }
            }

            processedIds.push(mut.id)
            break
          }
          case 'SAVE_AFFILIATIONS':
          case 'SAVE_NOTE':
          case 'SUBMIT_ACTIVITY':
          case 'SYNC_PREFERENCES':
            processedIds.push(mut.id)
            break
          default:
            processedIds.push(mut.id)
            break
        }
      } catch (err) {
        failedIds.push({
          id: mut.id,
          error: err instanceof Error ? err.message : 'Mutation processing error'
        })
      }
    }

    const result: BridgeBatchSyncResult = {
      processedIds,
      failedIds: failedIds.length > 0 ? failedIds : undefined,
      serverTimestamp: new Date().toISOString()
    }

    const response: ApiResponse<BridgeBatchSyncResult> = {
      success: true,
      data: result,
      timestamp: new Date().toISOString()
    }

    return c.json(response)
  } catch (error) {
    const msg = error instanceof Error ? error.message : 'Sync failed'
    const response: ApiResponse = {
      success: false,
      error: msg,
      timestamp: new Date().toISOString()
    }
    return c.json(response, 400)
  }
})

/* =========================================================================
 * 5. POST /api/bridge/debug-dump
 * Ephemeral bridge diagnostics dump endpoint for developer sharing
 * ========================================================================= */
const DEBUG_DUMPS_MEMORY = new Map<string, { report: unknown; userNote?: string; expiresAt: number }>()

bridgeRouter.post('/debug-dump', async (c) => {
  try {
    const body = (await c.req.json()) as BridgeDebugDumpRequest
    if (!body || !body.report) {
      return c.json({ success: false, error: 'Invalid dump payload', timestamp: new Date().toISOString() }, 400)
    }

    const dumpId = `dump_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`
    const expiresAtMs = Date.now() + 7 * 24 * 60 * 60 * 1000 // 7 days TTL
    const expiresAt = new Date(expiresAtMs).toISOString()

    DEBUG_DUMPS_MEMORY.set(dumpId, {
      report: body.report,
      userNote: body.userNote,
      expiresAt: expiresAtMs
    })

    // Housekeeping: remove expired dumps
    const now = Date.now()
    for (const [key, val] of DEBUG_DUMPS_MEMORY.entries()) {
      if (val.expiresAt < now) {
        DEBUG_DUMPS_MEMORY.delete(key)
      }
    }

    const origin = new URL(c.req.url).origin
    const viewUrl = `${origin}/api/bridge/debug-dump/${dumpId}`

    const response: ApiResponse<BridgeDebugDumpResponse> = {
      success: true,
      data: {
        dumpId,
        viewUrl,
        expiresAt
      },
      timestamp: new Date().toISOString()
    }

    return c.json(response, 201)
  } catch (err) {
    return c.json(
      {
        success: false,
        error: err instanceof Error ? err.message : 'Failed to create debug dump',
        timestamp: new Date().toISOString()
      },
      500
    )
  }
})

/* =========================================================================
 * 6. GET /api/bridge/debug-dump/:id
 * Retrieve debug dump report
 * ========================================================================= */
bridgeRouter.get('/debug-dump/:id', (c) => {
  const dumpId = c.req.param('id')
  const dump = DEBUG_DUMPS_MEMORY.get(dumpId)

  if (!dump || dump.expiresAt < Date.now()) {
    return c.json(
      {
        success: false,
        error: 'Debug dump not found or expired',
        timestamp: new Date().toISOString()
      },
      404
    )
  }

  return c.json({
    success: true,
    data: {
      dumpId,
      report: dump.report,
      userNote: dump.userNote,
      expiresAt: new Date(dump.expiresAt).toISOString()
    },
    timestamp: new Date().toISOString()
  })
})

