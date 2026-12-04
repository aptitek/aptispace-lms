import {
  MAX_BREADCRUMBS_PER_EVENT,
  type BreadcrumbKind,
  type TelemetryBreadcrumb,
} from "../../core/contracts/telemetry";

const EMAIL_SCRUB = /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi;
const QUERY_SCRUB = /\?[^\s#]*/g;
const SECRET_SCRUB = /\b(?:bearer\s+)?[a-z0-9_-]{24,}\b/gi;

export function sanitizeBreadcrumbLabel(rawLabel: string): string {
  const cleaned = rawLabel
    .trim()
    .replace(QUERY_SCRUB, "")
    .replace(EMAIL_SCRUB, "[redacted-email]")
    .replace(SECRET_SCRUB, "[redacted-token]")
    .slice(0, 160);
  return cleaned.length > 0 ? cleaned : "anonymous_event";
}

export class BreadcrumbRingBuffer {
  private readonly items: TelemetryBreadcrumb[] = [];
  private readonly capacity: number;

  constructor(capacity = MAX_BREADCRUMBS_PER_EVENT) {
    this.capacity = Math.max(1, Math.min(MAX_BREADCRUMBS_PER_EVENT, capacity));
  }

  push(kind: BreadcrumbKind, rawLabel: string, timestamp = Date.now()): void {
    const entry: TelemetryBreadcrumb = {
      kind,
      label: sanitizeBreadcrumbLabel(rawLabel),
      timestamp,
    };
    if (this.items.length >= this.capacity) {
      this.items.shift();
    }
    this.items.push(entry);
  }

  snapshot(): TelemetryBreadcrumb[] {
    return [...this.items];
  }

  clear(): void {
    this.items.length = 0;
  }
}
