import React, { type ReactNode } from "react";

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
        {logo || (
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full" aria-hidden="true">
            <path d="M12 3L1 9l4 2.18v6L12 21l7-3.82v-6l2-1.09V17h2V9L12 3zm6.82 6L12 12.72 5.18 9 12 5.28 18.82 9zM17 15.99l-5 2.73-5-2.73v-3.72L12 15l5-2.73v3.72z" />
          </svg>
        )}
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
