import React from "react";
import {
  Toaster as SonnerToaster,
  type ToasterProps as SonnerProps,
} from "sonner";
import { useTheme } from "~/context/ThemeContext";

const TOAST_DURATION_MS = 6000;

export interface ToasterProps extends SonnerProps {
  "data-testid"?: string;
}

export const Toaster: React.FC<ToasterProps> = ({
  "data-testid": dataTestId = "sonner-toaster",
  className,
  ...props
}) => {
  const { resolvedColorMode } = useTheme();

  return (
    <SonnerToaster
      theme={resolvedColorMode}
      duration={TOAST_DURATION_MS}
      className={className}
      data-testid={dataTestId}
      {...props}
    />
  );
};

export { toast } from "sonner";
