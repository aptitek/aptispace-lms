import React, { type ReactNode } from "react";
import { styled } from "styled-system/jsx";
import { css } from "styled-system/css";
import { Badge } from "~/components/atoms/Badge";
import { Avatar } from "~/components/molecules/Avatar";

export interface UserCardProps extends React.HTMLAttributes<HTMLDivElement> {
  displayName: string;
  email?: string;
  role?: string;
  avatarSrc?: string;
  badgeColor?: "primary" | "secondary" | "warning" | "error" | "info";
  subtext?: ReactNode;
  action?: ReactNode;
  variant?: "default" | "compact" | "glass";
  className?: string;
  "data-testid"?: string;
}

const StyledCardRoot = styled("div", {
  base: {
    display: "flex",
    alignItems: "center",
    gap: "4",
    p: "4",
    borderRadius: "2xl",
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: "border.default",
    bg: "bg.surface",
    color: "fg.default",
    width: "full",
  },
  variants: {
    variant: {
      default: {
        bg: "bg.surface",
        borderColor: "border.default",
      },
      compact: {
        p: "2.5",
        gap: "3",
        borderRadius: "xl",
      },
      glass: {
        bg: "caelestia.glassBg",
        borderColor: "caelestia.glassBorder",
        backdropFilter: "blur(16px)",
      },
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

const infoWrapperStyle = css({
  flex: "1 1 0%",
  minWidth: "0",
  textAlign: "left",
  display: "flex",
  flexDirection: "column",
  gap: "0.5",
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
  opacity: "0.8",
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
});

const initialAvatarStyle = css({
  width: "12",
  height: "12",
  borderRadius: "xl",
  bg: "accent.default",
  color: "accent.fg",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontWeight: "bold",
  fontSize: "lg",
  boxShadow: "sm",
  flexShrink: 0,
});

export const UserCard: React.FC<UserCardProps> = ({
  displayName,
  email,
  role,
  avatarSrc,
  badgeColor = "secondary",
  subtext,
  action,
  variant = "default",
  className,
  "data-testid": dataTestId = "user-card",
  ...props
}) => {
  const initial = displayName ? displayName.charAt(0).toUpperCase() : "?";

  return (
    <StyledCardRoot
      variant={variant}
      data-testid={dataTestId}
      className={className}
      {...props}
    >
      {avatarSrc ? (
        <Avatar
          src={avatarSrc}
          alt={displayName}
          size={variant === "compact" ? "sm" : "md"}
        />
      ) : (
        <div
          data-testid={`${dataTestId}-initial-avatar`}
          className={initialAvatarStyle}
        >
          {initial}
        </div>
      )}

      <div className={infoWrapperStyle}>
        <div data-testid={`${dataTestId}-name`} className={nameStyle}>
          {displayName}
        </div>
        {email && (
          <div data-testid={`${dataTestId}-email`} className={emailStyle}>
            {email}
          </div>
        )}
        {subtext && <div>{subtext}</div>}
        {role && (
          <div className={css({ mt: "1" })}>
            <Badge
              size="xs"
              color={badgeColor}
              shape="pill"
              className="uppercase tracking-wider font-semibold"
            >
              {role}
            </Badge>
          </div>
        )}
      </div>

      {action && (
        <div
          data-testid={`${dataTestId}-action`}
          className={css({ flexShrink: 0 })}
        >
          {action}
        </div>
      )}
    </StyledCardRoot>
  );
};

UserCard.displayName = "UserCard";
