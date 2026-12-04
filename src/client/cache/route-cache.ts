import {
  kvClearAllStores,
  kvDelete,
  kvGet,
  kvPut,
  type LocalKvDriver,
} from "./idb-adapter";

const DEFAULT_ROUTE_CACHE_TTL_MS = 10 * 60 * 1000;
export const BOOTSTRAP_CACHE_KEY = "route:_app:bootstrap";

interface CachedRouteEnvelope<TData> {
  readonly key: string;
  readonly data: TData;
  readonly etag: string;
  readonly updatedAt: number;
}

export async function readCachedRoute<TData>(
  driver: LocalKvDriver,
  key: string,
  options?: { readonly maxAgeMs?: number; readonly nowMs?: number },
): Promise<{ readonly envelope: CachedRouteEnvelope<TData>; readonly stale: boolean } | null> {
  const envelope = await kvGet<CachedRouteEnvelope<TData>>(
    driver,
    "route_cache",
    key,
  );
  if (!envelope) return null;

  const nowMs = options?.nowMs ?? Date.now();
  const maxAgeMs = options?.maxAgeMs ?? DEFAULT_ROUTE_CACHE_TTL_MS;
  const stale = nowMs - envelope.updatedAt > maxAgeMs;
  return { envelope, stale };
}

export async function writeCachedRoute<TData>(
  driver: LocalKvDriver,
  envelope: CachedRouteEnvelope<TData>,
): Promise<void> {
  await kvPut(driver, "route_cache", envelope.key, envelope);
}

export async function invalidateCachedRoute(
  driver: LocalKvDriver,
  key: string,
): Promise<void> {
  await kvDelete(driver, "route_cache", key);
}

export async function purgeUserLocalCache(driver: LocalKvDriver): Promise<void> {
  await kvClearAllStores(driver);
}
