import React, { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { css, cx } from "styled-system/css";
import { styled } from "styled-system/jsx";
import { badge, type BadgeVariantProps } from "styled-system/recipes";
import type { StandardSize } from "~/types/sizes";
import { Icon, type IconName } from "~/components/atoms/Icon";

export interface BadgeProps
  extends Omit<HTMLAttributes<HTMLElement>, "color">, BadgeVariantProps {
  icon?: IconName | ReactNode;
  imageSrc?: string;
  imageAlt?: string;
  imagePosition?: "left" | "right";
  href?: string;
  target?: string;
  rel?: string;
  showDot?: boolean;
  pulseDot?: boolean;
  children?: ReactNode;
  className?: string;
  "data-testid"?: string;
}

const dotSizeMap: Record<StandardSize, string> = {
  xs: css({ width: "1.5", height: "1.5" }),
  sm: css({ width: "2", height: "2" }),
  md: css({ width: "2.5", height: "2.5" }),
  lg: css({ width: "3", height: "3" }),
};

const imageSizeMap: Record<StandardSize, string> = {
  xs: css({ height: "2.5", maxHeight: "2.5", width: "auto" }),
  sm: css({ height: "3.5", maxHeight: "3.5", width: "auto" }),
  md: css({ height: "4", maxHeight: "4", width: "auto" }),
  lg: css({ height: "5", maxHeight: "5", width: "auto" }),
};

const StyledBadgeSpan = styled("span");
const StyledBadgeAnchor = styled("a");

const StyledDot = styled("span", {
  base: {
    display: "inline-block",
    borderRadius: "full",
    flexShrink: 0,
    bg: "current",
  },
});

const StyledImage = styled("img", {
  base: {
    display: "inline-block",
    objectFit: "contain",
    flexShrink: 0,
    maxHeight: "100%",
  },
});

const StyledIcon = styled("span", {
  base: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    color: "current",
  },
});

const StyledText = styled("span", {
  base: {
    display: "inline-flex",
    alignItems: "center",
    lineHeight: "none",
  },
});

export const Badge = forwardRef<HTMLElement, BadgeProps>(
  (
    {
      material = "solid",
      color = "primary",
      size = "sm",
      shape = "rounded",
      icon,
      imageSrc,
      imageAlt = "",
      imagePosition = "left",
      href,
      target,
      rel,
      showDot = false,
      pulseDot = false,
      interactive = false,
      children,
      className,
      "data-testid": dataTestId = "badge",
      ...props
    },
    ref,
  ) => {
    /* eslint-disable @pandacss/no-dynamic-styling */
    const badgeClasses = badge({
      material,
      color,
      size,
      shape,
      interactive: interactive || Boolean(href),
    });
    /* eslint-enable @pandacss/no-dynamic-styling */

    const imageElement = imageSrc ? (
      <StyledImage
        src={imageSrc}
        alt={imageAlt || ""}
        data-testid="badge-image"
        className={imageSizeMap[size]}
      />
    ) : null;

    const renderBadgeIcon = () => {
      if (!icon) return null;
      if (typeof icon === "string") {
        return (
          <StyledIcon data-testid="badge-icon">
            <Icon name={icon} size={size} />
          </StyledIcon>
        );
      }
      return <StyledIcon data-testid="badge-icon">{icon}</StyledIcon>;
    };

    const content = (
      <>
        {showDot && (
          <StyledDot
            data-testid="badge-dot"
            className={cx(dotSizeMap[size], pulseDot && "animate-pulse")}
            aria-hidden="true"
          />
        )}
        {renderBadgeIcon()}
        {imagePosition === "left" && imageElement}
        {children && <StyledText>{children}</StyledText>}
        {imagePosition === "right" && imageElement}
      </>
    );

    const combinedClassName = cx(badgeClasses, className);

    if (href) {
      const resolvedRel =
        target === "_blank" && !rel ? "noopener noreferrer" : rel;
      return (
        <StyledBadgeAnchor
          ref={ref as React.Ref<HTMLAnchorElement>}
          href={href}
          target={target}
          rel={resolvedRel}
          data-testid={dataTestId}
          data-material={material}
          data-color={color}
          data-size={size}
          className={combinedClassName}
          {...(props as HTMLAttributes<HTMLAnchorElement>)}
        >
          {content}
        </StyledBadgeAnchor>
      );
    }

    return (
      <StyledBadgeSpan
        ref={ref as React.Ref<HTMLSpanElement>}
        data-testid={dataTestId}
        data-material={material}
        data-color={color}
        data-size={size}
        className={combinedClassName}
        {...props}
      >
        {content}
      </StyledBadgeSpan>
    );
  },
);

Badge.displayName = "Badge";
