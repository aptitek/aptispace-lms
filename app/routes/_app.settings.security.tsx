import { useTranslation } from "react-i18next";
import {
  Form,
  redirect,
  useActionData,
  useLoaderData,
  type ActionFunctionArgs,
  type LoaderFunctionArgs,
} from "react-router";
import { Badge, Card, CollectionHeader, GridTrackLayout } from "reapti";
import { css } from "styled-system/css";
import { translateAppErrorCode } from "../../src/client/i18n/error-messages";
import { ActionButton } from "../../src/components/atoms/ActionButton";
import {
  RevokeSessionsInputSchema,
  type ActiveSessionSummary,
} from "../../src/core/contracts/auth";
import {
  createAppError,
  type AppError,
} from "../../src/core/errors/app-error";
import { verifyCsrfOrigin } from "../../src/server/auth/security";
import {
  listActiveUserSessions,
  revokeOtherUserSessions,
} from "../../src/server/auth/session";
import {
  jsonErrorResponse,
  openAuthenticatedScope,
  runSafeServerHandler,
} from "../../src/server/http-helpers";

interface SecurityLoaderData {
  readonly sessions: readonly ActiveSessionSummary[];
}

type SecurityActionData =
  | { readonly ok: true }
  | { readonly ok: false; readonly error: AppError };

const stackStyle = css({
  display: "flex",
  flexDirection: "column",
  gap: "5",
});

const headerInlineStyle = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: "3",
});

const statusBannerStyle = css({
  padding: "4",
  borderRadius: "medium",
  bg: "secondaryContainer",
  color: "onSecondaryContainer",
});

const errorBannerStyle = css({
  padding: "4",
  borderRadius: "medium",
  bg: "errorContainer",
  color: "onErrorContainer",
});

export async function loader({ request, context }: LoaderFunctionArgs) {
  const scope = await openAuthenticatedScope(request, context, "read-replica");
  if (!scope.ok) {
    throw redirect("/login");
  }
  const sessions = await listActiveUserSessions(
    scope.data.db,
    scope.data.session.userId,
    scope.data.session.id,
  );
  return Response.json(
    { sessions } satisfies SecurityLoaderData,
    { headers: scope.data.collectCookies() },
  );
}

export async function action({ request, context }: ActionFunctionArgs) {
  return runSafeServerHandler("/settings/security", async () => {
    const csrf = verifyCsrfOrigin(request);
    if (!csrf.ok) return jsonErrorResponse(csrf.error);

    const scope = await openAuthenticatedScope(request, context, "primary");
    if (!scope.ok) return jsonErrorResponse(scope.error);

    const formData = await request.formData();
    const parsed = RevokeSessionsInputSchema.safeParse({
      intent: formData.get("intent"),
    });
    if (!parsed.success || parsed.data.intent !== "revoke_others") {
      return jsonErrorResponse(createAppError({ code: "VALIDATION_FAILED" }));
    }

    await revokeOtherUserSessions(
      scope.data.db,
      scope.data.session.userId,
      scope.data.session.id,
    );

    return Response.json(
      { ok: true } satisfies SecurityActionData,
      { headers: scope.data.collectCookies() },
    );
  });
}

function ActiveSessionItem(props: { readonly sess: ActiveSessionSummary }) {
  const { t, i18n } = useTranslation();
  const { sess } = props;
  return (
    <div role="listitem">
      <Card
        size="sm"
        dataTestId={`session-card-${sess.id}`}
        header={
          <div className={headerInlineStyle}>
            <strong>{sess.deviceLabel}</strong>
            <Badge
              tone={sess.isCurrent ? "primary" : "secondary"}
              size="small"
            >
              {sess.isCurrent
                ? t("settings.session_current")
                : t("settings.session_other")}
            </Badge>
          </div>
        }
      >
        <p>
          {t("settings.session_expires", {
            date: new Date(sess.expiresAt).toLocaleDateString(i18n.language),
          })}
        </p>
      </Card>
    </div>
  );
}

export default function SettingsSecurityRoute() {
  const { t } = useTranslation();
  const { sessions } = useLoaderData<SecurityLoaderData>();
  const actionData = useActionData<SecurityActionData>();
  const hasOtherSessions = sessions.some((s) => !s.isCurrent);

  return (
    <div className={stackStyle} data-testid="settings-security-view">
      {actionData?.ok ? (
        <div role="status" className={statusBannerStyle}>
          {t("settings.sessions_revoked")}
        </div>
      ) : null}
      {actionData && !actionData.ok ? (
        <div role="alert" className={errorBannerStyle}>
          {translateAppErrorCode(t, actionData.error.code)}
        </div>
      ) : null}

      <GridTrackLayout
        ariaLabel={t("settings.security_list_aria")}
        header={
          <CollectionHeader
            title={t("settings.security_title")}
            count={sessions.length}
            actions={
              hasOtherSessions ? (
                <Form method="post">
                  <input type="hidden" name="intent" value="revoke_others" />
                  <ActionButton
                    buttonType="submit"
                    tone="danger"
                    label={t("settings.revoke_others")}
                    dataTestId="revoke-other-sessions-btn"
                  />
                </Form>
              ) : null
            }
          />
        }
      >
        {sessions.map((sess) => (
          <ActiveSessionItem key={sess.id} sess={sess} />
        ))}
      </GridTrackLayout>
    </div>
  );
}
