import React, { createContext, useContext, useState, useCallback, useMemo } from 'react'

export type ToastType = 'error' | 'warning' | 'info' | 'success'

export interface ToastItem {
  id: string
  type: ToastType
  title?: string
  message: string
  actionLabel?: string
  onAction?: () => void
  duration?: number
  timestamp: number
}

export interface ToastInput {
  type?: ToastType
  title?: string
  message: string
  actionLabel?: string
  onAction?: () => void
  duration?: number
}

interface ToastContextValue {
  toasts: ToastItem[]
  showToast: (input: ToastInput) => string
  dismissToast: (id: string) => void
  clearAllToasts: () => void
}

const ToastContext = createContext<ToastContextValue | undefined>(undefined)

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastItem[]>([])

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const clearAllToasts = useCallback(() => {
    setToasts([])
  }, [])

  const showToast = useCallback(
    (input: ToastInput): string => {
      const id = `toast_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`
      const duration = input.duration ?? (input.type === 'error' ? 8000 : 5000)

      const newToast: ToastItem = {
        id,
        type: input.type || 'info',
        title: input.title,
        message: input.message,
        actionLabel: input.actionLabel,
        onAction: input.onAction,
        duration,
        timestamp: Date.now()
      }

      setToasts((prev) => [newToast, ...prev.slice(0, 4)]) // Max 5 toasts visible simultaneously

      if (duration > 0) {
        setTimeout(() => {
          dismissToast(id)
        }, duration)
      }

      return id
    },
    [dismissToast]
  )

  const value = useMemo(
    () => ({
      toasts,
      showToast,
      dismissToast,
      clearAllToasts
    }),
    [toasts, showToast, dismissToast, clearAllToasts]
  )

  return <ToastContext.Provider value={value}>{children}</ToastContext.Provider>
}

export const useToast = (): ToastContextValue => {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider')
  }
  return context
}
