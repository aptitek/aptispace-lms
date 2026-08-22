import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { logger } from 'hono/logger'
import { apiRouter } from './routes/api'
import type { Env, AppVariables } from './types'

const app = new Hono<{ Bindings: Env; Variables: AppVariables }>()

app.use('*', logger())
app.use('/api/*', cors())

app.route('/api', apiRouter)

export default app
