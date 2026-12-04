import {
  redirect,
  type ActionFunctionArgs,
  type ClientActionFunctionArgs,
} from "react-router";
import {
  clearClientSessionState,
  getBrowserClientRuntime,
} from "../../src/client/runtime";
import { verifyCsrfOrigin } from "../../src/server/auth/security";
import {
  formatClearSessionCookie,
  revokeSessionById,
} from "../../src/server/auth/session";
import {
  jsonErrorResponse,
  openAuthenticatedScope,
  runSafeServerHandler,
} from "../../src/server/http-helpers";

export async function action({ request, context }: ActionFunctionArgs) {
  return runSafeServerHandler("/logout", async () => {
    if (request.method.toUpperCase() !== "POST") {
      return new Response(null, { status: 405 });
    }
    const csrf = verifyCsrfOrigin(request);
    if (!csrf.ok) return jsonErrorResponse(csrf.error);

    const scope = await openAuthenticatedScope(request, context, "primary");
    if (scope.ok) {
      await revokeSessionById(scope.data.db, scope.data.session.id);
    }

    const headers = new Headers();
    headers.append("Set-Cookie", formatClearSessionCookie(request.url));
    return redirect("/login", { headers });
  });
}

export async function clientAction({ serverAction }: ClientActionFunctionArgs) {
  const runtime = getBrowserClientRuntime();
  await clearClientSessionState(runtime);
  return serverAction();
}
