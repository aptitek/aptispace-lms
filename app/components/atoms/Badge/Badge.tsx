import React, { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { css, cx } from "styled-system/css";
import { styled } from "styled-system/jsx";
import { badge, type BadgeVariantProps } from "styled-system/recipes";
import { STANDARD_SIZES, type StandardSize } from "~/types/sizes";

export type BadgeVariant = "solid" | "outline" | "subtle" | "glass" | "holo";

export type BadgeTone =
  "primary" | "secondary" | "success" | "info" | "warning" | "error" | "debug";

export const BADGE_SIZES = STANDARD_SIZES;
export type BadgeSize = StandardSize;
export type BadgeShape = "rounded" | "pill" | "square" | "squircle";

export interface BadgeProps
  extends
    Omit<HTMLAttributes<HTMLElement>, "color">,
    Omit<BadgeVariantProps, "size" | "shape" | "tone" | "variant"> {
  variant?: BadgeVariant;
  tone?: BadgeTone;
  size?: BadgeSize;
  shape?: BadgeShape;
  icon?: ReactNode;
  imageSrc?: string;
  imageAlt?: string;
  imagePosition?: "left" | "right";
  href?: string;
  target?: string;
  rel?: string;
  showDot?: boolean;
  pulseDot?: boolean;
  interactive?: boolean;
  children?: ReactNode;
  className?: string;
  "data-testid"?: string;
}

const dotSizeMap: Record<BadgeSize, string> = {
  xs: css({ width: "1.5", height: "1.5" }),
  sm: css({ width: "2", height: "2" }),
  md: css({ width: "2.5", height: "2.5" }),
  lg: css({ width: "3", height: "3" }),
};

const imageSizeMap: Record<BadgeSize, string> = {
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
    bg: "fg.default",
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
      variant = "subtle",
      tone = "primary",
      size = "sm",
      shape = "rounded",
      icon,
      imageSrc,
      imageAlt,
      imagePosition = "right",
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
    const isInteractive = interactive || Boolean(href);

    const recipeClass = badge({
      variant,
      tone,
      size,
      shape,
      interactive: isInteractive,
    });

    const imageElement = imageSrc ? (
      <StyledImage
        src={imageSrc}
        alt={imageAlt || ""}
        data-testid="badge-image"
        className={imageSizeMap[size]}
      />
    ) : null;

    const content = (
      <>
        {showDot && (
          <StyledDot
            data-testid="badge-dot"
            className={cx(dotSizeMap[size], pulseDot && "animate-pulse")}
            aria-hidden="true"
          />
        )}
        {icon && <StyledIcon data-testid="badge-icon">{icon}</StyledIcon>}
        {imagePosition === "left" && imageElement}
        {children && <StyledText>{children}</StyledText>}
        {imagePosition === "right" && imageElement}
      </>
    );

    const combinedClassName = cx(recipeClass, className);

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
          data-variant={variant}
          data-tone={tone}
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
        data-variant={variant}
        data-tone={tone}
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
