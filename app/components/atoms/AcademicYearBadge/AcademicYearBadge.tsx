import React from "react";
import { PillBadge } from "../PillBadge/PillBadge";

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
    <PillBadge
      variant={isActive ? "gold" : "glass"}
      size="sm"
      showDot={isActive}
      pulseDot={isActive}
      data-testid="academic-year-badge"
      className={className}
    >
      {year}
    </PillBadge>
  );
};

