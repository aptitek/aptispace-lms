import React from 'react'
import { Cloud, CloudOff, RefreshCw, AlertCircle } from 'lucide-react'
import { useBridgeStatus } from '../../context/BridgeContext'
import { useI18n } from '../../i18n/I18nContext'
import './SyncStatusBadge.css'

export interface SyncStatusBadgeProps {
  className?: string
  showQuotaSavings?: boolean
}

export const SyncStatusBadge: React.FC<SyncStatusBadgeProps> = ({
  className = '',
  showQuotaSavings = true
}) => {
  const { status, savedRequestsCount, errors, openInspector } = useBridgeStatus()
  const { t } = useI18n()

  const getStatusConfig = () => {
    switch (status) {
      case 'saving':
        return {
          icon: <RefreshCw className="sync-badge-icon sync-badge-icon--spinning" size={18} />,
          text: t('bridge.saving'),
          statusClass: 'sync-badge--saving'
        }
      case 'synced':
        return {
          icon: <Cloud className="sync-badge-icon" size={18} />,
          text: t('bridge.synced'),
          statusClass: 'sync-badge--synced'
        }
      case 'offline':
        return {
          icon: <CloudOff className="sync-badge-icon" size={18} />,
          text: t('bridge.offline'),
          statusClass: 'sync-badge--offline'
        }
      case 'error':
        return {
          icon: <AlertCircle className="sync-badge-icon" size={18} />,
          text: t('bridge.error'),
          statusClass: 'sync-badge--error'
        }
      case 'idle':
      default:
        return {
          icon: <Cloud className="sync-badge-icon" size={18} />,
          text: t('bridge.synced'),
          statusClass: 'sync-badge--idle'
        }
    }
  }

  const { icon, text, statusClass } = getStatusConfig()

  const tooltipText =
    savedRequestsCount > 0
      ? `${text} (${t('bridge.quotaSaved', { count: savedRequestsCount })}) — ${t('bridge.openInspector')}`
      : `${text} — ${t('bridge.openInspector')}`

  return (
    <button
      type="button"
      className={`sync-badge-container ${statusClass} ${errors.length > 0 && status === 'error' ? 'sync-badge--pulsing' : ''} ${className} spring-tactile`}
      role="status"
      aria-live="polite"
      aria-label={tooltipText}
      onClick={openInspector}
      title={tooltipText}
    >
      <div className="sync-badge-indicator">
        {icon}
      </div>

      {showQuotaSavings && savedRequestsCount > 0 && (
        <span
          className="sync-badge-savings-dot"
          aria-hidden="true"
        />
      )}
    </button>
  )
}
