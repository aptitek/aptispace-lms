import React, {
  forwardRef,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { css, cx } from "styled-system/css";
import { badge } from "styled-system/recipes";

export type BadgeVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "subtle"
  | "glass"
  | "scifi";

export type BadgeTone =
  | "default"
  | "gold"
  | "cyan"
  | "green"
  | "danger"
  | "violet"
  | "magenta";

export type BadgeSize = "xs" | "sm" | "md" | "lg";
export type BadgeShape = "rounded" | "pill" | "square";

export interface BadgeProps extends HTMLAttributes<HTMLElement> {
  variant?: BadgeVariant;
  tone?: BadgeTone;
  size?: BadgeSize;
  shape?: BadgeShape;
  pill?: boolean;
  icon?: ReactNode;
  imageSrc?: string;
  imageAlt?: string;
  imagePosition?: "left" | "right";
  imageClassName?: string;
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

const toneStyles: Record<
  BadgeTone,
  {
    bg: string;
    text: string;
    border: string;
    dotClass: string;
  }
> = {
  default: {
    bg: "solarized.bgHighlight",
    text: "solarized.text",
    border: "solarized.border",
    dotClass: "bg-[var(--solarized-base01)] dark:bg-[var(--solarized-base1)]",
  },
  gold: {
    bg: "activity.adminBg",
    text: "solarized.yellow",
    border: "activity.adminBorder",
    dotClass: "bg-[var(--solarized-yellow)]",
  },
  cyan: {
    bg: "activity.studentBg",
    text: "solarized.cyan",
    border: "activity.studentBorder",
    dotClass: "bg-[var(--solarized-cyan)]",
  },
  green: {
    bg: "activity.submissionBg",
    text: "solarized.green",
    border: "activity.submissionBorder",
    dotClass: "bg-[var(--solarized-green)]",
  },
  danger: {
    bg: "activity.overdueBg",
    text: "solarized.red",
    border: "activity.overdueBorder",
    dotClass: "bg-[var(--solarized-red)]",
  },
  violet: {
    bg: "activity.discussionBg",
    text: "solarized.violet",
    border: "activity.discussionBorder",
    dotClass: "bg-[var(--solarized-violet)]",
  },
  magenta: {
    bg: "activity.quizBg",
    text: "solarized.magenta",
    border: "activity.quizBorder",
    dotClass: "bg-[var(--solarized-magenta)]",
  },
};

const sizeStyles: Record<BadgeSize, string> = {
  xs: css({ px: "1.5", py: "0.5", fontSize: "9px", gap: "1" }),
  sm: css({ px: "2", py: "0.5", fontSize: "10px", gap: "1.5" }),
  md: css({ px: "2.5", py: "1", fontSize: "xs", gap: "1.5" }),
  lg: css({ px: "3", py: "1.5", fontSize: "sm", gap: "2" }),
};

const dotSizeMap: Record<BadgeSize, string> = {
  xs: "w-1.5 h-1.5",
  sm: "w-2 h-2",
  md: "w-2.5 h-2.5",
  lg: "w-3 h-3",
};

const imageSizeMap: Record<BadgeSize, string> = {
  xs: "h-2.5 w-auto max-h-2.5",
  sm: "h-3.5 w-auto max-h-3.5",
  md: "h-4 w-auto max-h-4",
  lg: "h-5 w-auto max-h-5",
};

function resolveBorderRadius(isPill: boolean, isSquare: boolean): "full" | "none" | "md" {
  if (isPill) return "full";
  if (isSquare) return "none";
  return "md";
}

function resolveVariantCss(
  variant: BadgeVariant,
  resolvedTone: (typeof toneStyles)[BadgeTone],
): string {
  if (variant === "glass") {
    return css({
      bg: "caelestia.glassBg",
      backdropFilter: "blur(20px)",
      color: "solarized.textEmphasized",
      borderColor: "caelestia.glassBorder",
      boxShadow: "0 2px 8px rgba(38, 139, 210, 0.15)",
    });
  }
  if (variant === "scifi") {
    return cx(
      "font-mono tracking-wider uppercase",
      css({
        borderWidth: "1px",
        borderStyle: "solid",
        borderColor: resolvedTone.border,
        bg: resolvedTone.bg,
        color: resolvedTone.text,
      }),
    );
  }
  if (variant === "outline") {
    return css({
      bg: "transparent",
      color: resolvedTone.text,
      borderColor: resolvedTone.border,
    });
  }
  if (variant === "primary") {
    return css({
      bg: resolvedTone.text,
      color: "solarized.bg",
      borderColor: "transparent",
    });
  }
  return css({
    bg: resolvedTone.bg,
    color: resolvedTone.text,
    borderColor: resolvedTone.border,
  });
}

function resolveBaseRecipeVariant(variant: BadgeVariant): "solid" | "outline" | "subtle" {
  if (variant === "primary") return "solid";
  if (variant === "outline") return "outline";
  return "subtle";
}

function resolveBaseRecipeSize(size: BadgeSize): "sm" | "md" {
  if (size === "xs" || size === "sm") return "sm";
  return "md";
}

export const Badge = forwardRef<HTMLElement, BadgeProps>(
  (
    {
      variant = "subtle",
      tone = "default",
      size = "sm",
      shape = "rounded",
      pill = false,
      icon,
      imageSrc,
      imageAlt,
      imagePosition = "right",
      imageClassName = "",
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
    const isPill = pill || shape === "pill";
    const isSquare = shape === "square";
    const resolvedTone = toneStyles[tone] || toneStyles.default;

    const baseRecipe = badge({
      size: resolveBaseRecipeSize(size),
      variant: resolveBaseRecipeVariant(variant),
    });

    const variantCss = resolveVariantCss(variant, resolvedTone);
    const borderRadius = resolveBorderRadius(isPill, isSquare);
    const isInteractive = interactive || Boolean(href);

    const imageElement = imageSrc ? (
      <img
        src={imageSrc}
        alt={imageAlt || ""}
        data-testid="badge-image"
        className={cx("inline-block object-contain shrink-0", imageSizeMap[size], imageClassName)}
      />
    ) : null;

    const content = (
      <>
        {showDot && (
          <span
            data-testid="badge-dot"
            className={cx(
              "shrink-0 rounded-full",
              dotSizeMap[size],
              resolvedTone.dotClass,
              pulseDot && "animate-pulse",
            )}
            aria-hidden="true"
          />
        )}
        {icon && (
          <span className={css({ display: "inline-flex", flexShrink: 0 })} data-testid="badge-icon">
            {icon}
          </span>
        )}
        {imagePosition === "left" && imageElement}
        {children && <span>{children}</span>}
        {imagePosition === "right" && imageElement}
      </>
    );

    const combinedClassName = cx(
      baseRecipe,
      "motion-tactile",
      css({
        display: "inline-flex",
        alignItems: "center",
        fontFamily: variant === "scifi" ? "var(--font-mono)" : "var(--font-casual)",
        fontWeight: "bold",
        letterSpacing: "wider",
        userSelect: "none",
        textDecoration: "none",
        borderWidth: "1px",
        borderStyle: "solid",
        borderRadius,
        transition: "all 150ms var(--md-sys-motion-easing-standard)",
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
      const resolvedRel = target === "_blank" && !rel ? "noopener noreferrer" : rel;
      return (
        <a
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
        </a>
      );
    }

    return (
      <span
        ref={ref as React.Ref<HTMLSpanElement>}
        data-testid={dataTestId}
        data-variant={variant}
        data-tone={tone}
        data-size={size}
        className={combinedClassName}
        {...props}
      >
        {content}
      </span>
    );
  },
);

Badge.displayName = "Badge";

export const PillBadge: React.FC<
  Omit<BadgeProps, "shape" | "pill" | "variant"> & { variant?: string }
> = ({ variant, ...props }) => {
  let mappedVariant: BadgeVariant = "subtle";
  let mappedTone: BadgeTone = "default";

  if (variant === "glass") {
    mappedVariant = "glass";
  } else if (variant === "gold") {
    mappedTone = "gold";
  } else if (variant === "cyan" || variant === "blue") {
    mappedTone = "cyan";
  } else if (variant === "green") {
    mappedTone = "green";
  } else if (variant === "magenta") {
    mappedTone = "magenta";
  } else if (variant === "violet") {
    mappedTone = "violet";
  } else if (
    variant === "primary" ||
    variant === "secondary" ||
    variant === "outline" ||
    variant === "subtle" ||
    variant === "scifi"
  ) {
    mappedVariant = variant;
  }

  return <Badge pill variant={mappedVariant} tone={mappedTone} {...props} />;
};

export const AcademicYearBadge: React.FC<{
  year: string;
  className?: string;
  "data-testid"?: string;
}> = ({ year, className = "", "data-testid": dataTestId = "academic-year-badge" }) => (
  <Badge
    pill
    variant="subtle"
    tone="cyan"
    size="xs"
    className={cx("font-mono font-bold tracking-widest", className)}
    data-testid={dataTestId}
  >
    {year}
  </Badge>
);

export const InstitutionBadge: React.FC<{
  institutionName: string;
  subTitle?: string;
  className?: string;
}> = ({ institutionName, subTitle, className = "" }) => (
  <div className={cx("flex flex-col", className)} data-testid="institution-badge">
    <span className="text-[10px] sm:text-xs font-bold font-mono tracking-wider uppercase text-[var(--solarized-cyan)]">
      {institutionName}
    </span>
    {subTitle && (
      <span className="text-[8px] sm:text-[9px] font-mono text-[var(--solarized-base01)] dark:text-[var(--solarized-base1)]">
        {subTitle}
      </span>
    )}
  </div>
);

export const SciFiAccessBadge: React.FC<
  Omit<BadgeProps, "variant"> & { variant?: "green" | "yellow" | "red" | "cyan" }
> = ({ variant = "green", ...props }) => {
  let mappedTone: BadgeTone = "green";
  if (variant === "yellow") mappedTone = "gold";
  if (variant === "red") mappedTone = "danger";
  if (variant === "cyan") mappedTone = "cyan";

  return <Badge variant="scifi" tone={mappedTone} {...props} />;
};

export const UsernameBadge: React.FC<{
  username: string;
  className?: string;
}> = ({ username, className = "" }) => (
  <Badge
    variant="subtle"
    tone="default"
    size="xs"
    className={cx("font-mono", className)}
    data-testid="username-badge"
  >
    {username}
  </Badge>
);
