import React, { type ReactNode } from "react";
import { GraduationCap } from "lucide-react";
import { css, cx } from "styled-system/css";
import { hstack, vstack } from "styled-system/patterns";

export interface InstitutionBadgeProps {
  institutionName: string;
  subTitle?: string;
  logo?: ReactNode;
  className?: string;
}

export const InstitutionBadge: React.FC<InstitutionBadgeProps> = ({
  institutionName,
  subTitle,
  logo,
  className,
}) => {
  return (
    <div className={cx(hstack({ gap: "2" }), css({ userSelect: "none" }), className)}>
      <div
        className={css({
          width: "8",
          height: "8",
          borderRadius: "full",
          backgroundColor: "solarized.blue",
          color: "solarized.base3",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          p: "1.5",
          flexShrink: 0,
          borderWidth: "1px",
          borderStyle: "solid",
          borderColor: "caelestia.glassBorder",
          boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
        })}
      >
        {logo || <GraduationCap className={css({ width: "full", height: "full" })} aria-hidden="true" />}
      </div>
      <div className={vstack({ gap: "0", alignItems: "flex-start" })}>
        <span
          className={css({
            fontSize: "xs",
            fontWeight: "black",
            letterSpacing: "wider",
            textTransform: "uppercase",
            color: "solarized.textEmphasized",
            lineHeight: "tight",
          })}
        >
          {institutionName}
        </span>
        {subTitle && (
          <span
            className={css({
              fontSize: "9px",
              fontWeight: "medium",
              letterSpacing: "tight",
              color: "solarized.text",
              opacity: "0.7",
              lineHeight: "tight",
            })}
          >
            {subTitle}
          </span>
        )}
      </div>
    </div>
  );
};
