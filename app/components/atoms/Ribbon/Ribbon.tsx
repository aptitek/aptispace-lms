import React, { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { css, cx } from "styled-system/css";
import { ribbon, type RibbonVariantProps } from "styled-system/recipes";

export type RibbonPosition =
  "top-right" | "top-left" | "bottom-right" | "bottom-left";

export type RibbonVariant =
  | "pink"
  | "cyan"
  | "blue"
  | "yellow"
  | "violet"
  | "primary"
  | "secondary"
  | "success"
  | "warning"
  | "error";

export type RibbonSize = "sm" | "md" | "lg";

export interface RibbonProps
  extends
    Omit<HTMLAttributes<HTMLDivElement>, "color">,
    Omit<RibbonVariantProps, "position" | "variant" | "size" | "tone"> {
  children?: ReactNode;
  text?: string;
  position?: RibbonPosition;
  variant?: RibbonVariant;
  tone?: RibbonVariant;
  size?: RibbonSize;
  bannerClassName?: string;
  "data-testid"?: string;
}

const wrapperBaseStyle = css({
  position: "absolute",
  overflow: "hidden",
  pointerEvents: "none",
  zIndex: "10",
  userSelect: "none",
});

const positionWrapperMap: Record<RibbonPosition, string> = {
  "top-right": css({ top: "0", right: "0", borderTopRightRadius: "inherit" }),
  "top-left": css({ top: "0", left: "0", borderTopLeftRadius: "inherit" }),
  "bottom-right": css({
    bottom: "0",
    right: "0",
    borderBottomRightRadius: "inherit",
  }),
  "bottom-left": css({
    bottom: "0",
    left: "0",
    borderBottomLeftRadius: "inherit",
  }),
};

const sizeWrapperMap: Record<RibbonSize, string> = {
  sm: css({ width: "80px", height: "80px" }),
  md: css({ width: "96px", height: "96px" }),
  lg: css({ width: "112px", height: "112px" }),
};

export const Ribbon = forwardRef<HTMLDivElement, RibbonProps>(
  (
    {
      children,
      text = "ALPHA",
      position = "top-right",
      variant = "pink",
      tone,
      size = "md",
      className,
      bannerClassName,
      "data-testid": dataTestId = "ribbon",
      "aria-label": ariaLabel,
      ...props
    },
    ref,
  ) => {
    /* eslint-disable @pandacss/no-dynamic-styling */
    const bannerRecipeClass = ribbon({
      position,
      variant,
      tone,
      size,
    });
    /* eslint-enable @pandacss/no-dynamic-styling */

    const labelText = typeof text === "string" ? text : "Status ribbon";
    const resolvedAriaLabel = ariaLabel || `Status: ${labelText}`;
    const activeVisualVariant = tone ?? variant;

    return (
      <div
        ref={ref}
        aria-label={resolvedAriaLabel}
        data-testid={dataTestId}
        data-position={position}
        data-variant={activeVisualVariant}
        data-size={size}
        className={cx(
          wrapperBaseStyle,
          positionWrapperMap[position],
          sizeWrapperMap[size],
          className,
        )}
        {...props}
      >
        <span
          data-testid={`${dataTestId}-banner`}
          className={cx(bannerRecipeClass, bannerClassName)}
        >
          {children || text}
        </span>
      </div>
    );
  },
);

Ribbon.displayName = "Ribbon";
