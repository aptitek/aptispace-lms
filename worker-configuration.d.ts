import type {
  D1Database,
  R2Bucket,
  Fetcher,
  ExecutionContext,
} from "@cloudflare/workers-types";
import type { Database } from "~/db";

declare global {
  interface Env {
    DB: D1Database;
    STORAGE: R2Bucket;
    ASSETS?: Fetcher;
    GITHUB_CLIENT_ID?: string;
    GITHUB_CLIENT_SECRET?: string;
    SESSION_SECRET?: string;
    ENVIRONMENT?: "development" | "staging" | "production";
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

declare module "virtual:react-router/server-build" {
  import type { ServerBuild } from "react-router";
  export const routes: ServerBuild["routes"];
  export const assets: ServerBuild["assets"];
  export const entry: ServerBuild["entry"];
  export const future: ServerBuild["future"];
  export const isSpaMode: boolean;
}

export {};
