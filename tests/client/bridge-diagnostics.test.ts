import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { BridgeError } from '../../src/client/bridge/bridgeError'
import { BridgeDiagnosticsManager } from '../../src/client/bridge/bridgeDiagnostics'
import { BridgeClient } from '../../src/client/bridge/bridgeClient'
import { BridgeCacheManager } from '../../src/client/bridge/cacheManager'
import { BridgeMutationQueue } from '../../src/client/bridge/mutationQueue'

// Simple localStorage polyfill
const storageStore = new Map<string, string>()
globalThis.localStorage = {
  getItem: (key: string) => storageStore.get(key) || null,
  setItem: (key: string, value: string) => storageStore.set(key, value),
  removeItem: (key: string) => storageStore.delete(key),
  clear: () => storageStore.clear(),
  key: (index: number) => Array.from(storageStore.keys())[index] || null,
  get length() {
    return storageStore.size
  }
} as any

describe('BridgeError Classification & Diagnostics', () => {
  it('correctly classifies offline errors', () => {
    // Simulate offline
    Object.defineProperty(globalThis.navigator, 'onLine', {
      value: false,
      configurable: true,
      writable: true
    })

    const err = BridgeError.from(new Error('Failed to fetch'))
    expect(err.category).toBe('offline')
    expect(err.code).toBe('ERR_OFFLINE')
    expect(err.userMessageKey).toBe('bridge.errors.offline')
    expect(err.userActionKey).toBe('bridge.actions.offlineHint')

    Object.defineProperty(globalThis.navigator, 'onLine', {
      value: true,
      configurable: true,
      writable: true
    })
  })

  it('correctly classifies rate limit (429) errors', () => {
    const err = BridgeError.from(new Error('Rate limit exceeded: 429 Too Many Requests'))
    expect(err.category).toBe('rate_limit')
    expect(err.code).toBe('ERR_RATE_LIMIT')
    expect(err.status).toBe(429)
  })

  it('correctly classifies server 500 errors', () => {
    const err = BridgeError.from(new Error('500 Internal Server Error'))
    expect(err.category).toBe('server')
    expect(err.code).toBe('ERR_EDGE_SERVER')
    expect(err.status).toBe(500)
  })

  it('correctly classifies timeout & abort errors', () => {
    const err = BridgeError.from(new Error('The user aborted a request'))
    expect(err.category).toBe('timeout')
    expect(err.code).toBe('ERR_TIMEOUT')
  })
})

describe('BridgeDiagnosticsManager', () => {
  let diagnostics: BridgeDiagnosticsManager

  beforeEach(() => {
    diagnostics = new BridgeDiagnosticsManager()
  })

  it('records errors in ring buffer and notifies listeners', () => {
    const listener = vi.fn()
    diagnostics.subscribe(listener)

    const logged = diagnostics.logError(new Error('Test bridge fault'), { endpoint: '/api/test' })
    expect(logged).toBeInstanceOf(BridgeError)
    expect(diagnostics.getRecentErrors().length).toBe(1)
    expect(diagnostics.getRecentErrors()[0].message).toBe('Test bridge fault')
    expect(listener).toHaveBeenCalledTimes(1)
  })

  it('generates complete diagnostic report and markdown format', () => {
    diagnostics.logError(new Error('Simulated failure'), { contextKey: 123 })
    const report = diagnostics.generateReport(15)

    expect(report.savedRequestsCount).toBe(15)
    expect(report.recentErrors.length).toBe(1)
    expect(report.environment.language).toBeDefined()

    const markdown = diagnostics.formatMarkdownReport(report, 'Testing user note')
    expect(markdown).toContain('Edge Bridge Diagnostic Report')
    expect(markdown).toContain('Testing user note')
    expect(markdown).toContain('Simulated failure')
  })

  it('clears error history correctly', () => {
    diagnostics.logError(new Error('Err 1'))
    diagnostics.logError(new Error('Err 2'))
    expect(diagnostics.getRecentErrors().length).toBe(2)

    diagnostics.clearErrors()
    expect(diagnostics.getRecentErrors().length).toBe(0)
  })
})

describe('BridgeClient Resilience & Retries', () => {
  let cache: BridgeCacheManager
  let queue: BridgeMutationQueue
  let diagnostics: BridgeDiagnosticsManager
  let client: BridgeClient

  beforeEach(() => {
    cache = new BridgeCacheManager()
    cache.clear()
    queue = new BridgeMutationQueue()
    diagnostics = new BridgeDiagnosticsManager()
    client = new BridgeClient(cache, queue, diagnostics)
  })

  it('retries transient query failures with exponential backoff and recovers', async () => {
    let attempts = 0
    const flakyFetcher = vi.fn(async () => {
      attempts++
      if (attempts < 2) {
        throw new Error('503 Service Unavailable')
      }
      return {
        success: true,
        data: { recovered: true },
        timestamp: new Date().toISOString()
      }
    })

    const data = await client.query('/api/flaky', flakyFetcher, { retries: 2, retryDelayMs: 10 })
    expect(data.recovered).toBe(true)
    expect(attempts).toBe(2)
  })

  it('logs structured BridgeError to diagnostics when retries are exhausted', async () => {
    const alwaysFailFetcher = vi.fn(async () => {
      throw new Error('500 Internal Server Error')
    })

    await expect(
      client.query('/api/failing', alwaysFailFetcher, { retries: 1, retryDelayMs: 10 })
    ).rejects.toThrow()

    expect(diagnostics.getRecentErrors().length).toBe(1)
    expect(diagnostics.getRecentErrors()[0].category).toBe('server')
  })
})
