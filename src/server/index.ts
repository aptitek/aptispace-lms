import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { logger } from 'hono/logger'
import { apiRouter } from './routes/api'
import { authRouter } from './routes/auth'
import { storageRouter } from './routes/storage'
import { bridgeRouter } from './routes/bridge'
import type { Env, AppVariables } from './types'

const app = new Hono<{ Bindings: Env; Variables: AppVariables }>()

app.use('*', logger())
app.use('/api/*', cors())

app.route('/api/auth', authRouter)
app.route('/api/storage', storageRouter)
app.route('/api/bridge', bridgeRouter)
app.route('/api', apiRouter)

export default app
