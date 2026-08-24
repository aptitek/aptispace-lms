import React from "react";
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
            className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse mr-0.5"
          />
        ) : undefined
      }
    >
      {year}
    </Badge>
  );
};
