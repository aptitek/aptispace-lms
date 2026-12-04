import type { D1Database, R2Bucket } from "@cloudflare/workers-types";
import { describe, expect, test } from "vitest";
import {
  buildWorkerLoadContext,
  resolveWorkerBindings,
} from "../src/server/context";

describe("workers/app buildWorkerLoadContext", () => {
  test("populates RouterContextProvider with Cloudflare DB and STORAGE_BUCKET bindings", () => {
    const env = {
      DB: {} as D1Database,
      STORAGE_BUCKET: {} as R2Bucket,
    };
    const ctxProvider = buildWorkerLoadContext(env);
    const resolved = resolveWorkerBindings(ctxProvider);
    expect(resolved.ok).toBe(true);
    if (resolved.ok) {
      expect(resolved.data.env).toBe(env);
    }
  });
});
