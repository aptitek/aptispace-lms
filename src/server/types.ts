export interface Env {
  DB: D1Database
  STORAGE: R2Bucket
  KV: KVNamespace
  ENVIRONMENT?: string
  JWT_SECRET?: string
}

export type AppVariables = {
  user?: {
    id: string
    role: string
  }
}
