import React from 'react'
import { AlertCircle, AlertTriangle, CheckCircle, Info, X } from 'lucide-react'
import { useToast, type ToastType } from '../../context/ToastContext'
import { useI18n } from '../../i18n/I18nContext'
import './ToastContainer.css'

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = useToast()
  const { t } = useI18n()

  if (toasts.length === 0) {
    return null
  }

  const getIcon = (type: ToastType) => {
    switch (type) {
      case 'error':
        return <AlertCircle className="toast-icon" size={18} />
      case 'warning':
        return <AlertTriangle className="toast-icon" size={18} />
      case 'success':
        return <CheckCircle className="toast-icon" size={18} />
      case 'info':
      default:
        return <Info className="toast-icon" size={18} />
    }
  }

  return (
    <div className="toast-container" role="region" aria-label="Notifications" aria-live="polite">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast-item toast-item--${toast.type}`} role="status">
          {getIcon(toast.type)}
          <div className="toast-content">
            {toast.title && <span className="toast-title">{toast.title}</span>}
            <span className="toast-message">{toast.message}</span>
            {toast.actionLabel && toast.onAction && (
              <button
                type="button"
                className="toast-action-btn spring-tactile"
                onClick={() => {
                  toast.onAction?.()
                  dismissToast(toast.id)
                }}
              >
                {toast.actionLabel}
              </button>
            )}
          </div>
          <button
            type="button"
            className="toast-dismiss-btn"
            onClick={() => dismissToast(toast.id)}
            aria-label={t('toast.dismiss')}
            title={t('toast.dismiss')}
          >
            <X size={15} />
          </button>
        </div>
      ))}
    </div>
  )
}
