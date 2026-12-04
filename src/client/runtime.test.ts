import { describe, expect, test } from "vitest";
import { writeCachedRoute, readCachedRoute } from "./cache/route-cache";
import {
  clearClientSessionState,
  createBrowserClientRuntime,
  getBrowserClientRuntime,
} from "./runtime";

describe("BrowserClientRuntime", () => {
  test("creates isolated or singleton client runtime and purges state on logout", async () => {
    const singletonA = getBrowserClientRuntime();
    const singletonB = getBrowserClientRuntime();
    expect(singletonA).toBe(singletonB);

    const runtime = createBrowserClientRuntime(false);
    expect(runtime.connectivity.getState()).toBe("offline");

    await writeCachedRoute(runtime.kvDriver, {
      key: "route:test",
      data: { ok: true },
      etag: 'W/"1"',
      updatedAt: 1000,
    });
    runtime.breadcrumbs.push("navigation", "/dashboard", 1000);

    await clearClientSessionState(runtime);
    expect(await readCachedRoute(runtime.kvDriver, "route:test")).toBeNull();
    expect(runtime.breadcrumbs.snapshot()).toEqual([]);
  });
});
