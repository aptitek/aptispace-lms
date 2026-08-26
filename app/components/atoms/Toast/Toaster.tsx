import React from "react";
import {
  Toaster as SonnerToaster,
  type ToasterProps as SonnerProps,
} from "sonner";
import { useTheme } from "~/context/ThemeContext";

export interface ToasterProps extends SonnerProps {
  "data-testid"?: string;
}

export const Toaster: React.FC<ToasterProps> = ({
  "data-testid": dataTestId = "sonner-toaster",
  ...props
}) => {
  const { resolvedColorMode } = useTheme();

  return (
    <SonnerToaster
      theme={resolvedColorMode}
      className="toaster group"
      toastOptions={{
        classNames: {
          toast:
            "group toast group-[.toaster]:bg-[var(--colors-bg-surface)] group-[.toaster]:text-[var(--colors-fg-default)] group-[.toaster]:border-[var(--colors-border-default)] group-[.toaster]:shadow-lg group-[.toaster]:rounded-xl font-sans",
          description: "group-[.toast]:text-[var(--colors-fg-muted)]",
          actionButton:
            "group-[.toast]:bg-[var(--colors-accent-default)] group-[.toast]:text-[var(--colors-accent-fg)]",
          cancelButton:
            "group-[.toast]:bg-[var(--colors-bg-canvas)] group-[.toast]:text-[var(--colors-fg-muted)]",
          error:
            "group-[.toaster]:bg-[var(--colors-status-error-bg)] group-[.toaster]:text-[var(--colors-status-error-fg)] group-[.toaster]:border-[var(--colors-status-error-border)]",
          success:
            "group-[.toaster]:bg-[var(--colors-status-success-bg)] group-[.toaster]:text-[var(--colors-status-success-fg)] group-[.toaster]:border-[var(--colors-status-success-border)]",
          warning:
            "group-[.toaster]:bg-[var(--colors-status-warning-bg)] group-[.toaster]:text-[var(--colors-status-warning-fg)] group-[.toaster]:border-[var(--colors-status-warning-border)]",
          info: "group-[.toaster]:bg-[var(--colors-status-info-bg)] group-[.toaster]:text-[var(--colors-status-info-fg)] group-[.toaster]:border-[var(--colors-status-info-border)]",
        },
      }}
      data-testid={dataTestId}
      {...props}
    />
  );
};

export { toast } from "sonner";
