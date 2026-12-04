import { useTranslation } from "react-i18next";
import {
  Form,
  redirect,
  useActionData,
  useNavigation,
  useSearchParams,
  type ActionFunctionArgs,
} from "react-router";
import { Card, CollectionHeader } from "reapti";
import { css } from "styled-system/css";
import { translateAppErrorCode } from "../../src/client/i18n/error-messages";
import { useSystemStatus } from "../../src/client/state/system-status-context";
import { ActionButton } from "../../src/components/atoms/ActionButton";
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

const formColumnStyle = css({
  display: "flex",
  flexDirection: "column",
  gap: "4",
  width: "full",
  maxWidth: "lg",
});

const fieldGroupStyle = css({
  display: "flex",
  flexDirection: "column",
  gap: "1",
});

const inputStyle = css({
  minHeight: "touch",
  paddingInline: "4",
  borderRadius: "medium",
  borderWidth: "thin",
  borderStyle: "solid",
  borderColor: "outline",
  bg: "surfaceContainerLowest",
  color: "onSurface",
  fontSize: "md",
});

const alertBannerStyle = css({
  padding: "4",
  borderRadius: "medium",
  bg: "errorContainer",
  color: "onErrorContainer",
});

const offlineBannerStyle = css({
  padding: "4",
  borderRadius: "medium",
  bg: "warningContainer",
  color: "onWarningContainer",
});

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

function LoginCredentialsForm(props: {
  readonly redirectTarget: string;
  readonly isOffline: boolean;
  readonly isSubmitting: boolean;
}) {
  const { t } = useTranslation();
  return (
    <Form method="post" className={formColumnStyle}>
      {props.redirectTarget ? (
        <input type="hidden" name="redirectTo" value={props.redirectTarget} />
      ) : null}
      <div className={fieldGroupStyle}>
        <label htmlFor="login-email">{t("login.email_label")}</label>
        <input
          id="login-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder={t("login.email_placeholder")}
          className={inputStyle}
        />
      </div>
      <div className={fieldGroupStyle}>
        <label htmlFor="login-password">{t("login.password_label")}</label>
        <input
          id="login-password"
          name="password"
          type="password"
          autoComplete="current-password"
          minLength={8}
          required
          placeholder={t("login.password_placeholder")}
          className={inputStyle}
        />
      </div>
      <ActionButton
        buttonType="submit"
        tone="primary"
        disabled={props.isOffline || props.isSubmitting}
        label={props.isSubmitting ? t("login.submitting") : t("login.submit")}
        dataTestId="login-submit-btn"
      />
    </Form>
  );
}

export default function LoginRoute() {
  const { t } = useTranslation();
  const actionData = useActionData<LoginActionResult>();
  const navigation = useNavigation();
  const [searchParams] = useSearchParams();
  const sys = useSystemStatus();

  const isOffline = sys.state.connectivity === "offline";
  const isSubmitting = navigation.state === "submitting";
  const redirectTarget = searchParams.get("redirect") ?? "";

  return (
    <div className={formColumnStyle}>
      <Card
        size="lg"
        dataTestId="login-card"
        header={<CollectionHeader title={t("login.heading")} />}
      >
        <p>{t("login.description")}</p>
        {isOffline ? (
          <div
            role="alert"
            className={offlineBannerStyle}
            data-testid="login-offline-banner"
          >
            {t("login.offline_banner")}
          </div>
        ) : null}
        {actionData && !actionData.ok ? (
          <div
            role="alert"
            className={alertBannerStyle}
            data-testid="login-error-alert"
          >
            <p>{translateAppErrorCode(t, actionData.error.code)}</p>
            <small>{actionData.error.traceId}</small>
          </div>
        ) : null}
        <LoginCredentialsForm
          redirectTarget={redirectTarget}
          isOffline={isOffline}
          isSubmitting={isSubmitting}
        />
      </Card>
    </div>
  );
}
