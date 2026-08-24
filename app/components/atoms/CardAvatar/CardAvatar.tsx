import React from "react";
import { useTranslation } from "react-i18next";

export type CardAvatarSize = "sm" | "md" | "lg";

export interface CardAvatarProps {
  src?: string;
  alt?: string;
  size?: CardAvatarSize;
  isGhost?: boolean;
  hasFramingGuides?: boolean;
  className?: string;
}

const sizeDimensions: Record<CardAvatarSize, string> = {
  sm: "w-16 h-20", // 64px x 80px (approx 4:5 / 3:4 portrait)
  md: "w-24 h-32", // 96px x 128px (approx 3:4 portrait)
  lg: "w-32 h-42", // 128px x 168px
};

export const CardAvatar: React.FC<CardAvatarProps> = ({
  src,
  alt,
  size = "md",
  isGhost = false,
  hasFramingGuides = false,
  className = "",
}) => {
  const { t } = useTranslation();
  const resolvedAlt = alt || t("card.photoPlaceholder");
  const dimensionClass = sizeDimensions[size];

  const containerClasses = [
    "relative overflow-hidden rounded-md border border-neutral-300 dark:border-neutral-700 bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center select-none shadow-inner",
    dimensionClass,
    isGhost ? "opacity-35 grayscale contrast-125 mix-blend-multiply dark:mix-blend-screen" : "opacity-100",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={containerClasses}
      {...(!src ? { role: "img", "aria-label": resolvedAlt } : {})}
    >
      {src ? (
        <img
          src={src}
          alt={resolvedAlt}
          className="w-full h-full object-cover object-center"
          loading="eager"
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-2 text-neutral-400 dark:text-neutral-500">
          <svg
            className="w-1/2 h-1/2"
            fill="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M18.685 19.097A9.723 9.723 0 0 0 21.75 12c0-5.385-4.365-9.75-9.75-9.75S2.25 6.615 2.25 12a9.723 9.723 0 0 0 3.065 7.097A9.716 9.716 0 0 0 12 21.75a9.716 9.716 0 0 0 6.685-2.653Zm-12.54-1.285A7.486 7.486 0 0 1 12 15a7.486 7.486 0 0 1 5.855 2.812A8.224 8.224 0 0 1 12 20.25a8.224 8.224 0 0 1-5.855-2.438ZM15.75 9a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z"
              clipRule="evenodd"
            />
          </svg>
          <span className="text-[9px] font-mono tracking-tighter uppercase mt-1 opacity-70 text-center leading-none">
            {t("card.icaoStandardBadge")}
          </span>
        </div>
      )}

      {hasFramingGuides && (
        <div
          data-testid="biometric-guides"
          className="absolute inset-0 pointer-events-none border border-dashed border-cyan-500/40 p-1 flex flex-col justify-between"
        >
          <div className="flex justify-between w-full">
            <span className="w-1.5 h-1.5 border-t border-l border-cyan-500" />
            <span className="w-1.5 h-1.5 border-t border-r border-cyan-500" />
          </div>
          <div className="flex justify-between w-full">
            <span className="w-1.5 h-1.5 border-b border-l border-cyan-500" />
            <span className="w-1.5 h-1.5 border-b border-r border-cyan-500" />
          </div>
        </div>
      )}
    </div>
  );
};
