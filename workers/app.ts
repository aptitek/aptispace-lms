import type { ExecutionContext } from "@cloudflare/workers-types";
import { createRequestHandler } from "react-router";
import {
  buildWorkerLoadContext,
  type WorkerBindings,
} from "../src/server/context";

const handleReactRouterRequest = createRequestHandler(
  () => import("virtual:react-router/server-build"),
);

export default {
  async fetch(
    request: Request,
    env: WorkerBindings,
    ctx: ExecutionContext,
  ): Promise<Response> {
    const loadContext = buildWorkerLoadContext(env, ctx);
    return handleReactRouterRequest(request, loadContext);
  },
};
