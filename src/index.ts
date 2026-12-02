export function formatTitle(raw: string): string {
  const trimmed = raw.trim();
  return trimmed.length > 0 ? trimmed : "Garde-fou App";
}

export function t(key: string): string {
  return key;
}
