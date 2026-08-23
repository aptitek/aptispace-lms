import { describe, it, expect } from 'vitest'
import app from '../../src/server/index'

describe('Server API & Auth Routes', () => {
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

  it('POST /api/auth/dev-login with aptitek grants admin role by default', async () => {
    const res = await app.request('/api/auth/dev-login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ githubUsername: 'aptitek' })
    })

    expect(res.status).toBe(200)
    const json = await res.json()
    expect(json.success).toBe(true)
    expect(json.data.user.githubId).toBe('aptitek')
    expect(json.data.user.role).toBe('admin')
  })

  it('POST /api/auth/dev-login with non-aptitek user grants student role', async () => {
    const res = await app.request('/api/auth/dev-login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ githubUsername: 'john_doe' })
    })

    expect(res.status).toBe(200)
    const json = await res.json()
    expect(json.success).toBe(true)
    expect(json.data.user.githubId).toBe('john_doe')
    expect(json.data.user.role).toBe('student')
  })

  it('POST /api/auth/dev-login with personaKey admin grants admin role', async () => {
    const res = await app.request('/api/auth/dev-login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ personaKey: 'admin' })
    })

    expect(res.status).toBe(200)
    const json = await res.json()
    expect(json.success).toBe(true)
    expect(json.data.user.role).toBe('admin')
    expect(json.data.user.githubId).toBe('aptitek')
    expect(json.data.user.email).toBe('admin@aptispace.edu')
  })

  it('POST /api/auth/dev-login with personaKey student grants student role and Elena Rostova data', async () => {
    const res = await app.request('/api/auth/dev-login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ personaKey: 'student' })
    })

    expect(res.status).toBe(200)
    const json = await res.json()
    expect(json.success).toBe(true)
    expect(json.data.user.role).toBe('student')
    expect(json.data.user.name).toBe('Elena Rostova')
    expect(json.data.user.githubId).toBe('elena-rostova')
  })

  it('POST /api/storage/delete safely handles missing or null STORAGE binding in test env', async () => {
    const res = await app.request('/api/storage/delete', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url: '/api/storage/file/avatars/avatar-test.png' })
    })

    expect(res.status).toBe(200)
    const json = await res.json()
    expect(json.success).toBe(true)
    expect(json.data.deleted).toBe(true)
    expect(json.data.key).toBe('avatars/avatar-test.png')
  })

  it('DELETE /api/storage/file/:key safely handles deletion', async () => {
    const res = await app.request('/api/storage/file/avatars/avatar-dummy.png', {
      method: 'DELETE'
    })

    expect(res.status).toBe(200)
    const json = await res.json()
    expect(json.success).toBe(true)
    expect(json.data.deleted).toBe(true)
    expect(json.data.key).toBe('avatars/avatar-dummy.png')
  })
})


