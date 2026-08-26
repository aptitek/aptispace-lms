import React from "react";
import { useTranslation } from "react-i18next";
import { css, cx } from "styled-system/css";
import { vstack } from "styled-system/patterns";
import { FieldLabel } from "../FieldLabel/FieldLabel";
import { PillBadge } from "../PillBadge/PillBadge";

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
            fontFamily: "var(--font-casual)",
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
          gap: "1.5",
          fontSize: "10px",
          fontFamily: "var(--font-mono)",
          color: "solarized.text",
          mt: "0.5",
        })}
      >
        <FieldLabel size="xs" variant="mono">
          {t("card.studentId", "ID")}:
        </FieldLabel>
        <PillBadge size="xs" variant="cyan">
          {studentId}
        </PillBadge>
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

