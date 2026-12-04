import { createTraceId } from "../id/uuidv7";

export const APP_ERROR_CODES = [
  "VALIDATION_FAILED",
  "AUTH_INVALID_CREDENTIALS",
  "AUTH_UNAUTHORIZED",
  "AUTH_FORBIDDEN",
  "AUTH_RATE_LIMITED",
  "AUTH_CSRF_REJECTED",
  "NETWORK_OFFLINE",
  "NETWORK_TIMEOUT",
  "STORAGE_NOT_FOUND",
  "STORAGE_INVALID_ASSET",
  "TELEMETRY_BATCH_INVALID",
  "INTERNAL_UNEXPECTED",
] as const;

export type AppErrorCode = (typeof APP_ERROR_CODES)[number];

export const ERROR_SEVERITIES = ["info", "warning", "error", "fatal"] as const;
export type ErrorSeverityLevel = (typeof ERROR_SEVERITIES)[number];

export type ErrorContextScalar = string | number | boolean;
export type ErrorContextMap = Readonly<Record<string, ErrorContextScalar>>;

export interface AppError {
  readonly code: AppErrorCode;
  readonly i18nKey: string;
  readonly severity: ErrorSeverityLevel;
  readonly recoverable: boolean;
  readonly traceId: string;
  readonly timestamp: number;
  readonly context?: ErrorContextMap;
}

export interface CreateAppErrorInput {
  readonly code: AppErrorCode;
  readonly i18nKey?: string;
  readonly severity?: ErrorSeverityLevel;
  readonly recoverable?: boolean;
  readonly traceId?: string;
  readonly timestamp?: number;
  readonly context?: ErrorContextMap;
}

const DEFAULT_I18N_KEYS: Readonly<Record<AppErrorCode, string>> = {
  VALIDATION_FAILED: "errors.validation_failed",
  AUTH_INVALID_CREDENTIALS: "errors.auth_invalid_credentials",
  AUTH_UNAUTHORIZED: "errors.auth_unauthorized",
  AUTH_FORBIDDEN: "errors.auth_forbidden",
  AUTH_RATE_LIMITED: "errors.auth_rate_limited",
  AUTH_CSRF_REJECTED: "errors.auth_csrf_rejected",
  NETWORK_OFFLINE: "errors.network_offline",
  NETWORK_TIMEOUT: "errors.network_timeout",
  STORAGE_NOT_FOUND: "errors.storage_not_found",
  STORAGE_INVALID_ASSET: "errors.storage_invalid_asset",
  TELEMETRY_BATCH_INVALID: "errors.telemetry_batch_invalid",
  INTERNAL_UNEXPECTED: "errors.internal_unexpected",
};

function defaultSeverityFor(code: AppErrorCode): ErrorSeverityLevel {
  if (code === "INTERNAL_UNEXPECTED") return "fatal";
  if (code === "NETWORK_OFFLINE" || code === "NETWORK_TIMEOUT") return "warning";
  return "error";
}

function defaultRecoverableFor(code: AppErrorCode): boolean {
  return code !== "INTERNAL_UNEXPECTED" && code !== "AUTH_FORBIDDEN";
}

export function createAppError(input: CreateAppErrorInput): AppError {
  const timestamp = input.timestamp ?? Date.now();
  const base: AppError = {
    code: input.code,
    i18nKey: input.i18nKey ?? DEFAULT_I18N_KEYS[input.code],
    severity: input.severity ?? defaultSeverityFor(input.code),
    recoverable: input.recoverable ?? defaultRecoverableFor(input.code),
    traceId: input.traceId ?? createTraceId(timestamp),
    timestamp,
  };
  if (input.context !== undefined) {
    return { ...base, context: input.context };
  }
  return base;
}

const HTTP_STATUS_BY_CODE: Readonly<Record<AppErrorCode, number>> = {
  VALIDATION_FAILED: 400,
  STORAGE_INVALID_ASSET: 400,
  TELEMETRY_BATCH_INVALID: 400,
  AUTH_INVALID_CREDENTIALS: 401,
  AUTH_UNAUTHORIZED: 401,
  AUTH_FORBIDDEN: 403,
  AUTH_CSRF_REJECTED: 403,
  STORAGE_NOT_FOUND: 404,
  AUTH_RATE_LIMITED: 429,
  NETWORK_OFFLINE: 503,
  NETWORK_TIMEOUT: 503,
  INTERNAL_UNEXPECTED: 500,
};

export function httpStatusForErrorCode(code: AppErrorCode): number {
  return HTTP_STATUS_BY_CODE[code];
}

export type Result<T, E = AppError> =
  | { readonly ok: true; readonly data: T }
  | { readonly ok: false; readonly error: E };

export function ok<T>(data: T): Result<T, never> {
  return { ok: true, data };
}

export function err<E = AppError>(error: E): Result<never, E> {
  return { ok: false, error };
}
