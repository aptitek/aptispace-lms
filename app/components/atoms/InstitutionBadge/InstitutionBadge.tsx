import React, { type ReactNode } from "react";
import { GraduationCap } from "lucide-react";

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
  className = "",
}) => {
  return (
    <div className={`flex items-center gap-2 select-none ${className}`.trim()}>
      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-700 to-blue-600 dark:from-indigo-600 dark:to-blue-500 text-white flex items-center justify-center p-1.5 shadow-xs shrink-0 border border-white/20">
        {logo || <GraduationCap className="w-full h-full" aria-hidden="true" />}
      </div>
      <div className="flex flex-col">
        <span className="text-[11px] sm:text-xs font-black tracking-wider uppercase text-neutral-900 dark:text-neutral-50 leading-tight">
          {institutionName}
        </span>
        {subTitle && (
          <span className="text-[9px] font-medium tracking-tight text-neutral-500 dark:text-neutral-400 leading-tight">
            {subTitle}
          </span>
        )}
      </div>
    </div>
  );
};
