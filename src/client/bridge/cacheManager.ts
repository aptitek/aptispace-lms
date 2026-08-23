import type { BridgeCacheEntry } from '../../shared'

const CACHE_PREFIX = 'aptispace_bridge_cache_'
const DEFAULT_TTL_MS = 5 * 60 * 1000 // 5 minutes

export class BridgeCacheManager {
  private memoryCache = new Map<string, BridgeCacheEntry<unknown>>()

  /**
   * Get an entry from L1 (memory) or L2 (localStorage)
   */
  get<T>(key: string): { data: T; isStale: boolean; etag?: string } | null {
    const now = Date.now()

    // 1. Check L1 memory cache
    if (this.memoryCache.has(key)) {
      const entry = this.memoryCache.get(key) as BridgeCacheEntry<T>
      const isStale = now - entry.timestamp > entry.ttl
      return { data: entry.data, isStale, etag: entry.etag }
    }

    // 2. Check L2 persistent localStorage
    try {
      const item = localStorage.getItem(`${CACHE_PREFIX}${key}`)
      if (item) {
        const entry = JSON.parse(item) as BridgeCacheEntry<T>
        // Populate L1 cache for subsequent fast reads
        this.memoryCache.set(key, entry)
        const isStale = now - entry.timestamp > entry.ttl
        return { data: entry.data, isStale, etag: entry.etag }
      }
    } catch {
      // Storage unavailable or corrupted
    }

    return null
  }

  /**
   * Set an entry into both L1 memory and L2 persistent storage
   */
  set<T>(key: string, data: T, ttlMs: number = DEFAULT_TTL_MS, etag?: string): void {
    const entry: BridgeCacheEntry<T> = {
      data,
      timestamp: Date.now(),
      ttl: ttlMs,
      etag
    }

    // L1
    this.memoryCache.set(key, entry)

    // L2
    try {
      localStorage.setItem(`${CACHE_PREFIX}${key}`, JSON.stringify(entry))
    } catch {
      // Quota exceeded or private browsing
    }
  }

  /**
   * Invalidate a specific key
   */
  invalidate(key: string): void {
    this.memoryCache.delete(key)
    try {
      localStorage.removeItem(`${CACHE_PREFIX}${key}`)
    } catch {
      // Ignore
    }
  }

  /**
   * Return number of active cached items
   */
  getKeysCount(): number {
    return this.memoryCache.size
  }

  /**
   * Clear all bridge caches
   */
  clear(): void {
    this.memoryCache.clear()
    try {
      const keysToRemove: string[] = []
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i)
        if (k?.startsWith(CACHE_PREFIX)) {
          keysToRemove.push(k)
        }
      }
      for (const k of keysToRemove) {
        localStorage.removeItem(k)
      }
    } catch {
      // Ignore
    }
  }
}

export const bridgeCache = new BridgeCacheManager()
