import { useTranslation } from "react-i18next";
import {
  Form,
  useActionData,
  useOutletContext,
  type ActionFunctionArgs,
  type ClientActionFunctionArgs,
} from "react-router";
import { Avatar, Card, CollectionHeader } from "reapti";
import { css } from "styled-system/css";
import {
  BOOTSTRAP_CACHE_KEY,
  invalidateCachedRoute,
} from "../../src/client/cache/route-cache";
import { translateAppErrorCode } from "../../src/client/i18n/error-messages";
import { getBrowserClientRuntime } from "../../src/client/runtime";
import { ActionButton } from "../../src/components/atoms/ActionButton";
import type { AppBootstrapPayload } from "../../src/core/contracts/settings";
import type { AuthenticatedUser } from "../../src/core/contracts/user";
import { resolveRoleVisualToken } from "../../src/core/onboarding/role-tokens";
import type { AppError } from "../../src/core/errors/app-error";
import { processProfileMultipartForm } from "../../src/server/auth/profile-settings";
import { verifyCsrfOrigin } from "../../src/server/auth/security";
import {
  jsonErrorResponse,
  openAuthenticatedScope,
  runSafeServerHandler,
} from "../../src/server/http-helpers";

type ProfileActionResult =
  | { readonly ok: true; readonly updated: "profile" | "avatar" }
  | { readonly ok: false; readonly error: AppError };

const stackStyle = css({
  display: "flex",
  flexDirection: "column",
  gap: "6",
});

const fieldStackStyle = css({
  display: "flex",
  flexDirection: "column",
  gap: "2",
});

const textInputStyle = css({
  width: "full",
  minWidth: "none",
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

const feedbackOkStyle = css({
  padding: "4",
  borderRadius: "medium",
  bg: "secondaryContainer",
  color: "onSecondaryContainer",
});

const feedbackErrStyle = css({
  padding: "4",
  borderRadius: "medium",
  bg: "errorContainer",
  color: "onErrorContainer",
});

export async function action({ request, context }: ActionFunctionArgs) {
  return runSafeServerHandler("/settings/profile", async () => {
    const csrf = verifyCsrfOrigin(request);
    if (!csrf.ok) return jsonErrorResponse(csrf.error);

    const scope = await openAuthenticatedScope(request, context, "primary");
    if (!scope.ok) return jsonErrorResponse(scope.error);

    const formData = await request.formData();
    const res = await processProfileMultipartForm({
      db: scope.data.db,
      bucket: scope.data.bucket,
      userId: scope.data.session.userId,
      formData,
    });
    if (!res.ok) return jsonErrorResponse(res.error);

    return Response.json(
      { ok: true, updated: res.data },
      { headers: scope.data.collectCookies() },
    );
  });
}

export async function clientAction({ serverAction }: ClientActionFunctionArgs) {
  const result = await serverAction<ProfileActionResult>();
  const runtime = getBrowserClientRuntime();
  await invalidateCachedRoute(runtime.kvDriver, BOOTSTRAP_CACHE_KEY);
  return result;
}

function LabeledProfileField(props: {
  readonly id: string;
  readonly name: string;
  readonly label: string;
  readonly defaultValue: string;
}) {
  return (
    <div className={fieldStackStyle}>
      <label htmlFor={props.id}>{props.label}</label>
      <input
        id={props.id}
        name={props.name}
        type="text"
        required
        defaultValue={props.defaultValue}
        className={textInputStyle}
      />
    </div>
  );
}

function ProfileIdentityCard(props: { readonly user: AuthenticatedUser }) {
  const { t } = useTranslation();
  return (
    <Card
      size="md"
      header={<CollectionHeader title={t("settings.profile_title")} />}
    >
      <Form method="post" className={stackStyle}>
        <input type="hidden" name="intent" value="update_profile" />
        <LabeledProfileField
          id="profile-first-name"
          name="firstName"
          label={t("settings.first_name")}
          defaultValue={props.user.firstName}
        />
        <LabeledProfileField
          id="profile-last-name"
          name="lastName"
          label={t("settings.last_name")}
          defaultValue={props.user.lastName}
        />
        <LabeledProfileField
          id="profile-display-name"
          name="displayName"
          label={t("settings.display_name")}
          defaultValue={props.user.displayName}
        />
        <div>
          <ActionButton
            buttonType="submit"
            tone="primary"
            label={t("settings.save_profile")}
            dataTestId="save-profile-btn"
          />
        </div>
      </Form>
    </Card>
  );
}

function ProfileAvatarCard(props: { readonly user: AuthenticatedUser }) {
  const { t, i18n } = useTranslation();
  const roleToken = resolveRoleVisualToken(props.user.globalRole);
  return (
    <Card
      size="md"
      header={<CollectionHeader title={t("settings.avatar_title")} />}
    >
      <Form method="post" encType="multipart/form-data" className={stackStyle}>
        <input type="hidden" name="intent" value="upload_avatar" />
        <Avatar
          name={props.user.displayName}
          shape={roleToken.shape}
          tone={roleToken.avatarTone}
          {...(props.user.avatarUrl ? { src: props.user.avatarUrl } : {})}
          size="lg"
          locale={i18n.language}
          testId="profile-avatar-preview"
        />
        <div className={fieldStackStyle}>
          <label htmlFor="profile-avatar-file">
            {t("settings.avatar_file_label")}
          </label>
          <input
            id="profile-avatar-file"
            name="avatarFile"
            type="file"
            accept="image/webp,image/png,image/jpeg"
            required
            className="app-file-input"
          />
        </div>
        <div>
          <ActionButton
            buttonType="submit"
            tone="secondary"
            label={t("settings.upload_avatar")}
            dataTestId="upload-avatar-btn"
          />
        </div>
      </Form>
    </Card>
  );
}

export default function SettingsProfileRoute() {
  const { t } = useTranslation();
  const bootstrap = useOutletContext<AppBootstrapPayload>();
  const actionData = useActionData<ProfileActionResult>();

  return (
    <div className={stackStyle} data-testid="settings-profile-view">
      {actionData?.ok ? (
        <div role="status" className={feedbackOkStyle}>
          {t("settings.profile_saved")}
        </div>
      ) : null}
      {actionData && !actionData.ok ? (
        <div role="alert" className={feedbackErrStyle}>
          {translateAppErrorCode(t, actionData.error.code)}
        </div>
      ) : null}
      <ProfileIdentityCard user={bootstrap.user} />
      <ProfileAvatarCard user={bootstrap.user} />
    </div>
  );
}
