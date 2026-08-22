import { describe, it, expect } from 'vitest'
import app from '../../src/server/index'
import { isDevEnvironment, seedDevDatabase } from '../../src/server/db/seed'
import { MOCK_PERSONAS, MOCK_ADMIN_PERSONA, MOCK_STUDENT_PERSONA } from '../../src/shared/mockData'

describe('D1 Development Seeding & Environment Protection', () => {
  it('isDevEnvironment correctly distinguishes development and production', () => {
    expect(isDevEnvironment(undefined)).toBe(true)
    expect(isDevEnvironment({} as any)).toBe(true)
    expect(isDevEnvironment({ ENVIRONMENT: 'development' } as any)).toBe(true)
    expect(isDevEnvironment({ ENVIRONMENT: 'dev' } as any)).toBe(true)
    expect(isDevEnvironment({ ENVIRONMENT: 'production' } as any)).toBe(false)
    expect(isDevEnvironment({ ENVIRONMENT: 'PRODUCTION' } as any)).toBe(false)
  })

  it('seedDevDatabase throws error when executed in production', async () => {
    const mockDb = {} as any
    await expect(seedDevDatabase(mockDb, { ENVIRONMENT: 'production' } as any)).rejects.toThrow(
      'Database seeding is strictly forbidden in production environment'
    )
  })

  it('GET /api/dev/personas returns mock personas in dev environment', async () => {
    const res = await app.request('/api/dev/personas')
    expect(res.status).toBe(200)

    const json = await res.json()
    expect(json.success).toBe(true)
    expect(json.data.isDev).toBe(true)
    expect(json.data.personas).toHaveLength(2)
    expect(json.data.personas[0].id).toBe(MOCK_ADMIN_PERSONA.id)
    expect(json.data.personas[1].id).toBe(MOCK_STUDENT_PERSONA.id)
  })

  it('mock personas contain all required fields and valid roles', () => {
    for (const persona of MOCK_PERSONAS) {
      expect(persona.id).toBeDefined()
      expect(persona.name).toBeDefined()
      expect(persona.email).toContain('@')
      expect(['admin', 'student', 'instructor']).toContain(persona.role)
      expect(persona.githubUsername).toBeDefined()
      expect(persona.avatarUrl).toBeDefined()
    }
  })
})
