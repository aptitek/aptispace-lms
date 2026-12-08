import { useTranslation } from "react-i18next";
import { EditableImage, githubIcon, Icon, SplitChip } from "reapti";
import type {
  OnboardingProfile,
  OnboardingRole,
} from "../../core/onboarding/profile";
import { resolveRoleVisualToken } from "../../core/onboarding/role-tokens";

function useRoleLabel(role: OnboardingRole): string {
  const { t } = useTranslation();
  if (role === "instructor") return t("onboarding.card.role_instructor");
  if (role === "admin") return t("onboarding.card.role_admin");
  return t("onboarding.card.role_student");
}

function AvatarMetaBadges(props: {
  readonly role: OnboardingRole;
  readonly githubUsername?: string | undefined;
}) {
  const { t, i18n } = useTranslation();
  const roleLabel = useRoleLabel(props.role);
  const roleToken = resolveRoleVisualToken(props.role);

  return (
    <div className="id-card-meta-badges">
      <SplitChip
        segments={[
          {
            id: "role",
            label: roleLabel,
            icon: <Icon name={roleToken.icon} opticalSize={14} />,
            tone: roleToken.chipTone,
          },
        ]}
        shape={roleToken.chipShape}
        variant="filled"
        size="sm"
        locale={i18n.language}
        testId="profile-role-chip"
      />
      {props.githubUsername ? (
        <SplitChip
          segments={[
            {
              id: "github",
              label: props.githubUsername,
              icon: <Icon path={githubIcon} name="github" opticalSize={16} />,
              tone: "surface",
            },
          ]}
          shape="pill"
          variant="outlined"
          size="sm"
          locale={i18n.language}
          ariaLabel={t("onboarding.card.github_aria")}
          testId="profile-github-chip"
        />
      ) : null}
    </div>
  );
}

export function IdentityCardAvatar(props: {
  readonly profile: OnboardingProfile;
  readonly onAvatarChange?: ((url: string) => void) | undefined;
}) {
  const { t, i18n } = useTranslation();
  const roleToken = resolveRoleVisualToken(props.profile.role);

  return (
    <div
      className="id-card-avatar-column"
      data-no-flip="true"
      data-role={props.profile.role}
      data-role-tone={roleToken.avatarTone}
    >
      <EditableImage
        variant="avatar"
        size="sm"
        shape={roleToken.shape}
        src={props.profile.avatarUrl}
        alt={t("onboarding.card.avatar_alt")}
        label={t("onboarding.card.avatar_label")}
        placeholder={t("onboarding.card.avatar_url_placeholder")}
        locale={i18n.language}
        dataTestId="profile-card-editable-avatar"
        onChange={(url) => props.onAvatarChange?.(url)}
      />
      <AvatarMetaBadges
        role={props.profile.role}
        githubUsername={props.profile.githubUsername}
      />
    </div>
  );
}
