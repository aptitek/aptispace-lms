import React, { type LabelHTMLAttributes, type ReactNode } from "react";
import { cx } from "styled-system/css";

export type FieldLabelSize = "xs" | "sm" | "md";
export type FieldLabelVariant = "default" | "mono" | "scifi" | "glass";

export interface FieldLabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  size?: FieldLabelSize;
  variant?: FieldLabelVariant;
  required?: boolean;
  requiredIndicator?: ReactNode;
  badge?: ReactNode;
  children: ReactNode;
  className?: string;
  "data-testid"?: string;
}

const sizeClassMap: Record<FieldLabelSize, string> = {
  xs: "field-label--xs",
  sm: "field-label--sm",
  md: "field-label--md",
};

const variantClassMap: Record<FieldLabelVariant, string> = {
  default: "",
  mono: "field-label--mono",
  scifi: "field-label--scifi",
  glass: "field-label--glass",
};

export const FieldLabel: React.FC<FieldLabelProps> = ({
  size = "sm",
  variant = "default",
  required = false,
  requiredIndicator,
  badge,
  children,
  className,
  "data-testid": dataTestId = "field-label",
  ...props
}) => {
  return (
    <label
      data-testid={dataTestId}
      className={cx(
        "field-label",
        sizeClassMap[size],
        variantClassMap[variant],
        className,
      )}
      {...props}
    >
      <span>{children}</span>
      {required && (
        <span
          data-testid="required-star"
          className="field-label__required-star"
          aria-hidden="true"
        >
          {requiredIndicator || "★"}
        </span>
      )}
      {badge && <span className="field-label__badge">{badge}</span>}
    </label>
  );
};

FieldLabel.displayName = "FieldLabel";
