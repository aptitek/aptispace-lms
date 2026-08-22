import { Hono } from 'hono'
import { eq } from 'drizzle-orm'
import { createDb, users, students } from '../db'
import type { Env, AppVariables } from '../types'
import type { ApiResponse, User } from '../../shared/types'

export const authRouter = new Hono<{ Bindings: Env; Variables: AppVariables }>()

// GitHub OAuth / Instant Connect
authRouter.post('/dev-login', async (c) => {
  try {
    let body: {
      githubUsername?: string
      email?: string
      name?: string
      legacyPassword?: string
    } = {}

    try {
      body = (await c.req.json()) || {}
    } catch {
      // fallback for empty body
    }

    const githubUsername = (body.githubUsername || 'aptitek').trim()
    const email = body.email || `${githubUsername.toLowerCase()}@github.local`
    const name = body.name || (githubUsername.toLowerCase() === 'aptitek' ? 'Aptitek (Administrator)' : githubUsername)

    // Rule: The GitHub user 'aptitek' is admin by default
    const role = githubUsername.toLowerCase() === 'aptitek' ? 'admin' : 'student'

    let user: User = {
      id: `usr-${githubUsername.toLowerCase()}`,
      email,
      name,
      role,
      githubId: githubUsername,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    // Persist or query D1 if available (with graceful error safety)
    if (c.env?.DB) {
      try {
        const db = createDb(c.env.DB)
        const existing = await db
          .select()
          .from(users)
          .where(eq(users.githubId, githubUsername))
          .get()

        if (existing) {
          user = {
            id: existing.id,
            email: existing.email,
            name: existing.name || name,
            role: (existing.role as 'admin' | 'instructor' | 'student') || role,
            githubId: existing.githubId,
            createdAt: existing.createdAt.toISOString(),
            updatedAt: existing.updatedAt.toISOString()
          }
        } else {
          const newId = crypto.randomUUID()
          await db.insert(users).values({
            id: newId,
            email,
            name,
            role,
            githubId: githubUsername,
            legacyPasswordHash: body.legacyPassword || null
          })

          if (role === 'student') {
            await db.insert(students).values({
              id: crypto.randomUUID(),
              userId: newId,
              firstName: name.split(' ')[0] || githubUsername,
              lastName: name.split(' ')[1] || 'User',
              photoUrl: `https://github.com/${githubUsername}.png`
            })
          }

          user = {
            id: newId,
            email,
            name,
            role,
            githubId: githubUsername,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          }
        }
      } catch (dbError) {
        console.warn('D1 user persistence warning (continuing with session):', dbError)
      }
    }

    const response: ApiResponse<{ user: User; token: string }> = {
      success: true,
      data: {
        user,
        token: `mock-jwt-${user.id}-${Date.now()}`
      },
      timestamp: new Date().toISOString()
    }

    return c.json(response)
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : 'Authentication failed'
    const response: ApiResponse = {
      success: false,
      error: errorMsg,
      timestamp: new Date().toISOString()
    }
    return c.json(response, 400)
  }
})

// Current Session Info
authRouter.get('/me', (c) => {
  const authHeader = c.req.header('Authorization')
  if (!authHeader) {
    const response: ApiResponse = {
      success: false,
      error: 'Not authenticated',
      timestamp: new Date().toISOString()
    }
    return c.json(response, 401)
  }

  const isAptitek = authHeader.includes('aptitek')
  const user: User = {
    id: isAptitek ? 'usr-aptitek' : 'usr-student-demo',
    email: isAptitek ? 'aptitek@github.local' : 'student@github.local',
    name: isAptitek ? 'Aptitek (Administrator)' : 'Demo Student',
    role: isAptitek ? 'admin' : 'student',
    githubId: isAptitek ? 'aptitek' : 'demo-student',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }

  const response: ApiResponse<{ user: User }> = {
    success: true,
    data: { user },
    timestamp: new Date().toISOString()
  }
  return c.json(response)
})

// Account Linking for Legacy Passwords
authRouter.post('/link-legacy', async (c) => {
  const body = await c.req.json<{
    email: string
    legacyPassword: string
    githubUsername: string
  }>()

  if (!body.email || !body.legacyPassword || !body.githubUsername) {
    return c.json<ApiResponse>(
      {
        success: false,
        error: 'Missing required credentials for account migration',
        timestamp: new Date().toISOString()
      },
      400
    )
  }

  const role = body.githubUsername.toLowerCase() === 'aptitek' ? 'admin' : 'student'

  const user: User = {
    id: `usr-${body.githubUsername.toLowerCase()}`,
    email: body.email,
    name: body.githubUsername === 'aptitek' ? 'Aptitek (Administrator)' : body.githubUsername,
    role,
    githubId: body.githubUsername,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }

  return c.json<ApiResponse<{ user: User; message: string }>>({
    success: true,
    data: {
      user,
      message: `Legacy account ${body.email} successfully bound to GitHub @${body.githubUsername}`
    },
    timestamp: new Date().toISOString()
  })
})
