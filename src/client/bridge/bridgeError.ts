import type { BridgeErrorCategory, BridgeErrorInfo } from '../../shared'

export interface BridgeErrorOptions {
  category?: BridgeErrorCategory
  code?: string
  status?: number
  userMessageKey?: string
  userActionKey?: string
  context?: Record<string, unknown>
  originalError?: unknown
}

export class BridgeError extends Error {
  public readonly id: string
  public readonly category: BridgeErrorCategory
  public readonly code: string
  public readonly status?: number
  public readonly userMessageKey: string
  public readonly userActionKey?: string
  public readonly context: Record<string, unknown>
  public readonly timestamp: number
  public readonly isoTimestamp: string
  public readonly originalError?: unknown

  constructor(message: string, options: BridgeErrorOptions = {}) {
    super(message)
    this.name = 'BridgeError'
    this.id = `err_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`
    this.category = options.category || 'unknown'
    this.code = options.code || 'ERR_BRIDGE_GENERAL'
    this.status = options.status
    this.userMessageKey = options.userMessageKey || 'bridge.errors.generic'
    this.userActionKey = options.userActionKey
    this.context = options.context || {}
    this.timestamp = Date.now()
    this.isoTimestamp = new Date(this.timestamp).toISOString()
    this.originalError = options.originalError

    if (options.originalError instanceof Error && options.originalError.stack) {
      this.stack = `${this.stack}\nCaused by: ${options.originalError.stack}`
    }
  }

  public toJSON(): BridgeErrorInfo {
    return {
      id: this.id,
      category: this.category,
      code: this.code,
      message: this.message,
      userMessageKey: this.userMessageKey,
      userActionKey: this.userActionKey,
      status: this.status,
      timestamp: this.timestamp,
      isoTimestamp: this.isoTimestamp,
      context: this.context,
      stack: this.stack
    }
  }

  /**
   * Classifies any arbitrary error or network response into a structured BridgeError
   */
  public static from(error: unknown, context: Record<string, unknown> = {}): BridgeError {
    if (error instanceof BridgeError) {
      return error
    }

    const isOnline = typeof navigator !== 'undefined' && typeof navigator.onLine === 'boolean' ? navigator.onLine : true
    const errorMsg = error instanceof Error ? error.message : String(error || 'Unknown error occurred')

    if (!isOnline) {
      return new BridgeError('Internet connection lost. Changes are queued offline.', {
        category: 'offline',
        code: 'ERR_OFFLINE',
        userMessageKey: 'bridge.errors.offline',
        userActionKey: 'bridge.actions.offlineHint',
        context: { ...context, isOnline: false },
        originalError: error
      })
    }

    // Rate limiting (429)
    if (errorMsg.includes('429') || errorMsg.toLowerCase().includes('rate limit') || errorMsg.toLowerCase().includes('too many requests')) {
      return new BridgeError('Edge bridge rate limit reached. Retrying shortly.', {
        category: 'rate_limit',
        code: 'ERR_RATE_LIMIT',
        status: 429,
        userMessageKey: 'bridge.errors.rateLimit',
        userActionKey: 'bridge.actions.rateLimitHint',
        context,
        originalError: error
      })
    }

    // Auth (401 / 403)
    if (errorMsg.includes('401') || errorMsg.includes('403') || errorMsg.toLowerCase().includes('unauthorized') || errorMsg.toLowerCase().includes('forbidden')) {
      return new BridgeError('Authentication credentials expired or insufficient permissions.', {
        category: 'auth',
        code: 'ERR_AUTH_EXPIRED',
        status: errorMsg.includes('403') ? 403 : 401,
        userMessageKey: 'bridge.errors.auth',
        userActionKey: 'bridge.actions.authHint',
        context,
        originalError: error
      })
    }

    // Timeout
    if (
      errorMsg.toLowerCase().includes('timeout') ||
      errorMsg.toLowerCase().includes('abort') ||
      (error instanceof Error && error.name === 'AbortError')
    ) {
      return new BridgeError('Bridge request timed out while contacting edge workers.', {
        category: 'timeout',
        code: 'ERR_TIMEOUT',
        status: 408,
        userMessageKey: 'bridge.errors.timeout',
        userActionKey: 'bridge.actions.timeoutHint',
        context,
        originalError: error
      })
    }

    // Server Errors (500, 502, 503, 504)
    if (
      errorMsg.includes('500') ||
      errorMsg.includes('502') ||
      errorMsg.includes('503') ||
      errorMsg.includes('504') ||
      errorMsg.toLowerCase().includes('internal server error') ||
      errorMsg.toLowerCase().includes('bad gateway')
    ) {
      return new BridgeError('Cloudflare edge worker encountered an internal error.', {
        category: 'server',
        code: 'ERR_EDGE_SERVER',
        status: 500,
        userMessageKey: 'bridge.errors.server',
        userActionKey: 'bridge.actions.serverHint',
        context,
        originalError: error
      })
    }

    // Network / Fetch failure
    if (
      errorMsg.toLowerCase().includes('failed to fetch') ||
      errorMsg.toLowerCase().includes('networkerror') ||
      errorMsg.toLowerCase().includes('connection refused')
    ) {
      return new BridgeError('Network request failed. Unable to reach edge server.', {
        category: 'network',
        code: 'ERR_NETWORK_FAILED',
        userMessageKey: 'bridge.errors.network',
        userActionKey: 'bridge.actions.networkHint',
        context,
        originalError: error
      })
    }

    // Validation
    if (errorMsg.toLowerCase().includes('validation') || errorMsg.toLowerCase().includes('invalid payload')) {
      return new BridgeError('Payload rejected by schema validation.', {
        category: 'validation',
        code: 'ERR_SCHEMA_VALIDATION',
        status: 400,
        userMessageKey: 'bridge.errors.validation',
        userActionKey: 'bridge.actions.validationHint',
        context,
        originalError: error
      })
    }

    // Generic fallback
    return new BridgeError(errorMsg, {
      category: 'unknown',
      code: 'ERR_BRIDGE_UNKNOWN',
      userMessageKey: 'bridge.errors.generic',
      userActionKey: 'bridge.actions.genericHint',
      context,
      originalError: error
    })
  }
}
