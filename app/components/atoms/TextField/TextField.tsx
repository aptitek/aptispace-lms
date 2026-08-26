import React, {
  forwardRef,
  useId,
  type InputHTMLAttributes,
  type ReactNode,
} from "react";
import { css, cx } from "styled-system/css";
import { styled } from "styled-system/jsx";
import { fieldInput } from "styled-system/recipes";
import { Label, type LabelVariant } from "../Label/Label";

export type TextFieldVariant = "liquid-glass" | "filled" | "outlined";
export type TextFieldSize = "sm" | "md" | "lg";
export type TextFieldRounding = "full" | "xl" | "lg" | "md";
export type TextFieldStatus = "idle" | "error" | "success" | "info";

export interface TextFieldProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "size"
> {
  label?: ReactNode;
  labelVariant?: LabelVariant;
  helperText?: ReactNode;
  status?: TextFieldStatus;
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

const StyledGroup = styled("div", {
  base: {
    display: "flex",
    flexDirection: "column",
    gap: "1.5",
    width: "full",
  },
});

const StyledInputWrapper = styled("div");

const StyledNativeInput = styled("input", {
  base: {
    flex: "1 1 0%",
    bg: "transparent",
    border: "none",
    outline: "none",
    color: "fg.default",
    fontFamily: "inherit",
    width: "full",
    _placeholder: {
      color: "fg.muted",
    },
    _disabled: {
      cursor: "not-allowed",
    },
  },
});

const StyledSlot = styled("span", {
  base: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    color: "fg.muted",
  },
});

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

    const recipeClass = fieldInput({
      variant,
      rounding,
      size,
      status,
      disabled,
    });

    return (
      <StyledGroup className={className} data-testid={`${dataTestId}-group`}>
        {label && (
          <Label
            htmlFor={inputId}
            variant={labelVariant}
            required={required}
            badge={badge}
            data-testid={`${dataTestId}-label`}
          >
            {label}
          </Label>
        )}

        <StyledInputWrapper
          className={cx(recipeClass, wrapperClassName)}
          data-testid={`${dataTestId}-wrapper`}
          data-variant={variant}
          data-status={status}
          data-rounding={rounding}
          data-size={size}
        >
          {leadingIcon && (
            <StyledSlot
              className={css({ mr: "2" })}
              data-testid={`${dataTestId}-leading-icon`}
            >
              {leadingIcon}
            </StyledSlot>
          )}

          <StyledNativeInput
            ref={ref}
            id={inputId}
            disabled={disabled}
            required={required}
            aria-invalid={isError ? "true" : undefined}
            data-testid={dataTestId}
            {...inputProps}
          />

          {trailingIcon && (
            <StyledSlot
              className={css({ ml: "2" })}
              data-testid={`${dataTestId}-trailing-icon`}
            >
              {trailingIcon}
            </StyledSlot>
          )}
        </StyledInputWrapper>

        {helperText && (
          <Label
            htmlFor={inputId}
            variant="default"
            size="xs"
            errorText={isError ? helperText : undefined}
            helperText={!isError ? helperText : undefined}
            data-testid={`${dataTestId}-helper`}
          />
        )}
      </StyledGroup>
    );
  },
);

TextField.displayName = "TextField";
