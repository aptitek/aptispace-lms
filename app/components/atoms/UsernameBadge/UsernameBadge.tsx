import React from "react";
import { useTranslation } from "react-i18next";
import { css, cx } from "styled-system/css";
import { vstack } from "styled-system/patterns";

export interface UsernameBadgeProps {
  surname: string;
  givenNames: string;
  studentId: string;
  program?: string;
  className?: string;
}

export const UsernameBadge: React.FC<UsernameBadgeProps> = ({
  surname,
  givenNames,
  studentId,
  program,
  className,
}) => {
  const { t } = useTranslation();

  return (
    <div className={cx(vstack({ gap: "0.5", alignItems: "flex-start" }), css({ userSelect: "none", lineHeight: "tight" }), className)}>
      <div className={css({ display: "flex", alignItems: "baseline", gap: "1.5", flexWrap: "wrap" })}>
        <span
          className={css({
            fontSize: "sm",
            fontWeight: "black",
            letterSpacing: "wider",
            textTransform: "uppercase",
            color: "solarized.textEmphasized",
          })}
        >
          {surname}
        </span>
        <span
          className={css({
            fontSize: "xs",
            fontWeight: "medium",
            color: "solarized.text",
          })}
        >
          {givenNames}
        </span>
      </div>

      <div
        className={css({
          display: "flex",
          alignItems: "center",
          gap: "2",
          fontSize: "10px",
          fontFamily: "var(--font-mono)",
          color: "solarized.text",
          opacity: "0.8",
        })}
      >
        <span className={css({ fontWeight: "semibold", textTransform: "uppercase", letterSpacing: "wider" })}>
          {t("card.studentId")}:
        </span>
        <span className={css({ letterSpacing: "widest", fontWeight: "bold", color: "solarized.textEmphasized" })}>
          {studentId}
        </span>
      </div>

      {program && (
        <span
          className={css({
            fontSize: "10px",
            fontWeight: "medium",
            color: "solarized.cyan",
            mt: "0.5",
            maxWidth: "200px",
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          })}
        >
          {program}
        </span>
      )}
    </div>
  );
};
