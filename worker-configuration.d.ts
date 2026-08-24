import type { D1Database, R2Bucket, Fetcher, ExecutionContext } from "@cloudflare/workers-types";
import type { Database } from "~/db";

declare global {
  interface Env {
    DB: D1Database;
    STORAGE: R2Bucket;
    ASSETS?: Fetcher;
  }
}

declare module "react-router" {
  interface AppLoadContext {
    cloudflare?: {
      env: Env;
      ctx: ExecutionContext;
    };
    db?: Database;
  }
}

export {};
