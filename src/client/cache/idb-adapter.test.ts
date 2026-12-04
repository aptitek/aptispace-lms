import { describe, expect, test } from "vitest";
import {
  createMemoryKvDriver,
  kvClearAllStores,
  kvDelete,
  kvGet,
  kvListValues,
  kvPut,
} from "./idb-adapter";

describe("LocalKvDriver (IndexedDB + L1 memory adapter)", () => {
  test("stores, retrieves, lists, deletes, and clears records across stores", async () => {
    const driver = createMemoryKvDriver();
    await kvPut(driver, "route_cache", "bootstrap:me", { etag: "v1" });
    await kvPut(driver, "pending_mutations", "m1", { id: "m1" });

    expect(
      await kvGet<{ etag: string }>(driver, "route_cache", "bootstrap:me"),
    ).toEqual({ etag: "v1" });
    expect(await kvListValues<{ id: string }>(driver, "pending_mutations")).toEqual([
      { id: "m1" },
    ]);

    await kvDelete(driver, "route_cache", "bootstrap:me");
    expect(await kvGet(driver, "route_cache", "bootstrap:me")).toBeNull();

    await kvClearAllStores(driver);
    expect(await kvListValues(driver, "pending_mutations")).toEqual([]);
  });
});
