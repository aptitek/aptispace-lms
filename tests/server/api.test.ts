import { describe, it, expect } from 'vitest'
import app from '../../src/server/index'

describe('Server API Routes', () => {
  it('GET /api/health returns healthy status', async () => {
    const res = await app.request('/api/health')
    expect(res.status).toBe(200)

    const json = await res.json()
    expect(json).toMatchObject({
      success: true,
      data: {
        status: 'healthy',
        runtime: 'cloudflare-workers'
      }
    })
    expect(json.timestamp).toBeDefined()
  })

  it('GET /api/students returns student management ready message', async () => {
    const res = await app.request('/api/students')
    expect(res.status).toBe(200)

    const json = await res.json()
    expect(json).toMatchObject({
      success: true,
      data: {
        message: 'Student management endpoint ready'
      }
    })
  })
})
