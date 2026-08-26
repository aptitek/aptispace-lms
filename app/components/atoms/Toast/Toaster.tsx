import React from "react";
import {
  Toaster as SonnerToaster,
  type ToasterProps as SonnerProps,
} from "sonner";
import { css, cx } from "styled-system/css";
import { useTheme } from "~/context/ThemeContext";

const TOAST_DURATION_MS = 6000;

export interface ToasterProps extends SonnerProps {
  "data-testid"?: string;
}

const toasterStyle = css({
  fontFamily: "var(--font-sans)",
  zIndex: "9999",
});

const toastItemStyle = css({
  fontFamily: "var(--font-sans)",
  borderRadius: "xl",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "caelestia.glassBorder",
  backgroundColor: "caelestia.glassBg",
  color: "fg.default",
  backdropFilter: "blur(20px)",
  boxShadow: "2xl",
  fontSize: "xs",
});

const descriptionStyle = css({
  color: "fg.muted",
  fontSize: "2xs",
});

const actionBtnStyle = css({
  backgroundColor: "accent.default",
  color: "accent.fg",
  fontSize: "2xs",
  fontWeight: "semibold",
  borderRadius: "md",
  px: "2",
  py: "1",
  cursor: "pointer",
  transition: "all 150ms ease",
  _hover: {
    opacity: "0.9",
  },
});

const cancelBtnStyle = css({
  backgroundColor: "bg.canvas",
  color: "fg.muted",
  fontSize: "2xs",
  borderRadius: "md",
  px: "2",
  py: "1",
  cursor: "pointer",
});

const errorToastStyle = css({
  borderColor: "status.error.border",
  backgroundColor: "status.error.bg",
  color: "status.error.fg",
});

const successToastStyle = css({
  borderColor: "status.success.border",
  backgroundColor: "status.success.bg",
  color: "status.success.fg",
});

const warningToastStyle = css({
  borderColor: "status.warning.border",
  backgroundColor: "status.warning.bg",
  color: "status.warning.fg",
});

const infoToastStyle = css({
  borderColor: "status.info.border",
  backgroundColor: "status.info.bg",
  color: "status.info.fg",
});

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
      className={cx(toasterStyle, className)}
      toastOptions={{
        classNames: {
          toast: toastItemStyle,
          description: descriptionStyle,
          actionButton: actionBtnStyle,
          cancelButton: cancelBtnStyle,
          error: errorToastStyle,
          success: successToastStyle,
          warning: warningToastStyle,
          info: infoToastStyle,
        },
      }}
      data-testid={dataTestId}
      {...props}
    />
  );
};

export { toast } from "sonner";
