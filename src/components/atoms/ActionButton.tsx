import type { MouseEventHandler } from "react";
import { cva } from "styled-system/css";

const actionButtonRecipe = cva({
  base: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    maxWidth: "full",
    textAlign: "center",
    minHeight: "touch",
    paddingInline: "5",
    paddingBlock: "2",
    borderRadius: "full",
    borderWidth: "thin",
    borderStyle: "solid",
    fontSize: "md",
    fontWeight: "600",
    cursor: "pointer",
    transitionDuration: "short3",
    transitionTimingFunction: "expressiveFastEffects",
  },
  variants: {
    tone: {
      primary: {
        bg: "primary",
        color: "onPrimary",
        borderColor: "primary",
      },
      secondary: {
        bg: "secondaryContainer",
        color: "onSecondaryContainer",
        borderColor: "outlineVariant",
      },
      danger: {
        bg: "errorContainer",
        color: "onErrorContainer",
        borderColor: "error",
      },
    },
  },
  defaultVariants: {
    tone: "primary",
  },
});

export function ActionButton(props: {
  readonly label: string;
  readonly buttonType?: "button" | "submit";
  readonly tone?: "primary" | "secondary" | "danger";
  readonly disabled?: boolean;
  readonly ariaLabel?: string;
  readonly dataTestId?: string;
  readonly onClick?: MouseEventHandler<HTMLButtonElement>;
}) {
  const className = actionButtonRecipe({ tone: props.tone ?? "primary" });
  return (
    <button
      type={props.buttonType ?? "button"}
      className={className}
      disabled={props.disabled}
      aria-label={props.ariaLabel ?? props.label}
      data-testid={props.dataTestId}
      onClick={props.onClick}
    >
      {props.label}
    </button>
  );
}
