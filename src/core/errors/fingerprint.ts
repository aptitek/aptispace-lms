const UUID_PATTERN =
  /\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b/gi;
const EMAIL_PATTERN = /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi;
const HEX_TOKEN_PATTERN = /\b[0-9a-f]{16,}\b/gi;
const NUMBER_PATTERN = /\d+(?:\.\d+)?/g;
const WHITESPACE_PATTERN = /\s+/g;

export function normalizeErrorMessage(rawMessage: string): string {
  return rawMessage
    .trim()
    .replace(EMAIL_PATTERN, "<email>")
    .replace(UUID_PATTERN, "<uuid>")
    .replace(HEX_TOKEN_PATTERN, "<hex>")
    .replace(NUMBER_PATTERN, "<n>")
    .replace(WHITESPACE_PATTERN, " ")
    .toLowerCase()
    .slice(0, 240);
}

export function normalizeRoutePath(rawRoute: string): string {
  const withoutQuery = rawRoute.split("?")[0]?.split("#")[0]?.trim() ?? "/";
  const prefixed = withoutQuery.startsWith("/") ? withoutQuery : `/${withoutQuery}`;
  return prefixed
    .replace(UUID_PATTERN, ":id")
    .replace(HEX_TOKEN_PATTERN, ":token")
    .replace(/\/\d+(?=\/|$)/g, "/:n")
    .slice(0, 160);
}

function fnv1a32(input: string, seed: number): number {
  let hash = seed >>> 0;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return hash >>> 0;
}

export interface FingerprintInput {
  readonly code: string;
  readonly route: string;
  readonly message: string;
}

export function computeErrorFingerprint(input: FingerprintInput): string {
  const normalizedCode = input.code.trim().toUpperCase();
  const normalizedRoute = normalizeRoutePath(input.route);
  const normalizedMsg = normalizeErrorMessage(input.message);
  const canonical = `${normalizedCode}|${normalizedRoute}|${normalizedMsg}`;
  const high = fnv1a32(canonical, 0x811c9dc5).toString(16).padStart(8, "0");
  const low = fnv1a32(`salt:${canonical}`, 0x9e3779b9)
    .toString(16)
    .padStart(8, "0");
  return `fp_${high}${low}`;
}
