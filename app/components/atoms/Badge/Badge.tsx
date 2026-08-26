import React, { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { css, cx } from "styled-system/css";
import { styled } from "styled-system/jsx";
import { badge } from "styled-system/recipes";
import { STANDARD_SIZES, type StandardSize } from "~/types/sizes";

export type BadgeVariant =
  | "solid"
  | "primary"
  | "secondary"
  | "outline"
  | "subtle"
  | "glass"
  | "scifi"
  | "holo";

export type BadgeTone =
  "primary" | "secondary" | "success" | "info" | "warning" | "error" | "debug";

export const BADGE_SIZES = STANDARD_SIZES;
export type BadgeSize = StandardSize;
export type BadgeShape = "rounded" | "pill" | "square" | "squircle";

export interface BadgeProps extends HTMLAttributes<HTMLElement> {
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

interface ToneStyle {
  bg: string;
  text: string;
  border: string;
  dotColor: string;
}

const toneStyles: Record<BadgeTone, ToneStyle> = {
  primary: {
    bg: "activity.labBg",
    text: "solarized.blue",
    border: "solarized.blue",
    dotColor: "solarized.blue",
  },
  secondary: {
    bg: "activity.studentBg",
    text: "solarized.cyan",
    border: "activity.studentBorder",
    dotColor: "solarized.cyan",
  },
  success: {
    bg: "activity.successBg",
    text: "solarized.green",
    border: "activity.successBorder",
    dotColor: "solarized.green",
  },
  info: {
    bg: "activity.labBg",
    text: "solarized.blue",
    border: "activity.labBg",
    dotColor: "solarized.blue",
  },
  warning: {
    bg: "activity.adminBg",
    text: "solarized.yellow",
    border: "activity.adminBorder",
    dotColor: "solarized.yellow",
  },
  error: {
    bg: "activity.dangerBg",
    text: "solarized.red",
    border: "activity.dangerBorder",
    dotColor: "solarized.red",
  },
  debug: {
    bg: "solarized.bgHighlight",
    text: "solarized.textEmphasized",
    border: "solarized.border",
    dotColor: "solarized.textEmphasized",
  },
};

const sizeStyles: Record<BadgeSize, string> = {
  xs: css({ px: "1.5", py: "0.5", fontSize: "9px", gap: "1" }),
  sm: css({ px: "2", py: "0.5", fontSize: "10px", gap: "1.5" }),
  md: css({ px: "2.5", py: "1", fontSize: "xs", gap: "1.5" }),
  lg: css({ px: "3", py: "1.5", fontSize: "sm", gap: "2" }),
};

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

const StyledBadgeSpan = styled("span", {
  base: {
    display: "inline-flex",
    alignItems: "center",
    fontWeight: "bold",
    letterSpacing: "wider",
    userSelect: "none",
    textDecoration: "none",
    borderWidth: "1px",
    borderStyle: "solid",
    lineHeight: "none",
    transition: "all 150ms cubic-bezier(0.2, 0, 0, 1)",
  },
});

const StyledBadgeAnchor = styled("a", {
  base: {
    display: "inline-flex",
    alignItems: "center",
    fontWeight: "bold",
    letterSpacing: "wider",
    userSelect: "none",
    textDecoration: "none",
    borderWidth: "1px",
    borderStyle: "solid",
    lineHeight: "none",
    transition: "all 150ms cubic-bezier(0.2, 0, 0, 1)",
  },
});

const StyledDot = styled("span", {
  base: {
    display: "inline-block",
    borderRadius: "full",
    flexShrink: 0,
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

function resolveBorderRadius(shape: BadgeShape): "full" | "none" | "md" | "xl" {
  if (shape === "pill") return "full";
  if (shape === "square") return "none";
  if (shape === "squircle") return "xl";
  return "md";
}

function resolveVariantCss(
  variant: BadgeVariant,
  resolvedTone: ToneStyle,
): string {
  if (variant === "glass") {
    return css({
      bg: "caelestia.glassBg",
      backdropFilter: "blur(16px)",
      color: "solarized.textEmphasized",
      borderColor: "caelestia.glassBorder",
      boxShadow: "caelestiaGlow",
    });
  }
  if (variant === "holo") {
    return css({
      bg: "caelestia.glassBg",
      backdropFilter: "blur(12px)",
      color: resolvedTone.text,
      borderColor: resolvedTone.border,
      boxShadow: "caelestiaGlow",
    });
  }
  if (variant === "scifi") {
    return css({
      fontFamily: "var(--font-mono)",
      letterSpacing: "wider",
      textTransform: "uppercase",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: resolvedTone.border,
      bg: resolvedTone.bg,
      color: resolvedTone.text,
    });
  }
  if (variant === "outline") {
    return css({
      bg: "transparent",
      color: resolvedTone.text,
      borderColor: resolvedTone.border,
    });
  }
  if (variant === "solid" || variant === "primary") {
    return css({
      bg: resolvedTone.text,
      color: "solarized.bg",
      borderColor: "transparent",
    });
  }
  if (variant === "secondary") {
    return css({
      bg: resolvedTone.bg,
      color: resolvedTone.text,
      borderColor: resolvedTone.border,
    });
  }
  return css({
    bg: resolvedTone.bg,
    color: resolvedTone.text,
    borderColor: resolvedTone.border,
  });
}

function resolveBaseRecipeVariant(
  variant: BadgeVariant,
): "solid" | "outline" | "subtle" {
  if (variant === "solid" || variant === "primary") return "solid";
  if (variant === "outline") return "outline";
  return "subtle";
}

function resolveBaseRecipeSize(size: BadgeSize): "sm" | "md" | "lg" {
  if (size === "xs" || size === "sm") return "sm";
  if (size === "lg") return "lg";
  return "md";
}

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
    const resolvedTone = toneStyles[tone] || toneStyles.primary;

    const baseRecipe = badge({
      size: resolveBaseRecipeSize(size),
      variant: resolveBaseRecipeVariant(variant),
    });

    const variantCss = resolveVariantCss(variant, resolvedTone);
    const borderRadius = resolveBorderRadius(shape);
    const isInteractive = interactive || Boolean(href);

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
            className={cx(
              dotSizeMap[size],
              css({ bg: resolvedTone.dotColor }),
              pulseDot && "animate-pulse",
            )}
            aria-hidden="true"
          />
        )}
        {icon && <StyledIcon data-testid="badge-icon">{icon}</StyledIcon>}
        {imagePosition === "left" && imageElement}
        {children && <StyledText>{children}</StyledText>}
        {imagePosition === "right" && imageElement}
      </>
    );

    const combinedClassName = cx(
      baseRecipe,
      "motion-tactile",
      css({
        fontFamily:
          variant === "scifi" ? "var(--font-mono)" : "var(--font-casual)",
        borderRadius,
      }),
      variantCss,
      sizeStyles[size],
      isInteractive &&
        css({
          cursor: "pointer",
          _hover: { transform: "translateY(-1px)", boxShadow: "sm" },
          _active: { transform: "translateY(0)" },
        }),
      className,
    );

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
