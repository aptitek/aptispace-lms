import { describe, it, expect } from 'vitest'
import app from '../../src/server/index'

describe('Server Bridge Edge Routes', () => {
  it('GET /api/bridge/schools returns reference data with ETag and cache headers', async () => {
    const res = await app.request('/api/bridge/schools')
    expect(res.status).toBe(200)

    const cacheControl = res.headers.get('Cache-Control')
    const etag = res.headers.get('ETag')

    expect(cacheControl).toContain('public')
    expect(cacheControl).toContain('max-age=300')
    expect(etag).toBeDefined()

    const json = await res.json()
    expect(json.success).toBe(true)
    expect(Array.isArray(json.data)).toBe(true)
    expect(json.data.length).toBeGreaterThan(0)
    expect(json.data[0]).toHaveProperty('shortName')

    // Test 304 Not Modified
    const condRes = await app.request('/api/bridge/schools', {
      headers: { 'If-None-Match': etag! }
    })
    expect(condRes.status).toBe(304)
  })

  it('POST /api/bridge/batch-query resolves multi-resource query in 1 request', async () => {
    const res = await app.request('/api/bridge/batch-query', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        keys: ['schools', 'health', 'system']
      })
    })

    expect(res.status).toBe(200)
    const json = await res.json()
    expect(json.success).toBe(true)
    expect(json.data.results).toHaveProperty('schools')
    expect(json.data.results).toHaveProperty('health')
    expect(json.data.results).toHaveProperty('system')
    expect(json.data.results.health.status).toBe('healthy')
  })

  it('POST /api/bridge/sync handles batched client mutations and persists profile', async () => {
    const res = await app.request('/api/bridge/sync', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        mutations: [
          {
            id: 'mut-1',
            type: 'UPDATE_PROFILE',
            payload: {
              userId: 'usr-student-persisted',
              firstName: 'Marie',
              familyName: 'CURIE',
              schoolEmails: { 'sch-aptispace': 'marie.curie' }
            },
            timestamp: Date.now()
          }
        ],
        clientTimestamp: Date.now()
      })
    })

    expect(res.status).toBe(200)
    const json = await res.json()
    expect(json.success).toBe(true)
    expect(json.data.processedIds).toEqual(['mut-1'])

    // Verify GET /api/bridge/profile returns persisted data
    const profRes = await app.request('/api/bridge/profile?userId=usr-student-persisted')
    expect(profRes.status).toBe(200)
    const profJson = await profRes.json()
    expect(profJson.success).toBe(true)
    expect(profJson.data.firstName).toBe('Marie')
    expect(profJson.data.familyName).toBe('CURIE')
    expect(profJson.data.schoolEmails['sch-aptispace']).toBe('marie.curie')
  })

  it('POST /api/bridge/debug-dump creates ephemeral dump and GET /api/bridge/debug-dump/:id retrieves it', async () => {
    const dumpPayload = {
      report: {
        timestamp: new Date().toISOString(),
        status: 'error',
        isOnline: true,
        pendingMutationsCount: 2,
        savedRequestsCount: 10,
        cachedKeysCount: 3,
        recentErrors: [
          {
            id: 'err-1',
            category: 'network',
            code: 'ERR_NETWORK_FAILED',
            message: 'Network dropped',
            userMessageKey: 'bridge.errors.network',
            timestamp: Date.now(),
            isoTimestamp: new Date().toISOString()
          }
        ],
        environment: {
          userAgent: 'Vitest Test Agent',
          viewport: '1920x1080',
          language: 'en-US',
          timezone: 'UTC'
        }
      },
      userNote: 'User experienced network drops during submission'
    }

    const postRes = await app.request('/api/bridge/debug-dump', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dumpPayload)
    })

    expect(postRes.status).toBe(201)
    const postJson = await postRes.json()
    expect(postJson.success).toBe(true)
    expect(postJson.data.dumpId).toBeDefined()
    expect(postJson.data.viewUrl).toContain('/api/bridge/debug-dump/dump_')

    // Retrieve via GET
    const getRes = await app.request(`/api/bridge/debug-dump/${postJson.data.dumpId}`)
    expect(getRes.status).toBe(200)
    const getJson = await getRes.json()
    expect(getJson.success).toBe(true)
    expect(getJson.data.userNote).toBe('User experienced network drops during submission')
    expect(getJson.data.report.status).toBe('error')
    expect(getJson.data.report.recentErrors[0].code).toBe('ERR_NETWORK_FAILED')
  })

  it('GET /api/bridge/debug-dump/:id returns 404 for non-existent dump', async () => {
    const res = await app.request('/api/bridge/debug-dump/dump_non_existent_123')
    expect(res.status).toBe(404)
    const json = await res.json()
    expect(json.success).toBe(false)
  })
})


