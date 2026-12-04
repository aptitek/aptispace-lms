import type {
  D1Database,
  ExecutionContext,
  R2Bucket,
} from "@cloudflare/workers-types";
import {
  createContext,
  RouterContextProvider,
} from "react-router";
import {
  createAppError,
  err,
  ok,
  type Result,
} from "../core/errors/app-error";

export interface WorkerBindings {
  readonly DB: D1Database;
  readonly STORAGE_BUCKET: R2Bucket;
}

interface CloudflareRequestRuntime {
  readonly env: WorkerBindings;
  readonly ctx?: Pick<ExecutionContext, "waitUntil">;
}

export const cloudflareRuntimeContext =
  createContext<CloudflareRequestRuntime | null>(null);

export function buildWorkerLoadContext(
  env: WorkerBindings,
  ctx?: Pick<ExecutionContext, "waitUntil">,
): RouterContextProvider {
  const provider = new RouterContextProvider();
  provider.set(cloudflareRuntimeContext, ctx ? { env, ctx } : { env });
  return provider;
}

export function resolveWorkerBindings(
  context: Readonly<RouterContextProvider>,
): Result<CloudflareRequestRuntime> {
  const runtime = context.get(cloudflareRuntimeContext);
  if (!runtime) {
    return err(
      createAppError({
        code: "INTERNAL_UNEXPECTED",
        context: { reason: "missing_cloudflare_bindings" },
      }),
    );
  }
  return ok(runtime);
}

export function scheduleBackgroundTask(
  runtime: CloudflareRequestRuntime,
  task: Promise<unknown>,
): void {
  if (runtime.ctx) {
    runtime.ctx.waitUntil(task);
  }
}
