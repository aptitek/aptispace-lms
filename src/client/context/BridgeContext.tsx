import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import type { BridgeSyncStatus, BridgeErrorInfo, BridgeDiagnosticReport } from '../../shared'
import { bridgeClient, BridgeClient, type BridgeQueryOptions } from '../bridge/bridgeClient'
import { bridgeMutationQueue } from '../bridge/mutationQueue'
import { bridgeDiagnostics, BridgeDiagnosticsManager } from '../bridge/bridgeDiagnostics'
import { useToast } from './ToastContext'
import { useI18n } from '../i18n/I18nContext'

interface BridgeContextType {
  client: BridgeClient
  status: BridgeSyncStatus
  pendingCount: number
  savedRequestsCount: number
  errors: BridgeErrorInfo[]
  isInspectorOpen: boolean
  openInspector: () => void
  closeInspector: () => void
  flush: () => Promise<void>
  clearErrors: () => void
  diagnostics: BridgeDiagnosticsManager
  generateReport: () => BridgeDiagnosticReport
  uploadToPastebin: (userNote?: string) => Promise<{ success: boolean; url?: string; dumpId?: string; isFallback?: boolean; error?: string }>
}

const BridgeContext = createContext<BridgeContextType | undefined>(undefined)

export const BridgeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [status, setStatus] = useState<BridgeSyncStatus>(bridgeMutationQueue.getStatus())
  const [pendingCount, setPendingCount] = useState<number>(bridgeMutationQueue.getPendingCount())
  const [savedRequestsCount, setSavedRequestsCount] = useState<number>(bridgeClient.getSavedRequestsCount())
  const [errors, setErrors] = useState<BridgeErrorInfo[]>(bridgeDiagnostics.getRecentErrors())
  const [isInspectorOpen, setIsInspectorOpen] = useState<boolean>(false)

  const { showToast } = useToast()
  const { t } = useI18n()

  const openInspector = useCallback(() => setIsInspectorOpen(true), [])
  const closeInspector = useCallback(() => setIsInspectorOpen(false), [])

  const clearErrors = useCallback(() => {
    bridgeDiagnostics.clearErrors()
    setErrors([])
  }, [])

  useEffect(() => {
    const unsubQueue = bridgeMutationQueue.subscribe((newStatus) => {
      setStatus(newStatus)
      setPendingCount(bridgeMutationQueue.getPendingCount())
      setSavedRequestsCount(bridgeClient.getSavedRequestsCount())
    })

    const unsubDiagnostics = bridgeDiagnostics.subscribe((event) => {
      if (event.type === 'error' && event.error) {
        setErrors(bridgeDiagnostics.getRecentErrors())
        
        // Show approachable natural language toast notification
        const userMsg = t(event.error.userMessageKey as any) || event.error.message
        const userAction = event.error.userActionKey ? t(event.error.userActionKey as any) : undefined

        showToast({
          type: 'error',
          title: t('toast.errorOccurred'),
          message: `${userMsg}${userAction ? ` (${userAction})` : ''}`,
          actionLabel: t('toast.viewDetails'),
          onAction: () => openInspector(),
          duration: 9000
        })
      }
    })

    return () => {
      unsubQueue()
      unsubDiagnostics()
    }
  }, [t, showToast, openInspector])

  const flush = useCallback(async () => {
    await bridgeClient.flush()
    setSavedRequestsCount(bridgeClient.getSavedRequestsCount())
  }, [])

  const generateReport = useCallback(() => {
    return bridgeDiagnostics.generateReport(savedRequestsCount)
  }, [savedRequestsCount])

  const uploadToPastebin = useCallback(
    async (userNote?: string) => {
      const report = bridgeDiagnostics.generateReport(savedRequestsCount)
      return bridgeDiagnostics.uploadToPastebin(report, userNote)
    },
    [savedRequestsCount]
  )

  return (
    <BridgeContext.Provider
      value={{
        client: bridgeClient,
        status,
        pendingCount,
        savedRequestsCount,
        errors,
        isInspectorOpen,
        openInspector,
        closeInspector,
        flush,
        clearErrors,
        diagnostics: bridgeDiagnostics,
        generateReport,
        uploadToPastebin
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
  const {
    status,
    pendingCount,
    savedRequestsCount,
    errors,
    isInspectorOpen,
    openInspector,
    closeInspector,
    flush,
    clearErrors,
    generateReport,
    uploadToPastebin
  } = useBridge()
  return {
    status,
    pendingCount,
    savedRequestsCount,
    errors,
    isInspectorOpen,
    openInspector,
    closeInspector,
    flush,
    clearErrors,
    generateReport,
    uploadToPastebin
  }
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
