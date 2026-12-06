import { useTranslation } from "react-i18next";
import {
  redirect,
  useActionData,
  useNavigate,
  useSearchParams,
  type ActionFunctionArgs,
} from "react-router";
import { translateAppErrorCode } from "../../src/client/i18n/error-messages";
import { useSystemStatus } from "../../src/client/state/system-status-context";
import { LandingAuthCard } from "../../src/components/organisms/LandingAuthCard";
import type { AppError } from "../../src/core/errors/app-error";
import {
  extractClientIp,
  verifyCsrfOrigin,
} from "../../src/server/auth/security";
import { authenticateUserByPassword } from "../../src/server/auth/service";
import { resolveWorkerBindings } from "../../src/server/context";
import {
  createD1SessionClient,
  formatD1BookmarkCookie,
} from "../../src/server/db/client";
import {
  jsonErrorResponse,
  runSafeServerHandler,
} from "../../src/server/http-helpers";

interface LoginActionResult {
  readonly ok: false;
  readonly error: AppError;
}

export async function action({ request, context }: ActionFunctionArgs) {
  return runSafeServerHandler("/login", async () => {
    const csrf = verifyCsrfOrigin(request);
    if (!csrf.ok) return jsonErrorResponse(csrf.error);

    const bindingsRes = resolveWorkerBindings(context);
    if (!bindingsRes.ok) return jsonErrorResponse(bindingsRes.error);

    const formData = await request.formData();
    const redirectRaw = formData.get("redirectTo");
    const rawInput = {
      email: String(formData.get("email") ?? ""),
      password: String(formData.get("password") ?? ""),
      ...(typeof redirectRaw === "string" && redirectRaw.length > 0
        ? { redirectTo: redirectRaw }
        : {}),
    };

    const d1Handle = createD1SessionClient(bindingsRes.data.env.DB, {
      mode: "primary",
    });
    const loginRes = await authenticateUserByPassword({
      db: d1Handle.db,
      rawInput,
      requestUrl: request.url,
      userAgent: request.headers.get("User-Agent"),
      clientIp: extractClientIp(request.headers),
    });

    if (!loginRes.ok) {
      return jsonErrorResponse(loginRes.error);
    }

    const headers = new Headers();
    headers.append("Set-Cookie", loginRes.data.setCookieHeader);
    const bmCookie = formatD1BookmarkCookie(
      d1Handle.readBookmark(),
      request.url,
    );
    if (bmCookie) headers.append("Set-Cookie", bmCookie);
    return redirect(loginRes.data.redirectTo, { headers });
  });
}

function resolveOnboardingPath(redirectTarget: string): string {
  if (!redirectTarget) return "/onboarding";
  return `/onboarding?redirect=${encodeURIComponent(redirectTarget)}`;
}

export default function LoginRoute() {
  const { t } = useTranslation();
  const actionData = useActionData<LoginActionResult>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const sys = useSystemStatus();

  const isOffline = sys.state.connectivity === "offline";
  const redirectTarget = searchParams.get("redirect") ?? "";
  const errorMessage =
    actionData && !actionData.ok
      ? translateAppErrorCode(t, actionData.error.code)
      : undefined;
  const errorTraceId =
    actionData && !actionData.ok ? actionData.error.traceId : undefined;

  const handleGitHubSignIn = () => {
    void navigate(resolveOnboardingPath(redirectTarget));
  };

  return (
    <LandingAuthCard
      isOffline={isOffline}
      {...(errorMessage ? { errorMessage } : {})}
      {...(errorTraceId ? { errorTraceId } : {})}
      onGitHubSignIn={handleGitHubSignIn}
    />
  );
}
