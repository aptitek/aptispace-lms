import type {
  BridgeMutation,
  BridgeBatchSyncRequest,
  BridgeBatchSyncResult,
  ApiResponse,
  BridgeSyncStatus
} from '../../shared'

const QUEUE_STORAGE_KEY = 'aptispace_bridge_mutation_queue'
const DEBOUNCE_MS = 1500

export class BridgeMutationQueue {
  private queue: BridgeMutation[] = []
  private debounceTimer: ReturnType<typeof setTimeout> | null = null
  private status: BridgeSyncStatus = 'idle'
  private listeners = new Set<(status: BridgeSyncStatus) => void>()
  private isOnline: boolean =
    typeof navigator !== 'undefined' && typeof navigator.onLine === 'boolean'
      ? navigator.onLine
      : true

  constructor() {
    this.loadFromStorage()
    this.setupNetworkListeners()
  }

  private setupNetworkListeners(): void {
    if (typeof window !== 'undefined') {
      window.addEventListener('online', () => {
        this.isOnline = true
        if (this.queue.length > 0) {
          this.flush()
        } else {
          this.setStatus('idle')
        }
      })

      window.addEventListener('offline', () => {
        this.isOnline = false
        if (this.queue.length > 0) {
          this.setStatus('offline')
        }
      })

      // Flush when user leaves the page or blurs tab to avoid data loss
      window.addEventListener('beforeunload', () => {
        if (this.queue.length > 0) {
          this.flush(true)
        }
      })
    }
  }

  private loadFromStorage(): void {
    try {
      const stored = localStorage.getItem(QUEUE_STORAGE_KEY)
      if (stored) {
        this.queue = JSON.parse(stored)
      }
    } catch {
      this.queue = []
    }
  }

  private saveToStorage(): void {
    try {
      localStorage.setItem(QUEUE_STORAGE_KEY, JSON.stringify(this.queue))
    } catch {
      // Storage quota or disabled
    }
  }

  public getStatus(): BridgeSyncStatus {
    return this.status
  }

  public getPendingCount(): number {
    return this.queue.length
  }

  public subscribe(callback: (status: BridgeSyncStatus) => void): () => void {
    this.listeners.add(callback)
    callback(this.status)
    return () => this.listeners.delete(callback)
  }

  private setStatus(newStatus: BridgeSyncStatus): void {
    this.status = newStatus
    this.listeners.forEach((cb) => cb(newStatus))
  }

  /**
   * Push a mutation to the queue. Replaces any existing mutation with the same type if applicable.
   */
  public enqueue<T>(type: BridgeMutation['type'], payload: T, immediate: boolean = false): void {
    const existingIndex = this.queue.findIndex((m) => m.type === type)
    const newMutation: BridgeMutation<T> = {
      id: crypto.randomUUID ? crypto.randomUUID() : `mut-${Date.now()}-${Math.random()}`,
      type,
      payload,
      timestamp: Date.now()
    }

    if (existingIndex >= 0) {
      // Replace with latest payload
      this.queue[existingIndex] = newMutation as BridgeMutation<unknown>
    } else {
      this.queue.push(newMutation as BridgeMutation<unknown>)
    }

    this.saveToStorage()

    if (!this.isOnline) {
      this.setStatus('offline')
      return
    }

    this.setStatus('saving')

    if (immediate) {
      console.debug(
        `%c[Bridge:Mutation:Immediate]%c Enqueued & flushing ${type}`,
        'color: #ec4899; font-weight: bold;',
        'color: inherit;',
        payload
      )
      this.flush()
    } else {
      console.debug(
        `%c[Bridge:Mutation:Debounced]%c Enqueued ${type} (Flushing in ${DEBOUNCE_MS}ms...)`,
        'color: #ec4899; font-weight: bold;',
        'color: inherit;',
        payload
      )
      if (this.debounceTimer) {
        clearTimeout(this.debounceTimer)
      }
      this.debounceTimer = setTimeout(() => {
        this.flush()
      }, DEBOUNCE_MS)
    }
  }

  /**
   * Flushes all pending mutations in a single batch request to /api/bridge/sync
   */
  public async flush(isBeacon: boolean = false): Promise<void> {
    if (this.debounceTimer) {
      clearTimeout(this.debounceTimer)
      this.debounceTimer = null
    }

    if (this.queue.length === 0) {
      this.setStatus('idle')
      return
    }

    if (!this.isOnline) {
      this.setStatus('offline')
      return
    }

    const payload: BridgeBatchSyncRequest = {
      mutations: [...this.queue],
      clientTimestamp: Date.now()
    }

    console.debug(
      `%c[Bridge:Sync:Flush]%c Sending batch with ${payload.mutations.length} mutations to /api/bridge/sync`,
      'color: #f59e0b; font-weight: bold;',
      'color: inherit;',
      payload.mutations
    )

    // Use sendBeacon on page unload if available
    if (isBeacon && typeof navigator !== 'undefined' && navigator.sendBeacon) {
      try {
        const blob = new Blob([JSON.stringify(payload)], { type: 'application/json' })
        navigator.sendBeacon('/api/bridge/sync', blob)
        this.queue = []
        this.saveToStorage()
        return
      } catch {
        // Fallback to fetch
      }
    }

    this.setStatus('saving')

    try {
      const res = await fetch('/api/bridge/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })

      if (!res.ok) {
        throw new Error(`Sync failed with HTTP ${res.status}`)
      }

      const json = (await res.json()) as ApiResponse<BridgeBatchSyncResult>
      if (!json.success || !json.data) {
        throw new Error(json.error || 'Server sync rejected')
      }

      const { processedIds } = json.data
      console.debug(
        `%c[Bridge:Sync:Success]%c Server acknowledged ${processedIds.length} mutations`,
        'color: #4ade80; font-weight: bold;',
        'color: inherit;',
        json.data
      )
      this.queue = this.queue.filter((m) => !processedIds.includes(m.id))
      this.saveToStorage()

      this.setStatus(this.queue.length > 0 ? 'saving' : 'synced')

      // Auto transition from 'synced' to 'idle' after 2.5s for clean UI feedback
      if (this.queue.length === 0) {
        setTimeout(() => {
          if (this.status === 'synced') {
            this.setStatus('idle')
          }
        }, 2500)
      }
    } catch (err) {
      console.warn('Bridge sync attempt failed:', err)
      this.setStatus(this.isOnline ? 'error' : 'offline')
    }
  }
}

export const bridgeMutationQueue = new BridgeMutationQueue()
