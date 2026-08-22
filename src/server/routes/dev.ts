import { Hono } from 'hono'
import { createDb } from '../db'
import { seedDevDatabase, isDevEnvironment } from '../db/seed'
import { MOCK_PERSONAS } from '../../shared/mockData'
import type { Env, AppVariables } from '../types'
import type { ApiResponse } from '../../shared/types'

export const devRouter = new Hono<{ Bindings: Env; Variables: AppVariables }>()

/**
 * Middleware: Verify request is operating within a development environment.
 */
devRouter.use('*', async (c, next) => {
  if (!isDevEnvironment(c.env)) {
    return c.json<ApiResponse>(
      {
        success: false,
        error: 'Dev endpoints are disabled in production environment',
        timestamp: new Date().toISOString()
      },
      403
    )
  }
  await next()
})

/**
 * GET /api/dev/personas
 * Returns available mock personas for dev quick-login buttons
 */
devRouter.get('/personas', (c) => {
  return c.json<ApiResponse<{ isDev: boolean; personas: typeof MOCK_PERSONAS }>>({
    success: true,
    data: {
      isDev: true,
      personas: MOCK_PERSONAS
    },
    timestamp: new Date().toISOString()
  })
})

/**
 * POST /api/dev/seed
 * Explicitly triggers database seeding in development environment
 */
devRouter.post('/seed', async (c) => {
  if (!c.env?.DB) {
    return c.json<ApiResponse>(
      {
        success: false,
        error: 'D1 Database binding (c.env.DB) is not available',
        timestamp: new Date().toISOString()
      },
      500
    )
  }

  try {
    const db = createDb(c.env.DB)
    const result = await seedDevDatabase(db, c.env)
    return c.json<ApiResponse<typeof result>>({
      success: true,
      data: result,
      timestamp: new Date().toISOString()
    })
  } catch (err) {
    const errorMsg = err instanceof Error ? err.message : 'Failed to seed development database'
    return c.json<ApiResponse>(
      {
        success: false,
        error: errorMsg,
        timestamp: new Date().toISOString()
      },
      500
    )
  }
})
