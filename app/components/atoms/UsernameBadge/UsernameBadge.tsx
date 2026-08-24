import React from "react";
import { useTranslation } from "react-i18next";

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
  className = "",
}) => {
  const { t } = useTranslation();

  return (
    <div className={`flex flex-col select-none leading-tight ${className}`.trim()}>
      <div className="flex items-baseline gap-1.5 flex-wrap">
        <span className="text-sm sm:text-base font-black tracking-wider uppercase text-neutral-900 dark:text-neutral-50">
          {surname}
        </span>
        <span className="text-xs sm:text-sm font-medium text-neutral-700 dark:text-neutral-300">
          {givenNames}
        </span>
      </div>

      <div className="flex items-center gap-2 mt-0.5 text-[10px] font-mono text-neutral-500 dark:text-neutral-400">
        <span className="font-semibold uppercase tracking-wider text-neutral-600 dark:text-neutral-300">
          {t("card.studentId")}:
        </span>
        <span className="tracking-widest font-bold text-neutral-900 dark:text-neutral-100">
          {studentId}
        </span>
      </div>

      {program && (
        <span className="text-[10px] font-medium text-indigo-700 dark:text-indigo-300 mt-0.5 truncate max-w-[200px]">
          {program}
        </span>
      )}
    </div>
  );
};
