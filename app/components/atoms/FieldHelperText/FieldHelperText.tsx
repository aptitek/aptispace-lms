import React, { type HTMLAttributes, type ReactNode } from "react";
import { Info, AlertCircle, CheckCircle2 } from "lucide-react";
import { cx } from "styled-system/css";

export type FieldHelperStatus = "idle" | "error" | "success" | "info";

export interface FieldHelperTextProps extends HTMLAttributes<HTMLParagraphElement> {
  status?: FieldHelperStatus;
  icon?: ReactNode;
  showIcon?: boolean;
  children: ReactNode;
  className?: string;
  "data-testid"?: string;
}

const statusClassMap: Record<FieldHelperStatus, string> = {
  idle: "",
  error: "field-helper--error",
  success: "field-helper--success",
  info: "field-helper--info",
};

const defaultIcons: Record<FieldHelperStatus, ReactNode> = {
  idle: null,
  error: <AlertCircle size={13} aria-hidden="true" />,
  success: <CheckCircle2 size={13} aria-hidden="true" />,
  info: <Info size={13} aria-hidden="true" />,
};

export const FieldHelperText: React.FC<FieldHelperTextProps> = ({
  status = "idle",
  icon,
  showIcon = true,
  children,
  className,
  "data-testid": dataTestId = "field-helper-text",
  ...props
}) => {
  let resolvedIcon: ReactNode = null;
  if (icon !== undefined) {
    resolvedIcon = icon;
  } else if (showIcon) {
    resolvedIcon = defaultIcons[status];
  }

  return (
    <p
      data-testid={dataTestId}
      role={status === "error" ? "alert" : undefined}
      className={cx(
        "field-helper motion-fade-through",
        statusClassMap[status],
        className,
      )}
      {...props}
    >
      {resolvedIcon && (
        <span className="shrink-0 inline-flex items-center" data-testid="field-helper-icon">
          {resolvedIcon}
        </span>
      )}
      <span>{children}</span>
    </p>
  );
};


FieldHelperText.displayName = "FieldHelperText";
