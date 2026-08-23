import type { ApiResponse } from './types'

/* =========================================================================
 * Bridge Data Types & Contracts
 * ========================================================================= */

export type BridgeSyncStatus = 'idle' | 'saving' | 'synced' | 'error' | 'offline'

export interface BridgeCacheEntry<T = unknown> {
  data: T
  timestamp: number
  ttl: number
  etag?: string
}

export type BridgeMutationType =
  | 'UPDATE_PROFILE'
  | 'SAVE_AFFILIATIONS'
  | 'SAVE_NOTE'
  | 'SUBMIT_ACTIVITY'
  | 'SYNC_PREFERENCES'

export interface BridgeMutation<T = unknown> {
  id: string
  type: BridgeMutationType
  payload: T
  timestamp: number
  retryCount?: number
}

export interface BridgeBatchSyncRequest {
  mutations: BridgeMutation[]
  clientTimestamp: number
}

export interface BridgeBatchSyncResult {
  processedIds: string[]
  failedIds?: { id: string; error: string }[]
  serverTimestamp: string
}

export interface BridgeBatchQueryRequest {
  keys: string[]
  params?: Record<string, unknown>
}

export interface BridgeBatchQueryResponse {
  results: Record<string, unknown>
}

export interface BridgeSchoolDto {
  id: string
  name: string
  shortName: string
  logoUrl?: string
  emailDomain: string
  emailFormat: 'firstname.lastname' | 'f.lastname' | 'firstname_lastname'
  cohorts: { id: string; name: string }[]
}

export interface BridgeUserProfileDto {
  id: string
  firstName: string
  familyName: string
  avatarUrl: string
  selectedSchools: BridgeSchoolDto[]
  selectedCohorts: Record<string, string[]>
  schoolEmails: Record<string, string>
  updatedAt: string
}

/* =========================================================================
 * Bridge Diagnostics & Error Taxonomy
 * ========================================================================= */

export type BridgeErrorCategory =
  | 'network'
  | 'timeout'
  | 'server'
  | 'auth'
  | 'rate_limit'
  | 'offline'
  | 'validation'
  | 'serialization'
  | 'unknown'

export interface BridgeErrorInfo {
  id: string
  category: BridgeErrorCategory
  code: string
  message: string
  userMessageKey: string
  userActionKey?: string
  status?: number
  timestamp: number
  isoTimestamp: string
  context?: {
    endpoint?: string
    method?: string
    mutationType?: BridgeMutationType | string
    mutationCount?: number
    retryCount?: number
    isOnline?: boolean
    [key: string]: unknown
  }
  stack?: string
}

export interface BridgeDiagnosticReport {
  timestamp: string
  status: BridgeSyncStatus
  isOnline: boolean
  pendingMutationsCount: number
  savedRequestsCount: number
  cachedKeysCount: number
  recentErrors: BridgeErrorInfo[]
  environment: {
    userAgent: string
    viewport: string
    language: string
    timezone: string
    memoryUsageMB?: number
  }
}

export interface BridgeDebugDumpRequest {
  report: BridgeDiagnosticReport
  userNote?: string
}

export interface BridgeDebugDumpResponse {
  dumpId: string
  viewUrl: string
  expiresAt: string
}

