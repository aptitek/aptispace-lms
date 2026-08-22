import { Hono } from 'hono'
import type { Env, AppVariables } from '../types'
import type { ApiResponse } from '../../shared/types'

export const apiRouter = new Hono<{ Bindings: Env; Variables: AppVariables }>()

apiRouter.get('/health', (c) => {
  const response: ApiResponse<{ status: string; runtime: string }> = {
    success: true,
    data: {
      status: 'healthy',
      runtime: 'cloudflare-workers'
    },
    timestamp: new Date().toISOString()
  }
  return c.json(response)
})

apiRouter.get('/students', async (c) => {
  const response: ApiResponse<{ message: string }> = {
    success: true,
    data: {
      message: 'Student management endpoint ready'
    },
    timestamp: new Date().toISOString()
  }
  return c.json(response)
})
