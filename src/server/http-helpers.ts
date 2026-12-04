import type { RouterContextProvider } from "react-router";
import {
  createAppError,
  err,
  httpStatusForErrorCode,
  ok,
  type AppError,
} from "../core/errors/app-error";
import { resolveSessionFromRequest } from "./auth/session";
import { resolveWorkerBindings } from "./context";
import {
  createD1SessionClient,
  extractD1Bookmark,
  formatD1BookmarkCookie,
  type D1ConsistencyMode,
} from "./db/client";
import { captureUnhandledServerError } from "./telemetry/logger";

export function jsonErrorResponse(
  appError: AppError,
  headers?: Headers,
): Response {
  return Response.json(
    { ok: false, error: appError },
    {
      status: httpStatusForErrorCode(appError.code),
      ...(headers ? { headers } : {}),
    },
  );
}

export async function runSafeServerHandler(
  route: string,
  handler: () => Promise<Response>,
): Promise<Response> {
  try {
    return await handler();
  } catch (caught) {
    if (caught instanceof Response) {
      return caught;
    }
    const safeError = captureUnhandledServerError(caught, route);
    return jsonErrorResponse(safeError);
  }
}

export async function openAuthenticatedScope(
  request: Request,
  context: Readonly<RouterContextProvider>,
  mode: D1ConsistencyMode = "read-replica",
) {
  const bindingsRes = resolveWorkerBindings(context);
  if (!bindingsRes.ok) return bindingsRes;

  const incomingBookmark = extractD1Bookmark(request.headers);
  const d1Handle = createD1SessionClient(bindingsRes.data.env.DB, {
    bookmark: incomingBookmark,
    mode,
  });

  const resolved = await resolveSessionFromRequest(d1Handle.db, request);
  if (!resolved) {
    return err(createAppError({ code: "AUTH_UNAUTHORIZED" }));
  }

  return ok({
    runtime: bindingsRes.data,
    bucket: bindingsRes.data.env.STORAGE_BUCKET,
    db: d1Handle.db,
    session: resolved.session,
    collectCookies: () => {
      const headers = new Headers();
      if (resolved.renewedSetCookie) {
        headers.append("Set-Cookie", resolved.renewedSetCookie);
      }
      const bmCookie = formatD1BookmarkCookie(
        d1Handle.readBookmark(),
        request.url,
      );
      if (bmCookie) {
        headers.append("Set-Cookie", bmCookie);
      }
      return headers;
    },
  });
}
