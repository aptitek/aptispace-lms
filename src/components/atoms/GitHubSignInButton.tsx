import type { MouseEventHandler } from "react";
import { useTranslation } from "react-i18next";
import { FancyBorder, githubIcon, Icon } from "reapti";

export function GitHubSignInButton(props: {
  readonly disabled?: boolean;
  readonly dataTestId?: string;
  readonly onClick?: MouseEventHandler<HTMLButtonElement>;
}) {
  const { t } = useTranslation();

  return (
    <FancyBorder
      display="block"
      radius="full"
      borderWidth={2}
      shineDuration={8}
      dropGlow
      active={!props.disabled}
      className="github-signin-frame"
      dataTestId="github-signin-fancy-border"
    >
      <button
        type="button"
        className="github-signin-button"
        disabled={props.disabled}
        data-testid={props.dataTestId ?? "github-signin-btn"}
        onClick={props.onClick}
      >
        <Icon
          path={githubIcon}
          name="github"
          opticalSize={22}
          dataTestId="github-signin-icon"
        />
        <span>{t("landing.github_cta")}</span>
      </button>
    </FancyBorder>
  );
}
