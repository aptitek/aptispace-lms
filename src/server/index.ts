import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { logger } from 'hono/logger'
import { apiRouter } from './routes/api'
import { authRouter } from './routes/auth'
import { storageRouter } from './routes/storage'
import { bridgeRouter } from './routes/bridge'
import { devRouter } from './routes/dev'
import { createDb } from './db'
import { seedDevDatabase, isDevEnvironment } from './db/seed'
import type { Env, AppVariables } from './types'

const app = new Hono<{ Bindings: Env; Variables: AppVariables }>()

let devSeeded = false

app.use('*', logger())
app.use('/api/*', cors())

// Dev environment initialization middleware
app.use('/api/*', async (c, next) => {
  if (!devSeeded && c.env?.DB && isDevEnvironment(c.env)) {
    try {
      devSeeded = true
      const db = createDb(c.env.DB)
      await seedDevDatabase(db, c.env)
    } catch (err) {
      console.warn('[AptiSpace:DevSeed] Auto-seed warning:', err)
    }
  }
  await next()
})

app.route('/api/dev', devRouter)
app.route('/api/auth', authRouter)
app.route('/api/storage', storageRouter)
app.route('/api/bridge', bridgeRouter)
app.route('/api', apiRouter)

export default app

