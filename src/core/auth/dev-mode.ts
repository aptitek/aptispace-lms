const LOCAL_DEV_HOSTS = new Set(["localhost", "127.0.0.1", "::1", "[::1]"]);

export function isLocalDevHostname(hostname: string): boolean {
  const normalized = hostname.trim().toLowerCase();
  if (!normalized) return false;
  if (LOCAL_DEV_HOSTS.has(normalized)) return true;
  return normalized.endsWith(".localhost") && normalized.length > ".localhost".length;
}

export function isDevAuthAllowed(options: {
  readonly isDevBuild: boolean;
  readonly hostname?: string;
}): boolean {
  if (!options.isDevBuild) return false;
  if (options.hostname === undefined) return true;
  return isLocalDevHostname(options.hostname);
}
