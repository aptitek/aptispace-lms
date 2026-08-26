import React, { type ReactNode } from "react";
import { styled } from "styled-system/jsx";
import { css } from "styled-system/css";

export type DividerOrientation = "horizontal" | "vertical";
export type DividerVariant = "solid" | "dashed" | "subtle";

export interface DividerProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  orientation?: DividerOrientation;
  variant?: DividerVariant;
  className?: string;
  "data-testid"?: string;
}

const StyledDividerRoot = styled("div", {
  base: {
    display: "flex",
    alignItems: "center",
    width: "full",
    color: "fg.muted",
  },
  variants: {
    orientation: {
      horizontal: {
        flexDirection: "row",
        my: "4",
      },
      vertical: {
        flexDirection: "column",
        height: "full",
        mx: "4",
      },
    },
  },
  defaultVariants: {
    orientation: "horizontal",
  },
});

const StyledDividerLine = styled("div", {
  base: {
    flex: "1 1 0%",
    borderColor: "border.default",
    borderWidth: "0",
  },
  variants: {
    orientation: {
      horizontal: {
        borderTopWidth: "1px",
      },
      vertical: {
        borderLeftWidth: "1px",
        height: "full",
      },
    },
    variant: {
      solid: {
        borderStyle: "solid",
        opacity: "1",
      },
      dashed: {
        borderStyle: "dashed",
        opacity: "1",
      },
      subtle: {
        borderStyle: "solid",
        opacity: "0.5",
      },
    },
  },
  defaultVariants: {
    orientation: "horizontal",
    variant: "solid",
  },
});

const textStyle = css({
  px: "3",
  fontSize: "2xs",
  fontFamily: "var(--font-mono)",
  fontWeight: "bold",
  letterSpacing: "widest",
  textTransform: "uppercase",
  color: "fg.muted",
  display: "inline-flex",
  alignItems: "center",
  gap: "1.5",
  flexShrink: 0,
});

export const Divider: React.FC<DividerProps> = ({
  children,
  orientation = "horizontal",
  variant = "solid",
  className,
  "data-testid": dataTestId = "divider",
  ...props
}) => {
  if (!children) {
    return (
      <StyledDividerRoot
        role="separator"
        aria-orientation={orientation}
        orientation={orientation}
        data-testid={dataTestId}
        className={className}
        {...props}
      >
        <StyledDividerLine orientation={orientation} variant={variant} />
      </StyledDividerRoot>
    );
  }

  return (
    <StyledDividerRoot
      role="separator"
      aria-orientation={orientation}
      orientation={orientation}
      data-testid={dataTestId}
      className={className}
      {...props}
    >
      <StyledDividerLine orientation={orientation} variant={variant} />
      <span data-testid={`${dataTestId}-content`} className={textStyle}>
        {children}
      </span>
      <StyledDividerLine orientation={orientation} variant={variant} />
    </StyledDividerRoot>
  );
};
