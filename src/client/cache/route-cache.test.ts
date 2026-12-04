import { describe, expect, test } from "vitest";
import { createMemoryKvDriver } from "./idb-adapter";
import {
  BOOTSTRAP_CACHE_KEY,
  invalidateCachedRoute,
  purgeUserLocalCache,
  readCachedRoute,
  writeCachedRoute,
} from "./route-cache";

describe("route-cache envelope & TTL freshness", () => {
  test("reads fresh vs stale cached routes and purges user cache on logout", async () => {
    const driver = createMemoryKvDriver();
    await writeCachedRoute(driver, {
      key: BOOTSTRAP_CACHE_KEY,
      data: { userId: "u_1" },
      etag: 'W/"1"',
      updatedAt: 1_000,
    });

    const fresh = await readCachedRoute<{ userId: string }>(
      driver,
      BOOTSTRAP_CACHE_KEY,
      { maxAgeMs: 5_000, nowMs: 4_000 },
    );
    expect(fresh?.stale).toBe(false);
    expect(fresh?.envelope.data.userId).toBe("u_1");

    const stale = await readCachedRoute<{ userId: string }>(
      driver,
      BOOTSTRAP_CACHE_KEY,
      { maxAgeMs: 5_000, nowMs: 7_500 },
    );
    expect(stale?.stale).toBe(true);

    await invalidateCachedRoute(driver, BOOTSTRAP_CACHE_KEY);
    expect(await readCachedRoute(driver, BOOTSTRAP_CACHE_KEY)).toBeNull();

    await writeCachedRoute(driver, {
      key: "route:settings",
      data: { ok: true },
      etag: 'W/"2"',
      updatedAt: 2_000,
    });
    await purgeUserLocalCache(driver);
    expect(await readCachedRoute(driver, "route:settings")).toBeNull();
  });
});
