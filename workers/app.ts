import type { ExportedHandler } from "@cloudflare/workers-types";
import { createRequestHandler } from "@react-router/cloudflare";
import { RouterContextProvider } from "react-router";
import { getDb } from "~/db";

import * as build from "virtual:react-router/server-build";

const requestHandler = createRequestHandler({
  build,
  getLoadContext(args) {
    const context = new RouterContextProvider();
    const env = args.context.cloudflare.env as Env | undefined;
    const db = env?.DB ? getDb(env.DB) : undefined;

    (context as any).cloudflare = {
      env,
      ctx: args.context.cloudflare.ctx,
    };
    (context as any).db = db;

    return context;
  },
});

export default {
  async fetch(request, env, ctx) {
    if (env.ASSETS) {
      const assetResponse = await env.ASSETS.fetch(request);
      if (assetResponse.status !== 404) {
        return assetResponse;
      }
    }

    return requestHandler({
      request: request as any,
      functionPath: "",
      waitUntil: ctx.waitUntil.bind(ctx),
      passThroughOnException: ctx.passThroughOnException.bind(ctx),
      next: () =>
        env.ASSETS
          ? env.ASSETS.fetch(request)
          : Promise.resolve(new Response(null, { status: 404 })),
      env,
      params: {},
      data: {},
    });
  },
} satisfies ExportedHandler<Env>;
