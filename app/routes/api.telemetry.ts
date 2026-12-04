import type { ActionFunctionArgs } from "react-router";
import { createAppError } from "../../src/core/errors/app-error";
import { resolveSessionFromRequest } from "../../src/server/auth/session";
import { resolveWorkerBindings } from "../../src/server/context";
import { createD1SessionClient } from "../../src/server/db/client";
import {
  jsonErrorResponse,
  runSafeServerHandler,
} from "../../src/server/http-helpers";
import { ingestTelemetryBatch } from "../../src/server/telemetry/ingest";

export async function action({ request, context }: ActionFunctionArgs) {
  return runSafeServerHandler("/api/telemetry", async () => {
    if (request.method.toUpperCase() !== "POST") {
      return new Response(null, { status: 405 });
    }

    const bindingsRes = resolveWorkerBindings(context);
    if (!bindingsRes.ok) return jsonErrorResponse(bindingsRes.error);

    let rawBody: unknown;
    try {
      rawBody = await request.json();
    } catch {
      return jsonErrorResponse(
        createAppError({ code: "TELEMETRY_BATCH_INVALID" }),
      );
    }

    const d1Handle = createD1SessionClient(bindingsRes.data.env.DB, {
      mode: "primary",
    });
    const sessionRes = await resolveSessionFromRequest(d1Handle.db, request);

    const ingestRes = await ingestTelemetryBatch({
      db: d1Handle.db,
      bucket: bindingsRes.data.env.STORAGE_BUCKET,
      rawBody,
      userAgent: request.headers.get("User-Agent"),
      userId: sessionRes?.session.userId ?? null,
    });

    if (!ingestRes.ok) {
      return jsonErrorResponse(ingestRes.error);
    }
    return Response.json({ ok: true, data: ingestRes.data }, { status: 202 });
  });
}
