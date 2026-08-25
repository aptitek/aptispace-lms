import React from "react";
import { useTranslation } from "react-i18next";
import { User } from "lucide-react";
import { css, cx } from "styled-system/css";

export type CardAvatarSize = "sm" | "md" | "lg" | "cnie" | "full";

export interface CardAvatarProps {
  src?: string;
  alt?: string;
  size?: CardAvatarSize;
  isGhost?: boolean;
  hasFramingGuides?: boolean;
  className?: string;
}

const sizeMap: Record<CardAvatarSize, string> = {
  sm: css({ width: "16", height: "20" }),
  md: css({ width: "24", height: "32" }),
  lg: css({ width: "32", height: "40" }),
  cnie: css({ width: "20", sm: { width: "24" }, aspectRatio: "3 / 4", height: "auto" }),
  full: css({ width: "full", height: "full", aspectRatio: "3 / 4" }),
};

const avatarContainerStyle = css({
  position: "relative",
  overflow: "hidden",
  borderRadius: "md",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "solarized.border",
  backgroundColor: "solarized.bgHighlight",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  userSelect: "none",
  boxShadow: "inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)",
});

const ghostStyle = css({
  opacity: "0.35",
  filter: "grayscale(100%) contrast(125%)",
  mixBlendMode: "multiply",
  _dark: {
    mixBlendMode: "screen",
  },
});

export const CardAvatar: React.FC<CardAvatarProps> = ({
  src,
  alt,
  size = "md",
  isGhost = false,
  hasFramingGuides = false,
  className,
}) => {
  const { t } = useTranslation();
  const resolvedAlt = alt || t("card.photoPlaceholder");

  return (
    <div
      className={cx(
        avatarContainerStyle,
        sizeMap[size],
        isGhost && ghostStyle,
        className,
      )}
      {...(!src ? { role: "img", "aria-label": resolvedAlt } : {})}
    >
      {src ? (
        <img
          src={src}
          alt={resolvedAlt}
          className={css({
            width: "full",
            height: "full",
            objectFit: "cover",
            objectPosition: "center",
          })}
          loading="eager"
        />
      ) : (
        <div
          className={css({
            width: "full",
            height: "full",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            p: "2",
            color: "solarized.text",
            opacity: "0.7",
          })}
        >
          <User className={css({ width: "50%", height: "50%" })} aria-hidden="true" />
          <span
            className={css({
              fontSize: "9px",
              fontFamily: "var(--font-mono)",
              letterSpacing: "tighter",
              textTransform: "uppercase",
              mt: "1",
              opacity: "0.7",
              textAlign: "center",
              lineHeight: "1",
            })}
          >
            {t("card.icaoStandardBadge")}
          </span>
        </div>
      )}

      {hasFramingGuides && (
        <div
          data-testid="biometric-guides"
          className={css({
            position: "absolute",
            inset: "0",
            pointerEvents: "none",
            borderWidth: "1px",
            borderStyle: "dashed",
            borderColor: "activity.studentBorder",
            p: "1",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          })}
        >
          <div className={css({ display: "flex", justifyContent: "space-between", width: "full" })}>
            <span
              className={css({
                width: "1.5",
                height: "1.5",
                borderTopWidth: "1px",
                borderLeftWidth: "1px",
                borderColor: "solarized.cyan",
              })}
            />
            <span
              className={css({
                width: "1.5",
                height: "1.5",
                borderTopWidth: "1px",
                borderRightWidth: "1px",
                borderColor: "solarized.cyan",
              })}
            />
          </div>
          <div className={css({ display: "flex", justifyContent: "space-between", width: "full" })}>
            <span
              className={css({
                width: "1.5",
                height: "1.5",
                borderBottomWidth: "1px",
                borderLeftWidth: "1px",
                borderColor: "solarized.cyan",
              })}
            />
            <span
              className={css({
                width: "1.5",
                height: "1.5",
                borderBottomWidth: "1px",
                borderRightWidth: "1px",
                borderColor: "solarized.cyan",
              })}
            />
          </div>
        </div>
      )}
    </div>
  );
};
