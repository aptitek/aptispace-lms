import React, { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import * as LucideIcons from "lucide-react";
import * as TablerIcons from "@tabler/icons-react";
import { cx } from "styled-system/css";
import { styled } from "styled-system/jsx";
import { icon, type IconVariantProps } from "styled-system/recipes";

/**
 * All Lucide & Tabler icon names represented as strict string union
 */
export type LucideIconName = keyof typeof LucideIcons;
export type TablerIconName = keyof typeof TablerIcons;
export type IconName = LucideIconName | TablerIconName;
export type IconSize = NonNullable<IconVariantProps["size"]>;

const DEFAULT_STROKE_WIDTH = 2;
const TABLER_PREFIX_LENGTH = 4;

export interface IconProps
  extends
    Omit<HTMLAttributes<HTMLElement>, "children" | "color">,
    IconVariantProps {
  /**
   * Name/ID of the Lucide or Tabler icon to render (e.g. "Sparkles", "IconSparkles", "Shield", "IconShield")
   */
  name?: IconName | string;
  /**
   * Stroke width of the icon
   */
  strokeWidth?: number;
  /**
   * Color override (semantic token or CSS color)
   */
  color?: string;
  /**
   * Custom ReactNode or SVG to render instead of/alongside icon lookup
   */
  children?: ReactNode;
  /**
   * Optional CSS class
   */
  className?: string;
}

const StyledIconSpan = styled("span");

/**
 * Helper to resolve icon component from Lucide or Tabler
 */
function resolveIconComponent(
  name: string,
): React.ComponentType<Record<string, unknown>> | null {
  // 1. Try direct Lucide lookup
  const lucideMap = LucideIcons as unknown as Record<
    string,
    React.ComponentType<Record<string, unknown>>
  >;
  if (lucideMap[name]) {
    return lucideMap[name];
  }

  // 2. Try direct Tabler lookup
  const tablerMap = TablerIcons as unknown as Record<
    string,
    React.ComponentType<Record<string, unknown>>
  >;
  if (tablerMap[name]) {
    return tablerMap[name];
  }

  // 3. Try prefix conversions (e.g. "Shield" -> "IconShield", or "IconShield" -> "Shield")
  if (name.startsWith("Icon")) {
    const withoutPrefix = name.slice(TABLER_PREFIX_LENGTH);
    if (lucideMap[withoutPrefix]) {
      return lucideMap[withoutPrefix];
    }
  } else {
    const withTablerPrefix = `Icon${name}`;
    if (tablerMap[withTablerPrefix]) {
      return tablerMap[withTablerPrefix];
    }
  }

  return null;
}

/**
 * Universal Icon Component
 *
 * Provides a unified way to render icons throughout the application using either:
 * 1. An icon ID/name string from Lucide or Tabler (`name="Sparkles"` or `name="IconHeart"`)
 * 2. A direct child element or custom SVG (`<Icon><CustomSvg /></Icon>`)
 */
export const Icon = forwardRef<HTMLElement, IconProps>(
  (
    {
      name,
      size = "md",
      strokeWidth = DEFAULT_STROKE_WIDTH,
      color,
      children,
      className,
      ...props
    },
    ref,
  ) => {
    const iconClass = icon({ size });

    // If explicit children/ReactNode is provided, render it directly within the wrapper
    if (children) {
      return (
        <StyledIconSpan
          ref={ref}
          className={cx(iconClass, className)}
          aria-hidden="true"
          {...props}
        >
          {children}
        </StyledIconSpan>
      );
    }

    if (!name) {
      return null;
    }

    // Lookup icon from Lucide or Tabler icon libraries
    const IconComponent = resolveIconComponent(name);

    if (!IconComponent) {
      // Fallback if icon name is not found
      return (
        <StyledIconSpan
          ref={ref}
          className={cx(iconClass, "ui-icon--missing", className)}
          aria-hidden="true"
          {...props}
        />
      );
    }

    return (
      <StyledIconSpan
        ref={ref}
        className={cx(iconClass, className)}
        aria-hidden="true"
        {...props}
      >
        <IconComponent
          className="w-full h-full"
          strokeWidth={strokeWidth}
          color={color}
        />
      </StyledIconSpan>
    );
  },
);

Icon.displayName = "Icon";
