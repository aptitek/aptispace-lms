import React, { type ReactNode } from "react";
import { cx } from "styled-system/css";
import { styled } from "styled-system/jsx";
import {
  dividerSlot,
  type DividerSlotVariantProps,
} from "styled-system/recipes";

export type DividerOrientation = "horizontal" | "vertical";
export type DividerVariant = NonNullable<DividerSlotVariantProps["variant"]>;

export interface DividerProps
  extends
    Omit<React.HTMLAttributes<HTMLDivElement>, "color">,
    DividerSlotVariantProps {
  children?: ReactNode;
  className?: string;
  "data-testid"?: string;
}

const StyledDividerRoot = styled("div");
const StyledDividerLine = styled("div");
const StyledDividerLabel = styled("span");

export const Divider: React.FC<DividerProps> = ({
  children,
  orientation = "horizontal",
  variant = "solid",
  className,
  "data-testid": dataTestId = "divider",
  ...props
}) => {
  const slots = dividerSlot({ orientation, variant });

  if (!children) {
    return (
      <StyledDividerRoot
        role="separator"
        aria-orientation={
          orientation === "vertical" ? "vertical" : "horizontal"
        }
        data-testid={dataTestId}
        className={cx(slots.root, className)}
        {...props}
      >
        <StyledDividerLine className={slots.line} />
      </StyledDividerRoot>
    );
  }

  return (
    <StyledDividerRoot
      role="separator"
      aria-orientation={orientation === "vertical" ? "vertical" : "horizontal"}
      data-testid={dataTestId}
      className={cx(slots.root, className)}
      {...props}
    >
      <StyledDividerLine className={slots.line} />
      <StyledDividerLabel
        data-testid={`${dataTestId}-content`}
        className={slots.label}
      >
        {children}
      </StyledDividerLabel>
      <StyledDividerLine className={slots.line} />
    </StyledDividerRoot>
  );
};
