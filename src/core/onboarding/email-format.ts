export const DEFAULT_USERNAME_PATTERN = "{first}.{last}";
export const DEFAULT_EMAIL_DOMAIN = "aptitek.io";

interface DomainValidationResult {
  readonly isValid: boolean;
  readonly localPart: string;
  readonly domain: string;
  readonly fullEmail: string;
  readonly error?: string;
}

const LOCAL_PART_STRICT_RE = /^[a-zA-Z0-9]+([._-][a-zA-Z0-9]+)*$/;
const LOCAL_PART_FREE_RE = /^[a-zA-Z0-9]+([._+-][a-zA-Z0-9]+)*$/;
const DOMAIN_RE = /^[a-zA-Z0-9]+([.-][a-zA-Z0-9]+)*\.[a-zA-Z]{2,}$/;

export function sanitizeNamePart(name?: string | null): string {
  if (!name) return "";
  return name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-]/g, "");
}

export function cleanDomainName(domain?: string | null): string {
  if (!domain) return "";
  return domain.trim().toLowerCase().replace(/^@+/, "");
}

function resolveNameSlice(value: string, lengthText?: string): string {
  if (!value) return "";
  if (!lengthText) return value;
  const parsed = Number.parseInt(lengthText, 10);
  return Number.isNaN(parsed) || parsed <= 0 ? value : value.slice(0, parsed);
}

export function generateUsernameFromPattern(options: {
  readonly firstName?: string;
  readonly lastName?: string;
  readonly pattern?: string;
}): string {
  const cleanFirst = sanitizeNamePart(options.firstName);
  const cleanLast = sanitizeNamePart(options.lastName);
  const rawPattern = (options.pattern || DEFAULT_USERNAME_PATTERN).trim();
  const prefixTemplate =
    (rawPattern.split("@")[0] ?? "").trim() || DEFAULT_USERNAME_PATTERN;

  const replaced = prefixTemplate
    .replace(/\{f\}/gi, resolveNameSlice(cleanFirst, "1"))
    .replace(/\{l\}/gi, resolveNameSlice(cleanLast, "1"))
    .replace(/\{(?:first|firstname):(\d+)\}/gi, (_, len: string) =>
      resolveNameSlice(cleanFirst, len),
    )
    .replace(/\{(?:last|lastname):(\d+)\}/gi, (_, len: string) =>
      resolveNameSlice(cleanLast, len),
    )
    .replace(/\{(?:first|firstname)\}/gi, cleanFirst)
    .replace(/\{(?:last|lastname)\}/gi, cleanLast);

  return replaced
    .replace(/^[._-]+/, "")
    .replace(/[._-]+$/, "")
    .replace(/[._-]{2,}/g, (match) => match[0] ?? ".");
}

export function generateEmailFromPattern(options: {
  readonly firstName?: string;
  readonly lastName?: string;
  readonly usernamePattern?: string;
  readonly domain?: string;
}): string {
  const username = generateUsernameFromPattern({
    ...(options.firstName !== undefined
      ? { firstName: options.firstName }
      : {}),
    ...(options.lastName !== undefined ? { lastName: options.lastName } : {}),
    ...(options.usernamePattern !== undefined
      ? { pattern: options.usernamePattern }
      : {}),
  });
  const domain = cleanDomainName(options.domain ?? DEFAULT_EMAIL_DOMAIN);
  if (!username) return "";
  return domain ? `${username}@${domain}` : username;
}

function validateFreeDomainEmail(
  trimmed: string,
  atCount: number,
): DomainValidationResult {
  if (atCount === 0) {
    return {
      isValid: false,
      localPart: trimmed,
      domain: "",
      fullEmail: trimmed,
      error: "Email must include a valid domain",
    };
  }

  const [localRaw = "", domainRaw = ""] = trimmed.split("@");
  const localPart = localRaw.trim().toLowerCase();
  const domain = cleanDomainName(domainRaw);

  if (!LOCAL_PART_FREE_RE.test(localPart)) {
    return {
      isValid: false,
      localPart,
      domain,
      fullEmail: trimmed,
      error: "Invalid username format",
    };
  }

  if (!DOMAIN_RE.test(domain)) {
    return {
      isValid: false,
      localPart,
      domain,
      fullEmail: trimmed,
      error: "Invalid email domain format",
    };
  }

  return {
    isValid: true,
    localPart,
    domain,
    fullEmail: `${localPart}@${domain}`,
  };
}

function validateStrictDomainEmail(
  trimmed: string,
  atCount: number,
  expectedDomain: string,
): DomainValidationResult {
  const parts = trimmed.split("@");
  const localPart = (atCount === 1 ? (parts[0] ?? "") : trimmed).trim();
  const submittedDomain =
    atCount === 1 ? cleanDomainName(parts[1]) : expectedDomain;

  if (submittedDomain !== expectedDomain) {
    return {
      isValid: false,
      localPart,
      domain: submittedDomain,
      fullEmail: `${localPart}@${submittedDomain}`,
      error: `Unauthorized domain @${submittedDomain}`,
    };
  }

  if (!LOCAL_PART_STRICT_RE.test(localPart)) {
    return {
      isValid: false,
      localPart,
      domain: expectedDomain,
      fullEmail: `${localPart}@${expectedDomain}`,
      error: "Invalid username format",
    };
  }

  const normalizedLocal = localPart.toLowerCase();
  return {
    isValid: true,
    localPart: normalizedLocal,
    domain: expectedDomain,
    fullEmail: `${normalizedLocal}@${expectedDomain}`,
  };
}

export function validateFixedDomainEmail(
  email: string | null | undefined,
  requiredDomain?: string | null,
): DomainValidationResult {
  const expectedDomain = cleanDomainName(requiredDomain);
  const trimmed = (email ?? "").trim();

  if (!trimmed) {
    return {
      isValid: false,
      localPart: "",
      domain: expectedDomain,
      fullEmail: "",
      error: "Email address is required",
    };
  }

  const atCount = (trimmed.match(/@/g) ?? []).length;
  if (atCount > 1) {
    return {
      isValid: false,
      localPart: "",
      domain: expectedDomain,
      fullEmail: "",
      error: "Multiple @ characters detected",
    };
  }

  if (!expectedDomain) {
    return validateFreeDomainEmail(trimmed, atCount);
  }
  return validateStrictDomainEmail(trimmed, atCount, expectedDomain);
}
