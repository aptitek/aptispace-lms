import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { BridgeCacheManager } from '../../src/client/bridge/cacheManager'
import { BridgeClient } from '../../src/client/bridge/bridgeClient'
import { BridgeMutationQueue } from '../../src/client/bridge/mutationQueue'
import type { ApiResponse } from '../../src/shared'

// Simple localStorage polyfill for Node test environment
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

describe('Bridge Client & Multi-Tier Caching System', () => {
  let cache: BridgeCacheManager

  beforeEach(() => {
    storageStore.clear()
    cache = new BridgeCacheManager()
    cache.clear()
  })

  it('stores and retrieves data from cache within TTL', () => {
    cache.set('test-key', { message: 'hello' }, 5000)
    const result = cache.get<{ message: string }>('test-key')

    expect(result).not.toBeNull()
    expect(result?.data.message).toBe('hello')
    expect(result?.isStale).toBe(false)
  })

  it('marks data as stale when TTL expires', () => {
    // Set TTL = -1ms so it is immediately stale
    cache.set('stale-key', { message: 'stale' }, -1)
    const result = cache.get<{ message: string }>('stale-key')

    expect(result).not.toBeNull()
    expect(result?.data.message).toBe('stale')
    expect(result?.isStale).toBe(true)
  })

  it('invalidates cache entries properly', () => {
    cache.set('delete-me', { data: 123 }, 5000)
    expect(cache.get('delete-me')).not.toBeNull()

    cache.invalidate('delete-me')
    expect(cache.get('delete-me')).toBeNull()
  })
})

describe('In-Flight Promise Coalescing (Quota Optimizer)', () => {
  let cache: BridgeCacheManager
  let queue: BridgeMutationQueue
  let client: BridgeClient

  beforeEach(() => {
    cache = new BridgeCacheManager()
    cache.clear()
    queue = new BridgeMutationQueue()
    client = new BridgeClient(cache, queue)
  })

  it('coalesces multiple concurrent requests into a single network call', async () => {
    let callCount = 0
    const mockFetcher = vi.fn(async (): Promise<ApiResponse<{ title: string }>> => {
      callCount++
      // simulate network delay
      await new Promise((resolve) => setTimeout(resolve, 50))
      return {
        success: true,
        data: { title: 'LMS Cloudflare Edge' },
        timestamp: new Date().toISOString()
      }
    })

    // Simulate 10 components requesting the exact same resource concurrently
    const promises = Array.from({ length: 10 }, () =>
      client.query('/api/test-coalesce', mockFetcher)
    )

    const results = await Promise.all(promises)

    // All 10 callers get the identical correct result
    results.forEach((res) => {
      expect(res.title).toBe('LMS Cloudflare Edge')
    })

    // But the fetcher was called only ONCE! (9 Cloudflare Worker calls saved)
    expect(callCount).toBe(1)
    expect(client.getSavedRequestsCount()).toBe(9)
  })

  it('serves warm cache on second call with 0 network fetch', async () => {
    let callCount = 0
    const mockFetcher = async (): Promise<ApiResponse<number[]>> => {
      callCount++
      return {
        success: true,
        data: [1, 2, 3],
        timestamp: new Date().toISOString()
      }
    }

    const first = await client.query('/api/numbers', mockFetcher, { ttlMs: 10000 })
    expect(first).toEqual([1, 2, 3])
    expect(callCount).toBe(1)

    // Second call reads directly from L1/L2 cache
    const second = await client.query('/api/numbers', mockFetcher, { ttlMs: 10000 })
    expect(second).toEqual([1, 2, 3])
    expect(callCount).toBe(1) // Still 1!
  })
})

describe('Debounced Mutation Queue', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('debounces rapid user mutations into single sync execution', async () => {
    const queue = new BridgeMutationQueue()
    const flushSpy = vi.spyOn(queue, 'flush').mockResolvedValue(undefined)

    // User types rapidly or changes multiple form toggles
    queue.enqueue('UPDATE_PROFILE', { firstName: 'A' })
    queue.enqueue('UPDATE_PROFILE', { firstName: 'Al' })
    queue.enqueue('UPDATE_PROFILE', { firstName: 'Alex' })

    // Only 1 mutation in queue (latest state preserved)
    expect(queue.getPendingCount()).toBe(1)
    expect(flushSpy).not.toHaveBeenCalled()

    // Advance timers by 1500ms debounce
    vi.advanceTimersByTime(1600)
    expect(flushSpy).toHaveBeenCalledTimes(1)
  })

  it('preserves full user name in latest mutation payload', () => {
    const queue = new BridgeMutationQueue()
    queue.enqueue('UPDATE_PROFILE', { firstName: 'Marie', familyName: 'CURIE' })
    queue.enqueue('UPDATE_PROFILE', { firstName: 'Ada', familyName: 'LOVELACE' })

    expect(queue.getPendingCount()).toBe(1)
    const stored = JSON.parse(localStorage.getItem('aptispace_bridge_mutation_queue') || '[]')
    expect(stored[0].payload.firstName).toBe('Ada')
    expect(stored[0].payload.familyName).toBe('LOVELACE')
  })
})
