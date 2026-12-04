import {
  createAppError,
  type AppError,
  type ErrorSeverityLevel,
} from "../../core/errors/app-error";
import { createTraceId } from "../../core/id/uuidv7";

interface StructuredServerLogEntry {
  readonly service: "aptispace-lms";
  readonly event: string;
  readonly severity: ErrorSeverityLevel;
  readonly traceId: string;
  readonly timestamp: number;
  readonly details: Readonly<Record<string, string | number | boolean | null>>;
}

export function emitStructuredServerLog(entry: StructuredServerLogEntry): string {
  const line = JSON.stringify(entry);
  if (entry.severity === "fatal" || entry.severity === "error") {
    console.error(line);
  } else {
    console.warn(line);
  }
  return line;
}

export function captureUnhandledServerError(
  caught: unknown,
  route: string,
  nowMs = Date.now(),
): AppError {
  const traceId = createTraceId(nowMs);
  const internalMessage =
    caught instanceof Error ? caught.message.slice(0, 300) : "non_error_thrown";

  emitStructuredServerLog({
    service: "aptispace-lms",
    event: "server.unhandled_exception",
    severity: "fatal",
    traceId,
    timestamp: nowMs,
    details: {
      route,
      internalMessage,
    },
  });

  return createAppError({
    code: "INTERNAL_UNEXPECTED",
    traceId,
    timestamp: nowMs,
  });
}
