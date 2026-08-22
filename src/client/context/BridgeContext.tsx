import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import type { BridgeSyncStatus } from '../../shared'
import { bridgeClient, BridgeClient, type BridgeQueryOptions } from '../bridge/bridgeClient'
import { bridgeMutationQueue } from '../bridge/mutationQueue'

interface BridgeContextType {
  client: BridgeClient
  status: BridgeSyncStatus
  pendingCount: number
  savedRequestsCount: number
  flush: () => Promise<void>
}

const BridgeContext = createContext<BridgeContextType | undefined>(undefined)

export const BridgeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [status, setStatus] = useState<BridgeSyncStatus>(bridgeMutationQueue.getStatus())
  const [pendingCount, setPendingCount] = useState<number>(bridgeMutationQueue.getPendingCount())
  const [savedRequestsCount, setSavedRequestsCount] = useState<number>(bridgeClient.getSavedRequestsCount())

  useEffect(() => {
    const unsubscribe = bridgeMutationQueue.subscribe((newStatus) => {
      setStatus(newStatus)
      setPendingCount(bridgeMutationQueue.getPendingCount())
      setSavedRequestsCount(bridgeClient.getSavedRequestsCount())
    })
    return unsubscribe
  }, [])

  const flush = useCallback(async () => {
    await bridgeClient.flush()
    setSavedRequestsCount(bridgeClient.getSavedRequestsCount())
  }, [])

  return (
    <BridgeContext.Provider
      value={{
        client: bridgeClient,
        status,
        pendingCount,
        savedRequestsCount,
        flush
      }}
    >
      {children}
    </BridgeContext.Provider>
  )
}

export const useBridge = () => {
  const context = useContext(BridgeContext)
  if (!context) {
    throw new Error('useBridge must be used within a BridgeProvider')
  }
  return context
}

export const useBridgeStatus = () => {
  const { status, pendingCount, savedRequestsCount, flush } = useBridge()
  return { status, pendingCount, savedRequestsCount, flush }
}

export function useBridgeQuery<T>(
  url: string,
  fetcher?: () => Promise<{ success: boolean; data?: T; error?: string }>,
  options?: BridgeQueryOptions
) {
  const { client } = useBridge()
  const [data, setData] = useState<T | null>(null)
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [error, setError] = useState<Error | null>(null)

  const executeQuery = useCallback(
    async (force = false) => {
      setIsLoading(true)
      setError(null)
      try {
        const result = await client.query<T>(url, fetcher as any, {
          ...options,
          forceRefresh: force
        })
        setData(result)
      } catch (err) {
        setError(err instanceof Error ? err : new Error('Query error'))
      } finally {
        setIsLoading(false)
      }
    },
    [client, url, fetcher, options]
  )

  useEffect(() => {
    executeQuery()
  }, [executeQuery])

  return { data, isLoading, error, refetch: () => executeQuery(true) }
}

export function useBridgeMutation<T>(type: Parameters<BridgeClient['mutate']>[0]) {
  const { client } = useBridge()

  const mutate = useCallback(
    (payload: T, immediate = false) => {
      client.mutate(type, payload, immediate)
    },
    [client, type]
  )

  return { mutate }
}
