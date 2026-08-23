import type {
  BridgeDiagnosticReport,
  BridgeErrorInfo,
  BridgeSyncStatus,
  ApiResponse,
  BridgeDebugDumpResponse
} from '../../shared'
import { BridgeError } from './bridgeError'
import { bridgeCache } from './cacheManager'
import { bridgeMutationQueue } from './mutationQueue'

export type DiagnosticEventListener = (event: {
  type: 'error' | 'sync_status' | 'retry' | 'dump_created'
  error?: BridgeErrorInfo
  status?: BridgeSyncStatus
  data?: unknown
}) => void

export class BridgeDiagnosticsManager {
  private errorHistory: BridgeErrorInfo[] = []
  private maxHistorySize = 50
  private listeners = new Set<DiagnosticEventListener>()

  public subscribe(listener: DiagnosticEventListener): () => void {
    this.listeners.add(listener)
    return () => this.listeners.delete(listener)
  }

  private notify(event: Parameters<DiagnosticEventListener>[0]): void {
    this.listeners.forEach((listener) => {
      try {
        listener(event)
      } catch (e) {
        console.error('Error in diagnostics listener:', e)
      }
    })
  }

  /**
   * Log an error into the diagnostics ring buffer and notify listeners
   */
  public logError(error: unknown, context: Record<string, unknown> = {}): BridgeError {
    const bridgeErr = BridgeError.from(error, context)
    const errInfo = bridgeErr.toJSON()

    this.errorHistory.unshift(errInfo)
    if (this.errorHistory.length > this.maxHistorySize) {
      this.errorHistory.pop()
    }

    this.notify({ type: 'error', error: errInfo })
    return bridgeErr
  }

  public getRecentErrors(): BridgeErrorInfo[] {
    return [...this.errorHistory]
  }

  public clearErrors(): void {
    this.errorHistory = []
  }

  /**
   * Generates a complete sanitized system diagnostics report
   */
  public generateReport(savedRequestsCount = 0): BridgeDiagnosticReport {
    const isOnline = typeof navigator !== 'undefined' && typeof navigator.onLine === 'boolean' ? navigator.onLine : true
    const userAgent = typeof navigator !== 'undefined' ? navigator.userAgent : 'Node.js Test Environment'
    const language = typeof navigator !== 'undefined' ? navigator.language : 'en-US'
    const timezone = typeof Intl !== 'undefined' ? Intl.DateTimeFormat().resolvedOptions().timeZone : 'UTC'
    const viewport =
      typeof window !== 'undefined' ? `${window.innerWidth}x${window.innerHeight} (dpr ${window.devicePixelRatio || 1})` : 'headless'

    return {
      timestamp: new Date().toISOString(),
      status: bridgeMutationQueue.getStatus(),
      isOnline,
      pendingMutationsCount: bridgeMutationQueue.getPendingCount(),
      savedRequestsCount,
      cachedKeysCount: bridgeCache.getKeysCount(),
      recentErrors: this.getRecentErrors(),
      environment: {
        userAgent,
        viewport,
        language,
        timezone
      }
    }
  }

  /**
   * Formats diagnostics report as clean Markdown suitable for GitHub / Discord / Linear
   */
  public formatMarkdownReport(report: BridgeDiagnosticReport, userNote?: string): string {
    const lines: string[] = [
      '# 🛰️ AptiSpace LMS — Edge Bridge Diagnostic Report',
      `**Generated:** ${report.timestamp}`,
      `**Sync Status:** \`${report.status}\` | **Network:** ${report.isOnline ? '🟢 Online' : '🔴 Offline'}`,
      `**Pending Mutations in Queue:** ${report.pendingMutationsCount}`,
      `**Saved Worker Requests (Quota):** +${report.savedRequestsCount}`,
      `**Active Cache Keys:** ${report.cachedKeysCount}`,
      ''
    ]

    if (userNote) {
      lines.push('### 💬 User Context / Reproduction Steps', `> ${userNote}`, '')
    }

    lines.push(
      '### 💻 Client Environment',
      '| Property | Value |',
      '|---|---|',
      `| **Language** | \`${report.environment.language}\` |`,
      `| **Timezone** | \`${report.environment.timezone}\` |`,
      `| **Viewport** | \`${report.environment.viewport}\` |`,
      `| **User Agent** | \`${report.environment.userAgent}\` |`,
      ''
    )

    lines.push(`### ⚠️ Recent Error Log (${report.recentErrors.length} recorded)`)
    if (report.recentErrors.length === 0) {
      lines.push('*(No errors recorded in current session)*')
    } else {
      report.recentErrors.forEach((err, idx) => {
        lines.push(
          `#### ${idx + 1}. [${err.category.toUpperCase()}] ${err.code} — ${err.isoTimestamp}`,
          `- **Message:** \`${err.message}\``,
          err.status ? `- **HTTP Status:** \`${err.status}\`` : '',
          err.context ? `- **Context:** \`${JSON.stringify(err.context)}\`` : '',
          '```text',
          err.stack || 'No stack trace captured',
          '```',
          ''
        )
      })
    }

    return lines.filter(Boolean).join('\n')
  }

  /**
   * Uploads report to edge debug dump endpoint or fallback to dpaste.com API
   */
  public async uploadToPastebin(
    report: BridgeDiagnosticReport,
    userNote?: string
  ): Promise<{ success: boolean; url?: string; dumpId?: string; isFallback?: boolean; error?: string }> {
    // 1. Try first-party LMS Edge Dump endpoint
    try {
      const res = await fetch('/api/bridge/debug-dump', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ report, userNote })
      })

      if (res.ok) {
        const json = (await res.json()) as ApiResponse<BridgeDebugDumpResponse>
        if (json.success && json.data?.viewUrl) {
          return {
            success: true,
            url: json.data.viewUrl,
            dumpId: json.data.dumpId,
            isFallback: false
          }
        }
      }
    } catch {
      // Edge server may be unreachable
    }

    // 2. Fallback to public dpaste API if edge is unreachable and client is online
    if (report.isOnline) {
      try {
        const markdown = this.formatMarkdownReport(report, userNote)
        const params = new URLSearchParams()
        params.append('content', markdown)
        params.append('title', `AptiSpace LMS Bridge Diagnostics - ${new Date().toISOString()}`)
        params.append('syntax', 'markdown')
        params.append('expiry_days', '7')

        const dpasteRes = await fetch('https://dpaste.com/api/v2/', {
          method: 'POST',
          body: params
        })

        if (dpasteRes.ok) {
          const pasteUrl = (await dpasteRes.text()).trim()
          return {
            success: true,
            url: pasteUrl,
            isFallback: true
          }
        }
      } catch (err) {
        console.warn('Fallback pastebin upload failed:', err)
      }
    }

    return {
      success: false,
      error: 'Unable to upload dump to cloud. Please copy markdown report manually.'
    }
  }
}

export const bridgeDiagnostics = new BridgeDiagnosticsManager()
