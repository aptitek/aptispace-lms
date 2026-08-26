import React, {
  forwardRef,
  useId,
  type InputHTMLAttributes,
  type ReactNode,
} from "react";
import { cx } from "styled-system/css";
import { FieldLabel, type FieldLabelVariant } from "../FieldLabel/FieldLabel";
import { FieldHelperText, type FieldHelperStatus } from "../FieldHelperText/FieldHelperText";

export type TextFieldVariant = "liquid-glass" | "filled" | "outlined";
export type TextFieldSize = "sm" | "md" | "lg";
export type TextFieldRounding = "full" | "xl" | "lg";

export interface TextFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  label?: ReactNode;
  labelVariant?: FieldLabelVariant;
  helperText?: ReactNode;
  status?: FieldHelperStatus;
  variant?: TextFieldVariant;
  size?: TextFieldSize;
  rounding?: TextFieldRounding;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  badge?: ReactNode;
  className?: string;
  wrapperClassName?: string;
  "data-testid"?: string;
}

const variantClassMap: Record<TextFieldVariant, string> = {
  "liquid-glass": "field-input-wrapper--liquid-glass",
  filled: "field-input-wrapper--filled",
  outlined: "field-input-wrapper--outlined",
};

const roundingClassMap: Record<TextFieldRounding, string> = {
  full: "",
  xl: "field-input-wrapper--rounded-xl",
  lg: "field-input-wrapper--rounded-lg",
};

const sizeClassMap: Record<TextFieldSize, string> = {
  sm: "field-native-input--sm",
  md: "",
  lg: "field-native-input--lg",
};

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(
  (
    {
      id: customId,
      label,
      labelVariant = "default",
      helperText,
      status = "idle",
      variant = "liquid-glass",
      size = "md",
      rounding = "full",
      leadingIcon,
      trailingIcon,
      badge,
      required = false,
      disabled = false,
      className,
      wrapperClassName,
      "data-testid": dataTestId = "text-field",
      ...inputProps
    },
    ref,
  ) => {
    const generatedId = useId();
    const inputId = customId || generatedId;
    const isError = status === "error";

    return (
      <div className={cx("field-group", className)} data-testid={`${dataTestId}-group`}>
        {label && (
          <FieldLabel
            htmlFor={inputId}
            variant={labelVariant}
            required={required}
            badge={badge}
            data-testid={`${dataTestId}-label`}
          >
            {label}
          </FieldLabel>
        )}

        <div
          className={cx(
            "field-input-wrapper motion-tactile",
            variantClassMap[variant],
            roundingClassMap[rounding],
            isError && "field-input-wrapper--error",
            disabled && "field-input-wrapper--disabled",
            wrapperClassName,
          )}
          data-testid={`${dataTestId}-wrapper`}
        >
          {leadingIcon && (
            <span className="field-slot-leading" data-testid={`${dataTestId}-leading-icon`}>
              {leadingIcon}
            </span>
          )}

          <input
            ref={ref}
            id={inputId}
            disabled={disabled}
            required={required}
            aria-invalid={isError ? "true" : undefined}
            data-testid={dataTestId}
            className={cx("field-native-input", sizeClassMap[size])}
            {...inputProps}
          />

          {trailingIcon && (
            <span className="field-slot-trailing" data-testid={`${dataTestId}-trailing-icon`}>
              {trailingIcon}
            </span>
          )}
        </div>

        {helperText && (
          <FieldHelperText status={status} data-testid={`${dataTestId}-helper`}>
            {helperText}
          </FieldHelperText>
        )}
      </div>
    );
  },
);

TextField.displayName = "TextField";
