import React, { useState, useEffect, useCallback } from 'react'
import {
  Activity,
  AlertCircle,
  AlertTriangle,
  Check,
  ChevronDown,
  ChevronUp,
  Cloud,
  CloudOff,
  Copy,
  ExternalLink,
  RefreshCw,
  Share2,
  Trash2,
  X,
  Zap
} from 'lucide-react'
import { useBridge } from '../../context/BridgeContext'
import { useI18n } from '../../i18n/I18nContext'
import { bridgeCache } from '../../bridge/cacheManager'
import type { BridgeErrorInfo } from '../../shared'
import './BridgeInspectorModal.css'

export const BridgeInspectorModal: React.FC = () => {
  const {
    isInspectorOpen,
    closeInspector,
    status,
    pendingCount,
    savedRequestsCount,
    errors,
    flush,
    clearErrors,
    generateReport,
    uploadToPastebin,
    diagnostics
  } = useBridge()

  const { t } = useI18n()
  const [expandedErrorId, setExpandedErrorId] = useState<string | null>(null)
  const [isFlushing, setIsFlushing] = useState<boolean>(false)
  const [isCopiedReport, setIsCopiedReport] = useState<boolean>(false)
  const [isSharing, setIsSharing] = useState<boolean>(false)
  const [shareUrl, setShareUrl] = useState<string | null>(null)
  const [shareMessage, setShareMessage] = useState<string | null>(null)

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isInspectorOpen) {
        closeInspector()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isInspectorOpen, closeInspector])

  const handleForceSync = useCallback(async () => {
    setIsFlushing(true)
    try {
      await flush()
    } finally {
      setIsFlushing(false)
    }
  }, [flush])

  const handleCopyReport = useCallback(async () => {
    const report = generateReport()
    const markdown = diagnostics.formatMarkdownReport(report)

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(markdown)
      } else {
        const textArea = document.createElement('textarea')
        textArea.value = markdown
        document.body.appendChild(textArea)
        textArea.select()
        document.execCommand('copy')
        document.body.removeChild(textArea)
      }

      setIsCopiedReport(true)
      setTimeout(() => setIsCopiedReport(false), 3000)
    } catch (err) {
      console.error('Failed to copy report:', err)
    }
  }, [generateReport, diagnostics])

  const handleSharePastebin = useCallback(async () => {
    setIsSharing(true)
    setShareUrl(null)
    setShareMessage(null)

    try {
      const res = await uploadToPastebin()
      if (res.success && res.url) {
        setShareUrl(res.url)
        setShareMessage(t('bridge.shareSuccess'))

        // Auto copy URL
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(res.url)
        }
      } else {
        setShareMessage(res.error || 'Failed to upload pastebin')
      }
    } catch {
      setShareMessage('Failed to share diagnostics')
    } finally {
      setIsSharing(false)
    }
  }, [uploadToPastebin, t])

  const handleClearCache = useCallback(() => {
    bridgeCache.clear()
    handleForceSync()
  }, [handleForceSync])

  if (!isInspectorOpen) {
    return null
  }

  const getExplanationBanner = () => {
    switch (status) {
      case 'offline':
        return {
          icon: <CloudOff className="bridge-metric-value--blue" size={20} />,
          text: t('bridge.plainExplOffline'),
          bannerClass: 'bridge-explanation-banner--offline'
        }
      case 'error':
        return {
          icon: <AlertCircle className="bridge-metric-value--red" size={20} />,
          text: t('bridge.plainExplError'),
          bannerClass: 'bridge-explanation-banner--error'
        }
      case 'saving':
        return {
          icon: <RefreshCw className="bridge-metric-value--yellow" size={20} />,
          text: t('bridge.plainExplSaving'),
          bannerClass: 'bridge-explanation-banner--saving'
        }
      case 'synced':
      case 'idle':
      default:
        return {
          icon: <Check className="bridge-metric-value--green" size={20} />,
          text: t('bridge.plainExplSynced'),
          bannerClass: 'bridge-explanation-banner--healthy'
        }
    }
  }

  const { icon: bannerIcon, text: bannerText, bannerClass } = getExplanationBanner()
  const isOnline = typeof navigator !== 'undefined' && typeof navigator.onLine === 'boolean' ? navigator.onLine : true

  return (
    <div className="bridge-modal-backdrop" onClick={closeInspector} role="presentation">
      <div
        className="bridge-modal-content"
        role="dialog"
        aria-modal="true"
        aria-labelledby="bridge-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bridge-modal-header">
          <div className="bridge-modal-title-group">
            <div className="bridge-modal-icon-badge">
              <Activity size={20} />
            </div>
            <div>
              <h2 id="bridge-modal-title" className="bridge-modal-title">
                {t('bridge.inspectorTitle')}
              </h2>
              <p className="bridge-modal-subtitle">{t('bridge.inspectorSubtitle')}</p>
            </div>
          </div>

          <button
            type="button"
            className="bridge-modal-close-btn"
            onClick={closeInspector}
            aria-label={t('common.close')}
            title={t('common.close')}
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="bridge-modal-body">
          {/* Natural Language Status Banner */}
          <div className={`bridge-explanation-banner ${bannerClass}`}>
            {bannerIcon}
            <div className="bridge-explanation-text">{bannerText}</div>
          </div>

          {/* Metrics Grid */}
          <div className="bridge-metrics-grid">
            <div className="bridge-metric-card">
              <span className="bridge-metric-label">{t('bridge.systemHealth')}</span>
              <span
                className={`bridge-metric-value ${
                  status === 'error'
                    ? 'bridge-metric-value--red'
                    : status === 'offline'
                      ? 'bridge-metric-value--blue'
                      : status === 'saving'
                        ? 'bridge-metric-value--yellow'
                        : 'bridge-metric-value--green'
                }`}
              >
                {status === 'error'
                  ? t('bridge.errorStatus')
                  : status === 'offline'
                    ? t('bridge.offlineStatus')
                    : status === 'saving'
                      ? t('bridge.saving')
                      : t('bridge.healthy')}
              </span>
            </div>

            <div className="bridge-metric-card">
              <span className="bridge-metric-label">{t('bridge.pendingQueue')}</span>
              <span className="bridge-metric-value">
                <Cloud size={16} />
                {t('bridge.pendingMutations', { count: pendingCount })}
              </span>
            </div>

            <div className="bridge-metric-card">
              <span className="bridge-metric-label">{t('bridge.savedQuota')}</span>
              <span className="bridge-metric-value bridge-metric-value--green">
                <Zap size={16} />+{savedRequestsCount}
              </span>
            </div>

            <div className="bridge-metric-card">
              <span className="bridge-metric-label">{t('bridge.cachedEntries')}</span>
              <span className="bridge-metric-value">{bridgeCache.getKeysCount()}</span>
            </div>
          </div>

          {/* Recent Errors Section */}
          <div className="bridge-errors-section">
            <div className="bridge-errors-header">
              <h3 className="bridge-errors-title">
                {t('bridge.recentErrorsTitle', { count: errors.length })}
              </h3>
              {errors.length > 0 && (
                <button type="button" className="bridge-clear-errors-btn" onClick={clearErrors}>
                  {t('bridge.clearErrors')}
                </button>
              )}
            </div>

            {errors.length === 0 ? (
              <div className="bridge-errors-empty">
                <Check size={18} className="bridge-metric-value--green" />
                <span>{t('bridge.noErrorsRecorded')}</span>
              </div>
            ) : (
              errors.map((err: BridgeErrorInfo) => {
                const isExpanded = expandedErrorId === err.id
                return (
                  <div key={err.id} className="bridge-error-card">
                    <div
                      className="bridge-error-summary"
                      onClick={() => setExpandedErrorId(isExpanded ? null : err.id)}
                    >
                      <div className="bridge-error-meta">
                        <span className={`bridge-cat-badge bridge-cat-badge--${err.category}`}>
                          {err.category}
                        </span>
                        <span className="bridge-error-code">{err.code}</span>
                        <span className="bridge-error-time">
                          {new Date(err.timestamp).toLocaleTimeString()}
                        </span>
                      </div>
                      {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </div>

                    {isExpanded && (
                      <div className="bridge-error-detail">
                        <div className="bridge-error-message-text">
                          {t(err.userMessageKey as any) || err.message}
                        </div>
                        {err.context && Object.keys(err.context).length > 0 && (
                          <div style={{ fontSize: '0.78rem', opacity: 0.8 }}>
                            <strong>{t('bridge.context')}: </strong>
                            <code>{JSON.stringify(err.context)}</code>
                          </div>
                        )}
                        {err.stack && (
                          <div>
                            <div
                              style={{
                                fontSize: '0.75rem',
                                fontWeight: 600,
                                marginBottom: '0.25rem'
                              }}
                            >
                              {t('bridge.stackTrace')}
                            </div>
                            <pre className="bridge-stack-box">{err.stack}</pre>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )
              })
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="bridge-modal-footer">
          <div className="bridge-modal-actions-left">
            <button
              type="button"
              className={`bridge-btn ${isCopiedReport ? 'bridge-btn--success' : 'bridge-btn--secondary'} spring-tactile`}
              onClick={handleCopyReport}
            >
              {isCopiedReport ? <Check size={14} /> : <Copy size={14} />}
              {isCopiedReport ? t('bridge.copyReportSuccess') : t('bridge.copyReport')}
            </button>

            <button
              type="button"
              className="bridge-btn bridge-btn--secondary spring-tactile"
              onClick={handleSharePastebin}
              disabled={isSharing || !isOnline}
            >
              <Share2 size={14} />
              {isSharing ? t('bridge.sharingPastebin') : t('bridge.sharePastebin')}
            </button>

            {shareUrl && (
              <a
                href={shareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bridge-btn bridge-btn--success spring-tactile"
                style={{ textDecoration: 'none' }}
              >
                <ExternalLink size={14} />
                {t('bridge.viewSharedLink')}
              </a>
            )}
          </div>

          <div className="bridge-modal-actions-right">
            <button
              type="button"
              className="bridge-btn bridge-btn--secondary spring-tactile"
              onClick={handleClearCache}
              title={t('bridge.clearCache')}
            >
              <Trash2 size={14} />
              {t('bridge.clearCache')}
            </button>

            <button
              type="button"
              className="bridge-btn bridge-btn--primary spring-tactile"
              onClick={handleForceSync}
              disabled={isFlushing}
            >
              <RefreshCw className={isFlushing ? 'sync-badge-icon--spinning' : ''} size={14} />
              {t('bridge.forceSync')}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
