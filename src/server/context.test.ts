import type { D1Database, R2Bucket } from "@cloudflare/workers-types";
import { RouterContextProvider } from "react-router";
import { describe, expect, test, vi } from "vitest";
import {
  cloudflareRuntimeContext,
  resolveWorkerBindings,
  scheduleBackgroundTask,
} from "./context";

describe("cloudflareRuntimeContext", () => {
  test("returns error when bindings are missing and resolves bindings + waitUntil when present", () => {
    const emptyProvider = new RouterContextProvider();
    const missing = resolveWorkerBindings(emptyProvider);
    expect(missing.ok).toBe(false);
    if (!missing.ok) {
      expect(missing.error.code).toBe("INTERNAL_UNEXPECTED");
    }

    const waitUntilSpy = vi.fn();
    const provider = new RouterContextProvider();
    provider.set(cloudflareRuntimeContext, {
      env: {
        DB: {} as D1Database,
        STORAGE_BUCKET: {} as R2Bucket,
      },
      ctx: { waitUntil: waitUntilSpy },
    });

    const resolved = resolveWorkerBindings(provider);
    expect(resolved.ok).toBe(true);
    if (resolved.ok) {
      const task = Promise.resolve("done");
      scheduleBackgroundTask(resolved.data, task);
      expect(waitUntilSpy).toHaveBeenCalledWith(task);
    }
  });
});
