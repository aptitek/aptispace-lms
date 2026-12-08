import { useTranslation } from "react-i18next";
import { Icon } from "reapti";

export function DevLoginActions(props: {
  readonly disabled?: boolean;
  readonly onDevAptitekSignIn: () => void;
  readonly onNewTeacherOnboarding: () => void;
}) {
  const { t } = useTranslation();

  return (
    <div
      className="dev-login-actions"
      role="group"
      aria-label={t("login.dev_zone_label")}
      data-testid="login-dev-actions"
    >
      <span className="dev-login-divider-label">{t("login.dev_zone_label")}</span>
      <button
        type="button"
        className="dev-aptitek-red-btn"
        disabled={props.disabled}
        data-testid="dev-aptitek-login-btn"
        onClick={props.onDevAptitekSignIn}
      >
        <Icon name="admin_panel_settings" opticalSize={20} />
        <span>{t("login.dev_aptitek_cta")}</span>
      </button>
      <button
        type="button"
        className="dev-new-teacher-btn"
        disabled={props.disabled}
        data-testid="dev-new-teacher-btn"
        onClick={props.onNewTeacherOnboarding}
      >
        <Icon name="school" opticalSize={20} />
        <span>{t("login.dev_new_teacher_cta")}</span>
      </button>
    </div>
  );
}
