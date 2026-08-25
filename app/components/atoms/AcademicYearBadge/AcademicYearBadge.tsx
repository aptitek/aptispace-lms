import React from "react";
import { css } from "styled-system/css";
import { Badge } from "../Badge/Badge";

export interface AcademicYearBadgeProps {
  year: string;
  isActive?: boolean;
  className?: string;
}

export const AcademicYearBadge: React.FC<AcademicYearBadgeProps> = ({
  year,
  isActive = true,
  className = "",
}) => {
  return (
    <Badge
      variant={isActive ? "gold" : "default"}
      size="sm"
      className={className}
      icon={
        isActive ? (
          <span
            data-testid="active-dot"
            className={css({
              width: "1.5",
              height: "1.5",
              borderRadius: "full",
              backgroundColor: "solarized.yellow",
              animation: "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
              mr: "0.5",
            })}
          />
        ) : undefined
      }
    >
      {year}
    </Badge>
  );
};
