const HEX_TABLE: readonly string[] = Array.from({ length: 256 }, (_, idx) =>
  idx.toString(16).padStart(2, "0"),
);

const UUID_V7_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-7[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

function writeTimestamp48(bytes: Uint8Array, timestampMs: number): void {
  const safeTs = Math.max(0, Math.floor(timestampMs));
  const high16 = Math.floor(safeTs / 0x1_0000_0000);
  const low32 = safeTs >>> 0;
  bytes[0] = (high16 >>> 8) & 0xff;
  bytes[1] = high16 & 0xff;
  bytes[2] = (low32 >>> 24) & 0xff;
  bytes[3] = (low32 >>> 16) & 0xff;
  bytes[4] = (low32 >>> 8) & 0xff;
  bytes[5] = low32 & 0xff;
}

function byteHex(bytes: Uint8Array, index: number): string {
  const value = bytes[index] ?? 0;
  return HEX_TABLE[value] ?? "00";
}

function formatUuidBytes(bytes: Uint8Array): string {
  const p1 = `${byteHex(bytes, 0)}${byteHex(bytes, 1)}${byteHex(bytes, 2)}${byteHex(bytes, 3)}`;
  const p2 = `${byteHex(bytes, 4)}${byteHex(bytes, 5)}`;
  const p3 = `${byteHex(bytes, 6)}${byteHex(bytes, 7)}`;
  const p4 = `${byteHex(bytes, 8)}${byteHex(bytes, 9)}`;
  const p5 = `${byteHex(bytes, 10)}${byteHex(bytes, 11)}${byteHex(bytes, 12)}${byteHex(bytes, 13)}${byteHex(bytes, 14)}${byteHex(bytes, 15)}`;
  return `${p1}-${p2}-${p3}-${p4}-${p5}`;
}

export function createUuidV7(nowMs?: number): string {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  writeTimestamp48(bytes, nowMs ?? Date.now());
  bytes[6] = ((bytes[6] ?? 0) & 0x0f) | 0x70;
  bytes[8] = ((bytes[8] ?? 0) & 0x3f) | 0x80;
  return formatUuidBytes(bytes);
}

export function isUuidV7(candidate: string): boolean {
  return UUID_V7_REGEX.test(candidate);
}

export function createTraceId(nowMs?: number): string {
  return `err_${createUuidV7(nowMs)}`;
}
