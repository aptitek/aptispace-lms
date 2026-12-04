import type { TFunction } from "i18next";
import type { AppErrorCode } from "../../core/errors/app-error";

export function translateAppErrorCode(
  t: TFunction,
  code: AppErrorCode,
): string {
  const messages: Readonly<Record<AppErrorCode, string>> = {
    VALIDATION_FAILED: t("errors.validation_failed"),
    AUTH_INVALID_CREDENTIALS: t("errors.auth_invalid_credentials"),
    AUTH_UNAUTHORIZED: t("errors.auth_unauthorized"),
    AUTH_FORBIDDEN: t("errors.auth_forbidden"),
    AUTH_RATE_LIMITED: t("errors.auth_rate_limited"),
    AUTH_CSRF_REJECTED: t("errors.auth_csrf_rejected"),
    NETWORK_OFFLINE: t("errors.network_offline"),
    NETWORK_TIMEOUT: t("errors.network_timeout"),
    STORAGE_NOT_FOUND: t("errors.storage_not_found"),
    STORAGE_INVALID_ASSET: t("errors.storage_invalid_asset"),
    TELEMETRY_BATCH_INVALID: t("errors.telemetry_batch_invalid"),
    INTERNAL_UNEXPECTED: t("errors.internal_unexpected"),
  };
  return messages[code];
}
