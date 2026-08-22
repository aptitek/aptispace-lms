import type { ApiResponse, BridgeBatchQueryRequest, BridgeBatchQueryResponse } from '../../shared'
import { bridgeCache, BridgeCacheManager } from './cacheManager'
import { bridgeMutationQueue, BridgeMutationQueue } from './mutationQueue'

export interface BridgeQueryOptions {
  ttlMs?: number
  forceRefresh?: boolean
}

export class BridgeClient {
  private inFlightRequests = new Map<string, Promise<unknown>>()
  private savedRequestsCount: number = 0

  constructor(
    private cache: BridgeCacheManager = bridgeCache,
    private queue: BridgeMutationQueue = bridgeMutationQueue
  ) {}

  public getSavedRequestsCount(): number {
    return this.savedRequestsCount
  }

  /**
   * Coalesces simultaneous identical requests and retrieves from multi-tier cache
   */
  public async query<T>(
    url: string,
    fetcher?: () => Promise<ApiResponse<T>>,
    options: BridgeQueryOptions = {}
  ): Promise<T> {
    const cacheKey = `query_${url}`
    const { ttlMs = 5 * 60 * 1000, forceRefresh = false } = options

    // 1. Check cache if not forcing refresh
    if (!forceRefresh) {
      const cached = this.cache.get<T>(cacheKey)
      if (cached) {
        if (!cached.isStale) {
          this.savedRequestsCount++
          console.debug(
            `%c[Bridge:CacheHit]%c ${url} (L1/L2 Cache, 0 HTTP requests, Total saved: ${this.savedRequestsCount})`,
            'color: #4ade80; font-weight: bold;',
            'color: inherit;'
          )
          return cached.data
        }
        // If stale, trigger background revalidation and return stale data immediately (SWR)
        console.debug(
          `%c[Bridge:SWR-Stale]%c ${url} serving stale data and revalidating in background`,
          'color: #38bdf8; font-weight: bold;',
          'color: inherit;'
        )
        this.revalidateInBackground<T>(url, cacheKey, ttlMs, cached.etag, fetcher)
        this.savedRequestsCount++
        return cached.data
      }
    }

    // 2. Check in-flight promise coalescing
    if (this.inFlightRequests.has(cacheKey)) {
      this.savedRequestsCount++
      console.debug(
        `%c[Bridge:Coalesced]%c ${url} joined active in-flight request (Total saved: ${this.savedRequestsCount})`,
        'color: #a855f7; font-weight: bold;',
        'color: inherit;'
      )
      return this.inFlightRequests.get(cacheKey) as Promise<T>
    }

    console.debug(`%c[Bridge:Fetch]%c Dispatching HTTP request to ${url}`, 'color: #f59e0b; font-weight: bold;', 'color: inherit;')

    // 3. Initiate request with promise coalescing
    const requestPromise = (async () => {
      try {
        let result: ApiResponse<T>

        if (fetcher) {
          result = await fetcher()
        } else {
          const res = await fetch(url, {
            headers: { Accept: 'application/json' }
          })
          if (!res.ok) {
            throw new Error(`Query failed: ${res.statusText}`)
          }
          result = (await res.json()) as ApiResponse<T>
        }

        if (!result.success || result.data === undefined) {
          throw new Error(result.error || 'Failed to fetch data')
        }

        this.cache.set(cacheKey, result.data, ttlMs)
        return result.data
      } finally {
        this.inFlightRequests.delete(cacheKey)
      }
    })()

    this.inFlightRequests.set(cacheKey, requestPromise)
    return requestPromise
  }

  /**
   * Background SWR revalidator with ETag support
   */
  private async revalidateInBackground<T>(
    url: string,
    cacheKey: string,
    ttlMs: number,
    etag?: string,
    fetcher?: () => Promise<ApiResponse<T>>
  ): Promise<void> {
    if (this.inFlightRequests.has(cacheKey)) {
      return
    }

    const revalPromise = (async () => {
      try {
        if (fetcher) {
          const result = await fetcher()
          if (result.success && result.data !== undefined) {
            this.cache.set(cacheKey, result.data, ttlMs)
          }
          return
        }

        const headers: Record<string, string> = { Accept: 'application/json' }
        if (etag) {
          headers['If-None-Match'] = etag
        }

        const res = await fetch(url, { headers })
        if (res.status === 304) {
          // Edge 304 Not Modified: Touch cache timestamp
          const cached = this.cache.get<T>(cacheKey)
          if (cached) {
            this.cache.set(cacheKey, cached.data, ttlMs, etag)
          }
          return
        }

        if (res.ok) {
          const newEtag = res.headers.get('ETag') || undefined
          const result = (await res.json()) as ApiResponse<T>
          if (result.success && result.data !== undefined) {
            this.cache.set(cacheKey, result.data, ttlMs, newEtag)
          }
        }
      } catch (err) {
        console.warn('Background revalidation failed:', err)
      } finally {
        this.inFlightRequests.delete(cacheKey)
      }
    })()

    this.inFlightRequests.set(cacheKey, revalPromise)
  }

  /**
   * Batch query for resolving multiple keys in 1 request
   */
  public async batchQuery(keys: string[]): Promise<Record<string, unknown>> {
    const payload: BridgeBatchQueryRequest = { keys }

    const res = await fetch('/api/bridge/batch-query', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })

    if (!res.ok) {
      throw new Error(`Batch query failed: ${res.statusText}`)
    }

    const json = (await res.json()) as ApiResponse<BridgeBatchQueryResponse>
    if (!json.success || !json.data) {
      throw new Error(json.error || 'Batch query rejected')
    }

    return json.data.results
  }

  /**
   * Enqueue a mutation for debounced batch flushing
   */
  public mutate<T>(type: Parameters<BridgeMutationQueue['enqueue']>[0], payload: T, immediate = false): void {
    this.queue.enqueue(type, payload, immediate)
  }

  /**
   * Manually trigger a flush
   */
  public async flush(): Promise<void> {
    await this.queue.flush()
  }
}

export const bridgeClient = new BridgeClient()
