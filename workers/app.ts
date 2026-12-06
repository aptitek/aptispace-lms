import type { ExecutionContext } from "@cloudflare/workers-types";
import { createRequestHandler } from "react-router";
import {
  buildWorkerLoadContext,
  type WorkerBindings,
} from "../src/server/context";
import { installSsrDomShim } from "../src/server/ssr-dom-shim";

installSsrDomShim();

const handleReactRouterRequest = createRequestHandler(async () => {
  installSsrDomShim();
  return import("virtual:react-router/server-build");
});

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
