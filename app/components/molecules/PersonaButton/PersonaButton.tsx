import React, { type ReactNode } from "react";
import { styled } from "styled-system/jsx";
import { css, cx } from "styled-system/css";
import { Badge } from "~/components/atoms/Badge";
import { Icon } from "~/components/atoms/Icon";

export interface PersonaButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  name: string;
  role: string;
  email?: string;
  iconType?: "admin" | "student";
  icon?: ReactNode;
  className?: string;
  "data-testid"?: string;
}

const StyledPersonaButton = styled("button", {
  base: {
    width: "full",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    p: "3",
    borderRadius: "xl",
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: "border.default",
    bg: "bg.surface",
    color: "fg.default",
    cursor: "pointer",
    textAlign: "left",
    position: "relative",
    overflow: "hidden",
    transition:
      "transform 250ms cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 200ms cubic-bezier(0.2, 0, 0, 1), border-color 200ms ease, background-color 200ms ease",
    _hover: {
      borderColor: "border.focus",
      boxShadow: "sm",
    },
    _active: {
      transform: "scale(0.97)",
      transition: "transform 100ms cubic-bezier(0.2, 0, 0, 1)",
    },
    _focusVisible: {
      outline: "none",
      ringWidth: "2px",
      ringColor: "border.focus",
    },
  },
});

const StyledAvatarIconWrapper = styled("div", {
  base: {
    width: "9",
    height: "9",
    borderRadius: "lg",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    borderWidth: "1px",
    borderStyle: "solid",
  },
  variants: {
    type: {
      admin: {
        bg: "status.warning.bg",
        color: "status.warning.fg",
        borderColor: "status.warning.border",
      },
      student: {
        bg: "status.secondary.bg",
        color: "status.secondary.fg",
        borderColor: "status.secondary.border",
      },
    },
  },
  defaultVariants: {
    type: "student",
  },
});

const nameStyle = css({
  fontWeight: "bold",
  fontSize: "sm",
  color: "fg.emphasized",
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
});

const emailStyle = css({
  fontSize: "xs",
  color: "fg.default",
  opacity: "0.7",
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
});

export const PersonaButton: React.FC<PersonaButtonProps> = ({
  name,
  role,
  email,
  iconType = "student",
  icon,
  className,
  "data-testid": dataTestId = "persona-btn",
  ...props
}) => {
  const isAdmin = iconType === "admin";
  const defaultIcon = isAdmin ? (
    <Icon name="Shield" size="md" />
  ) : (
    <Icon name="GraduationCap" size="md" />
  );

  return (
    <StyledPersonaButton
      type="button"
      data-testid={dataTestId}
      className={cx("group motion-tactile", className)}
      {...props}
    >
      <div className="flex items-center gap-3 min-w-0">
        <StyledAvatarIconWrapper
          type={iconType}
          data-testid={`${dataTestId}-avatar`}
          className="motion-tactile__icon-nudge"
        >
          {icon ?? defaultIcon}
        </StyledAvatarIconWrapper>
        <div className="text-left min-w-0">
          <div data-testid={`${dataTestId}-name`} className={nameStyle}>
            {name}
          </div>
          {email && (
            <div data-testid={`${dataTestId}-email`} className={emailStyle}>
              {email}
            </div>
          )}
        </div>
      </div>

      <Badge
        size="xs"
        color={isAdmin ? "warning" : "secondary"}
        shape="pill"
        className="motion-tactile__badge-nudge uppercase tracking-wider font-semibold shrink-0"
      >
        {role}
      </Badge>
    </StyledPersonaButton>
  );
};
