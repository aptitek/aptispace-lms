import { useTranslation } from "react-i18next";
import {
  redirect,
  useActionData,
  useLoaderData,
  useNavigate,
  useOutletContext,
  useSearchParams,
  type ActionFunctionArgs,
  type LoaderFunctionArgs,
} from "react-router";
import "../../styles/dev-login.css";
import { translateAppErrorCode } from "../../src/client/i18n/error-messages";
import { useSystemStatus } from "../../src/client/state/system-status-context";
import { useToast } from "../../src/client/state/toast-context";
import { LandingAuthCard } from "../../src/components/organisms/LandingAuthCard";
import { isDevAuthAllowed } from "../../src/core/auth/dev-mode";
import type { AppError } from "../../src/core/errors/app-error";
import {
  DEV_APTITEK_ADMIN_PROFILE,
  DEV_TEACHER_ONBOARDING_PROFILE,
} from "../../src/core/onboarding/profile";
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
import type { PublicOutletContext } from "./_public";

interface LoginActionResult {
  readonly ok: false;
  readonly error: AppError;
}

export function loader({ request }: LoaderFunctionArgs) {
  return {
    devAuthEnabled: isDevAuthAllowed({
      isDevBuild: import.meta.env.DEV,
      hostname: new URL(request.url).hostname,
    }),
  };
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

function useDevLoginHandlers(devAuthEnabled: boolean) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { pushToast } = useToast();
  const outlet = useOutletContext<PublicOutletContext | null>();

  if (!import.meta.env.DEV || !devAuthEnabled) return {};

  const onDevAptitekSignIn = () => {
    outlet?.setOnboardingProfile(DEV_APTITEK_ADMIN_PROFILE);
    pushToast({
      id: "dev-aptitek-login",
      message: t("toasts.dev_aptitek_signed_in"),
      severity: "success",
    });
    void navigate("/schools");
  };

  const onNewTeacherOnboarding = () => {
    outlet?.setOnboardingProfile(DEV_TEACHER_ONBOARDING_PROFILE);
    pushToast({
      id: "dev-teacher-onboarding",
      message: t("toasts.teacher_onboarding_started"),
      severity: "info",
    });
    void navigate("/onboarding?role=instructor");
  };

  return { onDevAptitekSignIn, onNewTeacherOnboarding };
}

export default function LoginRoute() {
  const { t } = useTranslation();
  const loaderData = useLoaderData<{ readonly devAuthEnabled: boolean } | undefined>();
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

  const devAuthEnabled =
    import.meta.env.DEV &&
    (loaderData?.devAuthEnabled ??
      isDevAuthAllowed({ isDevBuild: import.meta.env.DEV }));
  const devHandlers = useDevLoginHandlers(devAuthEnabled);

  const handleGitHubSignIn = () => {
    void navigate(resolveOnboardingPath(redirectTarget));
  };

  return (
    <LandingAuthCard
      isOffline={isOffline}
      {...(errorMessage ? { errorMessage } : {})}
      {...(errorTraceId ? { errorTraceId } : {})}
      onGitHubSignIn={handleGitHubSignIn}
      {...devHandlers}
    />
  );
}
