import React, { type ButtonHTMLAttributes, type ReactNode } from "react";
import { cx } from "styled-system/css";
import { styled } from "styled-system/jsx";
import { button, type ButtonVariantProps } from "styled-system/recipes";

import { Icon, type IconName } from "~/components/atoms/Icon";

export interface ButtonProps
  extends
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, "color">,
    ButtonVariantProps {
  isLoading?: boolean;
  leftIcon?: IconName | ReactNode;
  rightIcon?: IconName | ReactNode;
  children: ReactNode;
}

const StyledButton = styled("button", {
  base: {
    cursor: "pointer",
    userSelect: "none",
    fontFamily: "var(--font-casual)",
    _disabled: {
      opacity: 0.5,
      cursor: "not-allowed",
      pointerEvents: "none",
      transform: "none",
    },
    _focusVisible: {
      outline: "none",
      ringWidth: "2px",
      ringColor: "border.focus",
    },
  },
});

const StyledSpinner = styled("span", {
  base: {
    position: "relative",
    zIndex: 2,
    animation: "spin 1s linear infinite",
    display: "inline-block",
    width: "1rem",
    height: "1rem",
    borderWidth: "2px",
    borderStyle: "solid",
    borderColor: "fg.default",
    borderTopColor: "transparent",
    borderRadius: "full",
    flexShrink: 0,
  },
});

const StyledIconWrap = styled("span", {
  base: {
    position: "relative",
    zIndex: 2,
    display: "inline-flex",
    flexShrink: 0,
    transition: "transform 200ms cubic-bezier(0.2, 0, 0, 1)",
    _groupHover: {
      transform: "scale(1.06)",
    },
  },
});

const StyledButtonContent = styled("span", {
  base: {
    position: "relative",
    zIndex: 2,
    display: "inline-flex",
    alignItems: "center",
    gap: "inherit",
  },
});

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      shape = "rounded",
      material = "solid",
      color = "default",
      size = "md",
      isLoading = false,
      leftIcon,
      rightIcon,
      disabled,
      className,
      children,
      ...props
    },
    ref,
  ) => {
    /* eslint-disable @pandacss/no-dynamic-styling */
    const buttonClasses = button({
      shape,
      material,
      color,
      size,
    });
    /* eslint-enable @pandacss/no-dynamic-styling */

    const renderIconContent = (icon: IconName | ReactNode) => {
      if (typeof icon === "string") {
        return <Icon name={icon} size={size} />;
      }
      return icon;
    };

    const renderLeading = () => {
      if (isLoading) {
        return <StyledSpinner />;
      }
      if (leftIcon) {
        return <StyledIconWrap>{renderIconContent(leftIcon)}</StyledIconWrap>;
      }
      return null;
    };

    const renderTrailing = () => {
      if (!isLoading && rightIcon) {
        return <StyledIconWrap>{renderIconContent(rightIcon)}</StyledIconWrap>;
      }
      return null;
    };

    return (
      <StyledButton
        ref={ref}
        disabled={disabled || isLoading}
        data-shape={shape}
        data-material={material}
        data-color={color}
        data-size={size}
        className={cx(buttonClasses, className)}
        {...props}
      >
        {renderLeading()}
        <StyledButtonContent>{children}</StyledButtonContent>
        {renderTrailing()}
      </StyledButton>
    );
  },
);

Button.displayName = "Button";
