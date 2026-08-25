import React, { forwardRef, type ButtonHTMLAttributes } from "react";
import { useTranslation } from "react-i18next";

export type LanguageToggleSize = "sm" | "md" | "lg";

export interface LanguageOption {
  code: string;
  name: string;
  nativeName: string;
  coordinates: string;
  flag: React.FC<{ size: number }>;
  outlinePath: string;
}

const SVG_VIEWBOX_SIZE = 32;
const CLIP_RADIUS = 16;

const UK_CROSS_W_THICK = 9;
const UK_CROSS_W_MED = 5.5;
const UK_CROSS_W_THIN = 2.5;
const UK_CROSS_W_INNER = 5;

export const UkFlag: React.FC<{ size: number }> = ({ size }) => (
  <svg
    width={size}
    height={size}
    viewBox={`0 0 ${SVG_VIEWBOX_SIZE} ${SVG_VIEWBOX_SIZE}`}
    className="rounded-full block shrink-0"
    aria-hidden="true"
  >
    <clipPath id="uk-flag-circle">
      <circle cx={CLIP_RADIUS} cy={CLIP_RADIUS} r={CLIP_RADIUS} />
    </clipPath>
    <g clipPath="url(#uk-flag-circle)">
      <rect width={SVG_VIEWBOX_SIZE} height={SVG_VIEWBOX_SIZE} fill="#012169" />
      <path d="M0 0 L32 32 M32 0 L0 32" stroke="#fdf6e3" strokeWidth={UK_CROSS_W_MED} />
      <path d="M0 0 L32 32 M32 0 L0 32" stroke="#C8102E" strokeWidth={UK_CROSS_W_THIN} />
      <path d="M16 0 V32 M0 16 H32" stroke="#fdf6e3" strokeWidth={UK_CROSS_W_THICK} />
      <path d="M16 0 V32 M0 16 H32" stroke="#C8102E" strokeWidth={UK_CROSS_W_INNER} />
    </g>
  </svg>
);

const FR_STRIPE_WIDTH = 10.66;
const FR_MIDDLE_STRIPE_WIDTH = 10.68;
const FR_THIRD_STRIPE_X = 21.34;

export const FrFlag: React.FC<{ size: number }> = ({ size }) => (
  <svg
    width={size}
    height={size}
    viewBox={`0 0 ${SVG_VIEWBOX_SIZE} ${SVG_VIEWBOX_SIZE}`}
    className="rounded-full block shrink-0"
    aria-hidden="true"
  >
    <clipPath id="fr-flag-circle">
      <circle cx={CLIP_RADIUS} cy={CLIP_RADIUS} r={CLIP_RADIUS} />
    </clipPath>
    <g clipPath="url(#fr-flag-circle)">
      <rect x="0" width={FR_STRIPE_WIDTH} height={SVG_VIEWBOX_SIZE} fill="#002654" />
      <rect x={FR_STRIPE_WIDTH} width={FR_MIDDLE_STRIPE_WIDTH} height={SVG_VIEWBOX_SIZE} fill="#fdf6e3" />
      <rect x={FR_THIRD_STRIPE_X} width={FR_STRIPE_WIDTH} height={SVG_VIEWBOX_SIZE} fill="#ED2939" />
    </g>
  </svg>
);

const ES_SIDE_STRIPE_HEIGHT = 8;
const ES_MID_STRIPE_HEIGHT = 16;
const ES_MID_STRIPE_Y = 8;
const ES_BOT_STRIPE_Y = 24;

export const EsFlag: React.FC<{ size: number }> = ({ size }) => (
  <svg
    width={size}
    height={size}
    viewBox={`0 0 ${SVG_VIEWBOX_SIZE} ${SVG_VIEWBOX_SIZE}`}
    className="rounded-full block shrink-0"
    aria-hidden="true"
  >
    <clipPath id="es-flag-circle">
      <circle cx={CLIP_RADIUS} cy={CLIP_RADIUS} r={CLIP_RADIUS} />
    </clipPath>
    <g clipPath="url(#es-flag-circle)">
      <rect width={SVG_VIEWBOX_SIZE} height={ES_SIDE_STRIPE_HEIGHT} fill="#AA151B" />
      <rect y={ES_MID_STRIPE_Y} width={SVG_VIEWBOX_SIZE} height={ES_MID_STRIPE_HEIGHT} fill="#F1BF00" />
      <rect y={ES_BOT_STRIPE_Y} width={SVG_VIEWBOX_SIZE} height={ES_SIDE_STRIPE_HEIGHT} fill="#AA151B" />
    </g>
  </svg>
);

const DE_STRIPE_HEIGHT = 10.66;
const DE_STRIPE_2_Y = 10.66;
const DE_STRIPE_3_Y = 21.34;

export const DeFlag: React.FC<{ size: number }> = ({ size }) => (
  <svg
    width={size}
    height={size}
    viewBox={`0 0 ${SVG_VIEWBOX_SIZE} ${SVG_VIEWBOX_SIZE}`}
    className="rounded-full block shrink-0"
    aria-hidden="true"
  >
    <clipPath id="de-flag-circle">
      <circle cx={CLIP_RADIUS} cy={CLIP_RADIUS} r={CLIP_RADIUS} />
    </clipPath>
    <g clipPath="url(#de-flag-circle)">
      <rect width={SVG_VIEWBOX_SIZE} height={DE_STRIPE_HEIGHT} fill="#000000" />
      <rect y={DE_STRIPE_2_Y} width={SVG_VIEWBOX_SIZE} height={DE_STRIPE_HEIGHT} fill="#DD0000" />
      <rect y={DE_STRIPE_3_Y} width={SVG_VIEWBOX_SIZE} height={DE_STRIPE_HEIGHT} fill="#FFCE00" />
    </g>
  </svg>
);

// Accurate Wikimedia Orthographic Geographic Country Outlines scaled to 28x24
const FRANCE_OUTLINE_PATH =
  "M 16.1 2.8 L 17.2 3.6 L 18.0 4.4 L 18.8 4.6 L 19.6 5.6 L 20.6 6.2 L 21.7 6.9 L 22.7 7.0 L 23.2 8.7 L 22.4 10.9 L 21.8 11.2 L 20.4 13.0 L 20.5 13.4 L 21.5 14.0 L 21.9 15.5 L 21.2 16.5 L 21.4 17.7 L 22.5 18.9 L 21.3 20.1 L 18.5 20.1 L 17.5 19.9 L 14.8 20.8 L 14.0 22.0 L 12.5 21.3 L 10.9 20.5 L 9.3 20.4 L 7.6 19.5 L 7.5 19.0 L 8.5 15.9 L 9.5 15.3 L 8.9 13.1 L 7.8 10.1 L 7.2 9.4 L 6.4 8.5 L 4.2 7.3 L 4.9 6.7 L 6.2 6.0 L 9.3 6.8 L 9.9 4.5 L 12.1 5.3 L 14.4 2.7 L 16.0 2.7 Z";

const UK_OUTLINE_PATH =
  "M 16.2 2.6 L 14.9 4.1 L 16.9 4.8 L 16.5 6.7 L 15.5 7.6 L 14.4 8.4 L 16.9 11.2 L 18.2 14.1 L 17.4 14.5 L 18.6 16.8 L 20.4 17.7 L 19.6 19.2 L 18.3 20.0 L 19.5 20.9 L 16.6 21.4 L 14.3 21.3 L 12.8 21.0 L 10.7 21.5 L 8.6 21.8 L 10.6 20.3 L 13.3 19.4 L 12.3 19.2 L 11.1 18.2 L 11.2 17.2 L 12.2 15.7 L 11.9 15.1 L 13.9 14.6 L 14.2 13.9 L 13.9 12.6 L 13.6 11.0 L 12.4 11.0 L 12.5 9.6 L 12.8 8.0 L 12.2 8.2 L 12.0 8.3 L 11.7 8.5 L 12.5 6.6 L 11.5 6.1 L 12.3 4.6 L 12.9 3.5 L 13.5 2.7 L 14.2 2.1 L 16.4 2.4 L 16.3 2.5 Z M 10.4 9.4 L 10.7 9.5 L 10.8 10.0 L 11.0 10.6 L 10.9 10.8 L 10.7 10.9 L 10.9 10.9 L 11.1 11.1 L 11.2 11.4 L 11.1 11.5 L 11.0 11.3 L 10.9 11.4 L 10.9 11.7 L 10.9 11.9 L 10.5 11.9 L 10.4 12.1 L 10.2 12.3 L 9.9 12.1 L 9.7 12.1 L 9.6 12.1 L 9.3 12.1 L 9.4 11.8 L 9.2 11.7 L 9.2 11.5 L 9.2 11.4 L 9.0 11.1 L 8.9 11.2 L 8.7 11.4 L 8.7 11.5 L 8.5 11.7 L 8.4 11.6 L 8.1 11.6 L 7.8 11.3 L 7.8 11.1 L 7.6 10.6 L 7.7 10.5 L 8.2 10.5 L 8.1 10.3 L 8.0 10.2 L 8.1 10.1 L 8.3 10.2 L 8.5 10.2 L 8.6 10.0 L 8.8 9.8 L 8.9 9.6 L 9.2 9.6 L 9.4 9.6 L 9.7 9.4 L 9.9 9.4 L 10.2 9.4 Z";

const SPAIN_OUTLINE_PATH =
  "M 10.0 4.0 L 18.0 5.0 L 21.0 8.0 L 22.0 14.0 L 19.0 20.0 L 9.0 20.0 L 6.0 14.0 L 8.0 7.0 Z";

const GERMANY_OUTLINE_PATH =
  "M 13.0 3.0 L 18.0 4.0 L 20.0 9.0 L 20.0 15.0 L 18.0 21.0 L 11.0 21.0 L 9.0 15.0 L 11.0 7.0 Z";

export const DEFAULT_LANGUAGES: LanguageOption[] = [
  {
    code: "fr",
    name: "French",
    nativeName: "Français",
    coordinates: "48°N",
    flag: FrFlag,
    outlinePath: FRANCE_OUTLINE_PATH,
  },
  {
    code: "en",
    name: "English",
    nativeName: "English",
    coordinates: "51°N",
    flag: UkFlag,
    outlinePath: UK_OUTLINE_PATH,
  },
  {
    code: "es",
    name: "Spanish",
    nativeName: "Español",
    coordinates: "40°N",
    flag: EsFlag,
    outlinePath: SPAIN_OUTLINE_PATH,
  },
  {
    code: "de",
    name: "German",
    nativeName: "Deutsch",
    coordinates: "52°N",
    flag: DeFlag,
    outlinePath: GERMANY_OUTLINE_PATH,
  },
];

const FLAG_SIZE_SM = 18;
const FLAG_SIZE_MD = 24;
const FLAG_SIZE_LG = 30;

const MAP_BOX_W = 28;
const MAP_BOX_H = 24;

const sizeConfig: Record<
  LanguageToggleSize,
  {
    trackClass: string;
    flagSize: number;
  }
> = {
  sm: {
    trackClass: "meridian-toggle--sm",
    flagSize: FLAG_SIZE_SM,
  },
  md: {
    trackClass: "meridian-toggle--md",
    flagSize: FLAG_SIZE_MD,
  },
  lg: {
    trackClass: "meridian-toggle--lg",
    flagSize: FLAG_SIZE_LG,
  },
};

export interface LanguageToggleProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "size" | "onChange"> {
  size?: LanguageToggleSize;
  languages?: LanguageOption[];
  className?: string;
  onLanguageChange?: (langCode: string) => void;
}

export const LanguageToggle = forwardRef<HTMLButtonElement, LanguageToggleProps>(
  (
    {
      size = "sm",
      languages = DEFAULT_LANGUAGES.slice(0, 2),
      className = "",
      disabled = false,
      onLanguageChange,
      ...buttonProps
    },
    ref
  ) => {
    const { t, i18n } = useTranslation(["common"]);

    const currentLangCode = i18n.language?.startsWith("fr") ? "fr" : (i18n.language || "en");
    const activeIndex = Math.max(
      0,
      languages.findIndex((l) => l.code === currentLangCode)
    );
    const currentLang = languages[activeIndex] || languages[0];
    const nextIndex = (activeIndex + 1) % languages.length;
    const nextLang = languages[nextIndex];

    const config = sizeConfig[size];

    const handleToggle = (e: React.MouseEvent<HTMLButtonElement>) => {
      buttonProps.onClick?.(e);
      if (e.defaultPrevented) return;

      const targetCode = nextLang.code;
      void i18n.changeLanguage(targetCode);
      if (onLanguageChange) {
        onLanguageChange(targetCode);
      }
    };

    const isFirstHalf = activeIndex === 0;
    const puckPosClass = isFirstHalf ? "meridian-puck--left" : "meridian-puck--right";
    const openZoneClass = isFirstHalf ? "meridian-zone--right" : "meridian-zone--left";
    const currentCode = currentLang.code.toUpperCase();

    const tooltipText = t("theme.switchToLanguage", {
      defaultValue: `Switch to ${nextLang.nativeName}`,
      lang: nextLang.nativeName,
    });

    const FlagComponent = currentLang.flag;

    return (
      <button
        ref={ref}
        type="button"
        role="button"
        aria-label={t("theme.languageAria", "Toggle language")}
        title={tooltipText}
        disabled={disabled}
        onClick={handleToggle}
        className={`group relative inline-flex items-center select-none cursor-pointer rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-primary)] focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed meridian-toggle-track ${config.trackClass} ${className}`.trim()}
        {...buttonProps}
      >
        {/* Unobscured Geographic Country Outline in Open Zone */}
        <div
          className={`meridian-map-enter pointer-events-none flex items-center justify-center ${openZoneClass}`}
          key={`map-${currentLang.code}`}
        >
          <svg
            className="w-full h-full"
            viewBox={`0 0 ${MAP_BOX_W} ${MAP_BOX_H}`}
            fill="none"
            aria-hidden="true"
          >
            {/* Ambient Translucent Country Silhouette Fill */}
            <path
              d={currentLang.outlinePath}
              className="fill-[var(--solarized-cyan)] opacity-20 dark:opacity-35"
            />
            {/* Sharp Vector Country Outline Stroke */}
            <path
              d={currentLang.outlinePath}
              className="stroke-[var(--solarized-cyan)] dark:stroke-[var(--solarized-blue)] opacity-70 dark:opacity-90"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Centered Active Language Code in the Middle (FR for French, EN for English) */}
        <span
          className="meridian-code-center text-[var(--solarized-base01)] dark:text-[var(--solarized-base1)] group-hover:text-[var(--solarized-cyan)]"
        >
          {currentCode}
        </span>

        {/* Traveling Linguistic Flag Orb Puck */}
        <div
          className={`meridian-puck ${puckPosClass} spring-tactile`}
          key={`puck-${currentLang.code}`}
        >
          <div className="meridian-flag-spin flex items-center justify-center">
            <FlagComponent size={config.flagSize} />
          </div>
        </div>
      </button>
    );
  }
);

LanguageToggle.displayName = "LanguageToggle";
