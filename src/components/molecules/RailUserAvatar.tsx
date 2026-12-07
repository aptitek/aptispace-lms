import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Avatar, Icon } from "reapti";
import type { SupportedLocale } from "../../core/contracts/settings";
import type { OnboardingProfile } from "../../core/onboarding/profile";
import { resolveRoleVisualToken } from "../../core/onboarding/role-tokens";

function resolveDisplayName(profile: OnboardingProfile): string {
  const full = `${profile.firstName} ${profile.familyName}`.trim();
  if (full) return full;
  return profile.githubUsername ?? "";
}

function resolveAvatarProps(profile: OnboardingProfile) {
  const displayName = resolveDisplayName(profile);
  return {
    ...(profile.avatarUrl ? { src: profile.avatarUrl } : {}),
    ...(displayName ? { name: displayName } : {}),
  };
}

function RailUserPillActions(props: {
  readonly isImpersonating: boolean;
  readonly onLogout: () => void;
  readonly onStopImpersonating?: (() => void) | undefined;
}) {
  const { t } = useTranslation();

  return (
    <div
      className="rail-user-pill"
      data-pill="true"
      role="group"
      aria-label={t("rail.avatar_actions_aria")}
      data-testid="rail-user-menu"
    >
      {props.isImpersonating && props.onStopImpersonating ? (
        <button
          type="button"
          className="rail-user-icon-btn rail-user-action-impersonate"
          aria-label={t("rail.stop_impersonating")}
          title={t("rail.stop_impersonating")}
          onClick={props.onStopImpersonating}
          data-testid="rail-stop-impersonating-btn"
        >
          <Icon name="person_off" opticalSize={18} />
        </button>
      ) : null}
      <button
        type="button"
        className="rail-user-icon-btn rail-user-action-logout"
        aria-label={t("app.logout")}
        title={t("app.logout")}
        onClick={props.onLogout}
        data-testid="rail-logout-btn"
      >
        <Icon name="logout" opticalSize={18} />
      </button>
    </div>
  );
}

export function RailUserAvatar(props: {
  readonly profile: OnboardingProfile;
  readonly locale: SupportedLocale;
  readonly isImpersonating?: boolean;
  readonly onLogout: () => void;
  readonly onStopImpersonating?: () => void;
}) {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const roleToken = resolveRoleVisualToken(props.profile.role);

  return (
    <div
      className="rail-user-avatar-entry"
      data-role={props.profile.role}
      data-open={isOpen ? "true" : "false"}
      data-testid="rail-user-avatar-shell"
    >
      <div className="rail-user-avatar-anchor" data-home-anchor="true">
        <button
          type="button"
          className="rail-user-avatar-trigger"
          aria-expanded={isOpen}
          aria-label={t("rail.avatar_menu_aria")}
          data-testid="rail-user-avatar-trigger"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <Avatar
            shape={roleToken.shape}
            tone={roleToken.avatarTone}
            size="sm"
            ring
            {...resolveAvatarProps(props.profile)}
            locale={props.locale}
            testId="rail-user-avatar"
          />
        </button>
      </div>
      <RailUserPillActions
        isImpersonating={Boolean(props.isImpersonating)}
        onLogout={props.onLogout}
        onStopImpersonating={props.onStopImpersonating}
      />
    </div>
  );
}
