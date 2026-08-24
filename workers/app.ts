import type { ExportedHandler } from "@cloudflare/workers-types";
import { createRequestHandler } from "@react-router/cloudflare";

import * as build from "virtual:react-router/server-build";

const requestHandler = createRequestHandler({
  build,
  getLoadContext(args) {
    return {
      cloudflare: {
        env: args.context.cloudflare.env,
        ctx: args.context.cloudflare.ctx,
      },
    } as any;
  },
});

export default {
  fetch(request, env, ctx) {
    return requestHandler({
      request: request as any,
      functionPath: "",
      waitUntil: ctx.waitUntil.bind(ctx),
      passThroughOnException: ctx.passThroughOnException.bind(ctx),
      next: () => Promise.resolve(new Response(null, { status: 404 })),
      env,
      params: {},
      data: {},
    });
  },
} satisfies ExportedHandler<Env>;
