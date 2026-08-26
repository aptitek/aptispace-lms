import React, {
  forwardRef,
  type ButtonHTMLAttributes,
  type ReactNode,
} from "react";
import { useTranslation } from "react-i18next";
import { Sun, Moon, Check, Zap, Terminal, Palette } from "lucide-react";
import { css, cx } from "styled-system/css";
import { styled } from "styled-system/jsx";
import { useTheme } from "~/context/ThemeContext";

export type ToggleVariant = "switch" | "zenith" | "meridian" | "cyber" | "dev";
export type ToggleSize = "sm" | "md" | "lg";

export interface ToggleOption {
  code: string;
  name: string;
  nativeName?: string;
  icon?: React.FC<{ size: number }> | ReactNode;
  outlinePath?: string;
}

export type BaseToggleButtonProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "size" | "onChange" | "onToggle"
>;

export interface ToggleProps extends BaseToggleButtonProps {
  variant?: ToggleVariant;
  size?: ToggleSize;
  checked?: boolean;
  isDark?: boolean;
  isDev?: boolean;
  showLabels?: boolean;
  onToggle?: (checked: boolean) => void;
  activeOption?: string;
  options?: ToggleOption[];
  languages?: ToggleOption[];
  onOptionChange?: (code: string) => void;
  onLanguageChange?: (code: string) => void;
  className?: string;
  "data-testid"?: string;
}

export interface ZenithToggleProps extends BaseToggleButtonProps {
  size?: ToggleSize;
  checked?: boolean;
  isDark?: boolean;
  showLabels?: boolean;
  onToggle?: (checked: boolean) => void;
  className?: string;
  "data-testid"?: string;
}

export interface MeridianToggleProps extends BaseToggleButtonProps {
  size?: ToggleSize;
  activeOption?: string;
  options?: ToggleOption[];
  languages?: ToggleOption[];
  onOptionChange?: (code: string) => void;
  onLanguageChange?: (code: string) => void;
  className?: string;
  "data-testid"?: string;
}

export interface CyberToggleProps extends BaseToggleButtonProps {
  size?: ToggleSize;
  checked?: boolean;
  onToggle?: (checked: boolean) => void;
  className?: string;
  "data-testid"?: string;
}

export interface SwitchToggleProps extends BaseToggleButtonProps {
  size?: ToggleSize;
  checked?: boolean;
  onToggle?: (checked: boolean) => void;
  className?: string;
  "data-testid"?: string;
}

export interface DevToggleProps extends BaseToggleButtonProps {
  size?: ToggleSize;
  isDev?: boolean;
  checked?: boolean;
  onToggle?: (isDevTheme: boolean) => void;
  className?: string;
  "data-testid"?: string;
}

const FLAG_RADIUS = 16;
const FLAG_VIEWBOX = 32;
const UK_CROSS_THICK = 9;
const UK_CROSS_MED = 5.5;
const UK_CROSS_THIN = 2.5;
const UK_CROSS_INNER = 5;

const UkFlag: React.FC<{ size: number }> = ({ size }) => (
  <svg
    width={size}
    height={size}
    viewBox={`0 0 ${FLAG_VIEWBOX} ${FLAG_VIEWBOX}`}
    className="rounded-full block shrink-0"
    aria-hidden="true"
  >
    <clipPath id="uk-circle">
      <circle cx={FLAG_RADIUS} cy={FLAG_RADIUS} r={FLAG_RADIUS} />
    </clipPath>
    <g clipPath="url(#uk-circle)">
      <rect width={FLAG_VIEWBOX} height={FLAG_VIEWBOX} fill="#012169" />
      <path
        d="M0 0 L32 32 M32 0 L0 32"
        stroke="#fdf6e3"
        strokeWidth={UK_CROSS_MED}
      />
      <path
        d="M0 0 L32 32 M32 0 L0 32"
        stroke="#C8102E"
        strokeWidth={UK_CROSS_THIN}
      />
      <path
        d="M16 0 V32 M0 16 H32"
        stroke="#fdf6e3"
        strokeWidth={UK_CROSS_THICK}
      />
      <path
        d="M16 0 V32 M0 16 H32"
        stroke="#C8102E"
        strokeWidth={UK_CROSS_INNER}
      />
    </g>
  </svg>
);

const FR_STRIPE_W = 10.66;
const FR_STRIPE_MID_W = 10.68;
const FR_STRIPE_X3 = 21.34;

const FrFlag: React.FC<{ size: number }> = ({ size }) => (
  <svg
    width={size}
    height={size}
    viewBox={`0 0 ${FLAG_VIEWBOX} ${FLAG_VIEWBOX}`}
    className="rounded-full block shrink-0"
    aria-hidden="true"
  >
    <clipPath id="fr-circle">
      <circle cx={FLAG_RADIUS} cy={FLAG_RADIUS} r={FLAG_RADIUS} />
    </clipPath>
    <g clipPath="url(#fr-circle)">
      <rect x="0" width={FR_STRIPE_W} height={FLAG_VIEWBOX} fill="#002654" />
      <rect
        x={FR_STRIPE_W}
        width={FR_STRIPE_MID_W}
        height={FLAG_VIEWBOX}
        fill="#fdf6e3"
      />
      <rect
        x={FR_STRIPE_X3}
        width={FR_STRIPE_W}
        height={FLAG_VIEWBOX}
        fill="#ED2939"
      />
    </g>
  </svg>
);

const FRANCE_OUTLINE =
  "M 16.1 2.8 L 17.2 3.6 L 18.0 4.4 L 18.8 4.6 L 19.6 5.6 L 20.6 6.2 L 21.7 6.9 L 22.7 7.0 L 23.2 8.7 L 22.4 10.9 L 21.8 11.2 L 20.4 13.0 L 20.5 13.4 L 21.5 14.0 L 21.9 15.5 L 21.2 16.5 L 21.4 17.7 L 22.5 18.9 L 21.3 20.1 L 18.5 20.1 L 17.5 19.9 L 14.8 20.8 L 14.0 22.0 L 12.5 21.3 L 10.9 20.5 L 9.3 20.4 L 7.6 19.5 L 7.5 19.0 L 8.5 15.9 L 9.5 15.3 L 8.9 13.1 L 7.8 10.1 L 7.2 9.4 L 6.4 8.5 L 4.2 7.3 L 4.9 6.7 L 6.2 6.0 L 9.3 6.8 L 9.9 4.5 L 12.1 5.3 L 14.4 2.7 L 16.0 2.7 Z";
const UK_OUTLINE =
  "M 16.2 2.6 L 14.9 4.1 L 16.9 4.8 L 16.5 6.7 L 15.5 7.6 L 14.4 8.4 L 16.9 11.2 L 18.2 14.1 L 17.4 14.5 L 18.6 16.8 L 20.4 17.7 L 19.6 19.2 L 18.3 20.0 L 19.5 20.9 L 16.6 21.4 L 14.3 21.3 L 12.8 21.0 L 10.7 21.5 L 8.6 21.8 L 10.6 20.3 L 13.3 19.4 L 12.3 19.2 L 11.1 18.2 L 11.2 17.2 L 12.2 15.7 L 11.9 15.1 L 13.9 14.6 L 14.2 13.9 L 13.9 12.6 L 13.6 11.0 L 12.4 11.0 L 12.5 9.6 L 12.8 8.0 L 12.2 8.2 L 12.0 8.3 L 11.7 8.5 L 12.5 6.6 L 11.5 6.1 L 12.3 4.6 L 12.9 3.5 L 13.5 2.7 L 14.2 2.1 L 16.4 2.4 L 16.3 2.5 Z";

export const DEFAULT_MERIDIAN_OPTIONS: ToggleOption[] = [
  {
    code: "fr",
    name: "French",
    nativeName: "Français",
    icon: FrFlag,
    outlinePath: FRANCE_OUTLINE,
  },
  {
    code: "en",
    name: "English",
    nativeName: "English",
    icon: UkFlag,
    outlinePath: UK_OUTLINE,
  },
];

const ICON_SIZE_SM = 14;
const ICON_SIZE_MD = 18;
const ICON_SIZE_LG = 22;

const SVG_W_SM = 56;
const SVG_W_MD = 72;
const SVG_W_LG = 88;

const SVG_H_SM = 28;
const SVG_H_MD = 36;
const SVG_H_LG = 44;

const ARC_INSET = 6;
const ARC_PEAK = 3;

const FLAG_SIZE_SM = 18;
const FLAG_SIZE_MD = 24;
const FLAG_SIZE_LG = 30;

const CYBER_ICON_SM = 10;
const CYBER_ICON_MD = 12;

const SWITCH_ICON_SM = 8;
const SWITCH_ICON_MD = 10;

const DEV_ICON_SM = 12;
const DEV_ICON_MD = 14;
const DEV_ICON_LG = 16;

function getDevIconSize(size: ToggleSize): number {
  if (size === "sm") return DEV_ICON_SM;
  if (size === "lg") return DEV_ICON_LG;
  return DEV_ICON_MD;
}

function getZenithDimensions(size: ToggleSize) {
  if (size === "sm") {
    return {
      trackClass: "zenith-toggle__track--sm",
      iconSize: ICON_SIZE_SM,
      svgW: SVG_W_SM,
      svgH: SVG_H_SM,
    };
  }
  if (size === "lg") {
    return {
      trackClass: "zenith-toggle__track--lg",
      iconSize: ICON_SIZE_LG,
      svgW: SVG_W_LG,
      svgH: SVG_H_LG,
    };
  }
  return {
    trackClass: "zenith-toggle__track--md",
    iconSize: ICON_SIZE_MD,
    svgW: SVG_W_MD,
    svgH: SVG_H_MD,
  };
}

function getMeridianDimensions(size: ToggleSize) {
  if (size === "sm") {
    return { trackClass: "meridian-toggle__track--sm", flagSize: FLAG_SIZE_SM };
  }
  if (size === "lg") {
    return { trackClass: "meridian-toggle__track--lg", flagSize: FLAG_SIZE_LG };
  }
  return { trackClass: "meridian-toggle__track--md", flagSize: FLAG_SIZE_MD };
}

function resolveCyberDimensions(size: ToggleSize, isChecked: boolean) {
  let thumbTranslate = isChecked
    ? css({ transform: "translateX(1.75rem)" })
    : css({ transform: "translateX(0.25rem)" });

  if (size === "sm") {
    thumbTranslate = isChecked
      ? css({ transform: "translateX(1.5rem)" })
      : css({ transform: "translateX(0.25rem)" });
  } else if (size === "lg") {
    thumbTranslate = isChecked
      ? css({ transform: "translateX(2rem)" })
      : css({ transform: "translateX(0.25rem)" });
  }

  return { thumbTranslate };
}

function resolveSwitchDimensions(size: ToggleSize, isChecked: boolean) {
  let thumbTranslate = isChecked
    ? css({ transform: "translateX(1.5rem)" })
    : css({ transform: "translateX(0.125rem)" });

  if (size === "sm") {
    thumbTranslate = isChecked
      ? css({ transform: "translateX(1.25rem)" })
      : css({ transform: "translateX(0.125rem)" });
  } else if (size === "lg") {
    thumbTranslate = isChecked
      ? css({ transform: "translateX(1.75rem)" })
      : css({ transform: "translateX(0.125rem)" });
  }

  return { thumbTranslate };
}

function createToggleClickHandler(
  onClick: React.MouseEventHandler<HTMLButtonElement> | undefined,
  onToggle: ((checked: boolean) => void) | undefined,
  isChecked: boolean,
) {
  return (e: React.MouseEvent<HTMLButtonElement>) => {
    onClick?.(e);
    if (!e.defaultPrevented && onToggle) {
      onToggle(!isChecked);
    }
  };
}

function resolveIsDark(
  controlledIsDark: boolean | undefined,
  controlledChecked: boolean | undefined,
  resolvedTheme: string | undefined,
): boolean {
  if (controlledIsDark !== undefined) return controlledIsDark;
  if (controlledChecked !== undefined) return controlledChecked;
  return resolvedTheme === "dark";
}

// 1. Zenith Celestial Theme Toggle Implementation
const ZenithToggleView = forwardRef<HTMLButtonElement, ZenithToggleProps>(
  (
    {
      size = "md",
      checked: controlledChecked,
      isDark: controlledIsDark,
      showLabels = false,
      onToggle,
      className = "",
      disabled = false,
      "data-testid": dataTestId = "toggle",
      ...buttonProps
    },
    ref,
  ) => {
    const { t } = useTranslation();
    const themeContext = useTheme();
    const isDark = resolveIsDark(
      controlledIsDark,
      controlledChecked,
      themeContext?.resolvedTheme,
    );

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      buttonProps.onClick?.(e);
      if (e.defaultPrevented) return;
      if (onToggle) {
        onToggle(!isDark);
      } else if (themeContext?.toggleTheme) {
        themeContext.toggleTheme();
      }
    };

    const dim = getZenithDimensions(size);
    const arcD = `M ${ARC_INSET} ${dim.svgH - ARC_INSET} Q ${dim.svgW / 2} ${ARC_PEAK} ${dim.svgW - ARC_INSET} ${dim.svgH - ARC_INSET}`;

    return (
      <button
        ref={ref}
        type="button"
        role="switch"
        aria-checked={isDark}
        aria-label={isDark ? t("theme.switchToLight") : t("theme.switchToDark")}
        disabled={disabled}
        onClick={handleClick}
        data-testid={dataTestId}
        data-variant="zenith"
        className={cx(
          "group zenith-toggle__track motion-tactile select-none",
          dim.trackClass,
          className,
        )}
        {...buttonProps}
      >
        <svg
          className="zenith-toggle__overlay"
          viewBox={`0 0 ${dim.svgW} ${dim.svgH}`}
          fill="none"
          aria-hidden="true"
        >
          <path
            d={arcD}
            stroke="var(--colors-border-muted, rgba(88, 110, 117, 0.35))"
            strokeWidth="1.2"
            strokeDasharray="2 3"
          />
        </svg>
        <div
          className={cx(
            "zenith-toggle__sun",
            isDark
              ? "zenith-toggle__sun--submerged"
              : "zenith-toggle__sun--at-zenith",
          )}
          aria-hidden="true"
        >
          <Sun size={dim.iconSize} />
        </div>
        <div
          className={cx(
            "zenith-toggle__moon",
            isDark
              ? "zenith-toggle__moon--at-zenith"
              : "zenith-toggle__moon--submerged",
          )}
          aria-hidden="true"
        >
          <Moon size={dim.iconSize} />
        </div>
        {showLabels && (
          <span className="sr-only">
            {isDark ? t("theme.darkMode") : t("theme.lightMode")}
          </span>
        )}
      </button>
    );
  },
);
ZenithToggleView.displayName = "ZenithToggleView";

function resolveFlagNode(option: ToggleOption, size: number): ReactNode {
  if (typeof option.icon === "function") {
    const IconComp = option.icon;
    return <IconComp size={size} />;
  }
  if (React.isValidElement(option.icon)) {
    return option.icon;
  }
  return null;
}

// 2. Meridian Language Switcher Implementation
const MeridianToggleView = forwardRef<HTMLButtonElement, MeridianToggleProps>(
  (
    {
      size = "md",
      activeOption,
      options,
      languages,
      onOptionChange,
      onLanguageChange,
      className = "",
      disabled = false,
      "data-testid": dataTestId = "toggle",
      ...buttonProps
    },
    ref,
  ) => {
    const { t, i18n } = useTranslation();
    const effectiveOptions = options || languages || DEFAULT_MERIDIAN_OPTIONS;
    const effectiveCallback = onOptionChange || onLanguageChange;

    const currentLangCode =
      activeOption ||
      (i18n.language?.startsWith("fr") ? "fr" : i18n.language || "en");
    const activeIdx = Math.max(
      0,
      effectiveOptions.findIndex((o) => o.code === currentLangCode),
    );
    const currentOpt = effectiveOptions[activeIdx] || effectiveOptions[0];
    const nextIdx = (activeIdx + 1) % effectiveOptions.length;
    const nextOpt = effectiveOptions[nextIdx];

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      buttonProps.onClick?.(e);
      if (e.defaultPrevented) return;
      void i18n.changeLanguage(nextOpt.code);
      effectiveCallback?.(nextOpt.code);
    };

    const dim = getMeridianDimensions(size);
    const isFirst = activeIdx === 0;
    const puckClass = isFirst
      ? "meridian-toggle__puck--left"
      : "meridian-toggle__puck--right";
    const openZoneClass = isFirst
      ? "meridian-toggle__zone--right"
      : "meridian-toggle__zone--left";

    return (
      <button
        ref={ref}
        type="button"
        role="button"
        aria-label={t("theme.languageAria", "Toggle language")}
        disabled={disabled}
        onClick={handleClick}
        data-testid={dataTestId}
        data-variant="meridian"
        className={cx(
          "group meridian-toggle__track motion-tactile select-none",
          dim.trackClass,
          className,
        )}
        {...buttonProps}
      >
        {currentOpt.outlinePath && (
          <div
            className={cx("meridian-toggle__map-enter", openZoneClass)}
            key={`map-${currentOpt.code}`}
          >
            <svg
              className="w-full h-full"
              viewBox="0 0 28 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d={currentOpt.outlinePath}
                className="meridian-toggle__map-silhouette"
              />
              <path
                d={currentOpt.outlinePath}
                className="meridian-toggle__map-stroke"
              />
            </svg>
          </div>
        )}
        <span className="meridian-toggle__code-center">
          {currentOpt.code.toUpperCase()}
        </span>
        <div
          className={cx("meridian-toggle__puck motion-tactile", puckClass)}
          key={`puck-${currentOpt.code}`}
        >
          <div className="meridian-toggle__flag-spin">
            {resolveFlagNode(currentOpt, dim.flagSize)}
          </div>
        </div>
      </button>
    );
  },
);
MeridianToggleView.displayName = "MeridianToggleView";

const StyledCyberTrack = styled("button", {
  base: {
    position: "relative",
    display: "inline-flex",
    alignItems: "center",
    borderRadius: "full",
    borderWidth: "1px",
    borderStyle: "solid",
    cursor: "pointer",
    userSelect: "none",
    transition: "all 200ms ease",
    _focusVisible: {
      outline: "none",
      ringWidth: "2px",
      ringColor: "border.focus",
    },
  },
  variants: {
    size: {
      sm: { width: "12", height: "6" },
      md: { width: "14", height: "7" },
      lg: { width: "16", height: "8" },
    },
    checked: {
      true: {
        bg: "bg.surface",
        borderColor: "accent.default",
        boxShadow: "0 0 12px var(--colors-accent-subtle, rgba(42,161,152,0.4))",
      },
      false: {
        bg: "bg.canvas",
        borderColor: "border.default",
        opacity: 0.7,
      },
    },
  },
  defaultVariants: {
    size: "md",
    checked: false,
  },
});

const StyledCyberThumb = styled("span", {
  base: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "full",
    transition: "transform 200ms ease",
  },
  variants: {
    size: {
      sm: { width: "4", height: "4" },
      md: { width: "5", height: "5" },
      lg: { width: "6", height: "6" },
    },
    checked: {
      true: {
        bg: "accent.default",
        color: "bg.canvas",
        boxShadow: "sm",
      },
      false: {
        bg: "border.default",
        color: "bg.canvas",
      },
    },
  },
  defaultVariants: {
    size: "md",
    checked: false,
  },
});

// 3. Cyber Sci-Fi Toggle Implementation
const CyberToggleView = forwardRef<HTMLButtonElement, CyberToggleProps>(
  (
    {
      size = "md",
      checked: controlledChecked,
      onToggle,
      className = "",
      disabled = false,
      "data-testid": dataTestId = "toggle",
      ...buttonProps
    },
    ref,
  ) => {
    const isChecked = Boolean(controlledChecked);
    const handleCyberClick = createToggleClickHandler(
      buttonProps.onClick,
      onToggle,
      isChecked,
    );
    const { thumbTranslate } = resolveCyberDimensions(size, isChecked);

    return (
      <StyledCyberTrack
        ref={ref}
        type="button"
        role="switch"
        aria-checked={isChecked}
        disabled={disabled}
        onClick={handleCyberClick}
        data-testid={dataTestId}
        data-variant="cyber"
        size={size}
        checked={isChecked}
        className={className}
        {...buttonProps}
      >
        <StyledCyberThumb
          size={size}
          checked={isChecked}
          className={thumbTranslate}
        >
          <Zap size={size === "sm" ? CYBER_ICON_SM : CYBER_ICON_MD} />
        </StyledCyberThumb>
      </StyledCyberTrack>
    );
  },
);
CyberToggleView.displayName = "CyberToggleView";

const StyledSwitchTrack = styled("button", {
  base: {
    position: "relative",
    display: "inline-flex",
    alignItems: "center",
    borderRadius: "full",
    borderWidth: "1px",
    borderStyle: "solid",
    cursor: "pointer",
    userSelect: "none",
    transition: "all 200ms ease",
    _focusVisible: {
      outline: "none",
      ringWidth: "2px",
      ringColor: "border.focus",
    },
  },
  variants: {
    size: {
      sm: { width: "10", height: "5" },
      md: { width: "12", height: "6" },
      lg: { width: "14", height: "7" },
    },
    checked: {
      true: {
        bg: "accent.default",
        borderColor: "accent.default",
      },
      false: {
        bg: "bg.surface",
        borderColor: "border.default",
      },
    },
  },
  defaultVariants: {
    size: "md",
    checked: false,
  },
});

const StyledSwitchThumb = styled("span", {
  base: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "full",
    bg: "bg.canvas",
    boxShadow: "sm",
    transition: "transform 200ms ease",
  },
  variants: {
    size: {
      sm: { width: "3.5", height: "3.5" },
      md: { width: "4.5", height: "4.5" },
      lg: { width: "5.5", height: "5.5" },
    },
  },
  defaultVariants: {
    size: "md",
  },
});

// 4. Standard Switch Toggle Implementation
const SwitchToggleView = forwardRef<HTMLButtonElement, SwitchToggleProps>(
  (
    {
      size = "md",
      checked: controlledChecked,
      onToggle,
      className = "",
      disabled = false,
      "data-testid": dataTestId = "toggle",
      ...buttonProps
    },
    ref,
  ) => {
    const isChecked = Boolean(controlledChecked);
    const handleSwitchPress = createToggleClickHandler(
      buttonProps.onClick,
      onToggle,
      isChecked,
    );
    const { thumbTranslate } = resolveSwitchDimensions(size, isChecked);

    return (
      <StyledSwitchTrack
        ref={ref}
        type="button"
        role="switch"
        aria-checked={isChecked}
        disabled={disabled}
        onClick={handleSwitchPress}
        data-testid={dataTestId}
        data-variant="switch"
        size={size}
        checked={isChecked}
        className={className}
        {...buttonProps}
      >
        <StyledSwitchThumb size={size} className={thumbTranslate}>
          {isChecked && (
            <Check
              size={size === "sm" ? SWITCH_ICON_SM : SWITCH_ICON_MD}
              className={css({ color: "accent.default" })}
            />
          )}
        </StyledSwitchThumb>
      </StyledSwitchTrack>
    );
  },
);
SwitchToggleView.displayName = "SwitchToggleView";

const StyledDevButton = styled("button", {
  base: {
    display: "inline-flex",
    alignItems: "center",
    borderRadius: "full",
    borderWidth: "1px",
    borderStyle: "solid",
    cursor: "pointer",
    userSelect: "none",
    position: "relative",
    transition: "all 200ms ease",
    _focusVisible: {
      outline: "none",
      ringWidth: "2px",
      ringColor: "border.focus",
    },
  },
  variants: {
    size: {
      sm: { height: "7", px: "1", gap: "1" },
      md: { height: "8", px: "1.5", gap: "1.5" },
      lg: { height: "10", px: "2", gap: "2" },
    },
    active: {
      true: {
        bg: "status.warning.bg",
        borderColor: "status.warning.border",
        color: "status.warning.fg",
        boxShadow: "sm",
      },
      false: {
        bg: "bg.surface",
        borderColor: "border.default",
        color: "fg.muted",
        _hover: {
          borderColor: "border.focus",
          color: "fg.default",
        },
      },
    },
  },
  defaultVariants: {
    size: "md",
    active: false,
  },
});

const StyledDevBadge = styled("span", {
  base: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "full",
    transition: "all 200ms ease",
  },
  variants: {
    size: {
      sm: { width: "5", height: "5" },
      md: { width: "6", height: "6" },
      lg: { width: "7", height: "7" },
    },
    active: {
      true: {
        bg: "status.warning.fg",
        color: "status.warning.bg",
      },
      false: {
        bg: "bg.canvas",
        color: "fg.muted",
      },
    },
  },
  defaultVariants: {
    size: "md",
    active: false,
  },
});

const StyledDevLabel = styled("span", {
  base: {
    fontFamily: "var(--font-mono)",
    fontWeight: "bold",
    letterSpacing: "wider",
    textTransform: "uppercase",
    pr: "1",
  },
  variants: {
    size: {
      sm: { fontSize: "3xs" },
      md: { fontSize: "2xs" },
      lg: { fontSize: "xs" },
    },
  },
  defaultVariants: {
    size: "md",
  },
});

// 5. Dev Mode Theme Switcher (Solarized <-> Dev Theme)
const DevToggleView = forwardRef<HTMLButtonElement, DevToggleProps>(
  (
    {
      size = "md",
      isDev = import.meta.env.DEV,
      checked: controlledChecked,
      onToggle,
      className = "",
      disabled = false,
      "data-testid": dataTestId = "dev-theme-toggle",
      ...buttonProps
    },
    ref,
  ) => {
    const { t } = useTranslation();
    const themeContext = useTheme();
    const isDevTheme =
      controlledChecked !== undefined
        ? controlledChecked
        : themeContext?.themeFamily === "dev";

    if (!isDev) {
      return null;
    }

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      buttonProps.onClick?.(e);
      if (e.defaultPrevented) return;
      const nextDevTheme = !isDevTheme;
      if (onToggle) {
        onToggle(nextDevTheme);
      } else if (themeContext?.setThemeFamily) {
        themeContext.setThemeFamily(nextDevTheme ? "dev" : "solarized");
      }
    };

    const iconSize = getDevIconSize(size);

    return (
      <StyledDevButton
        ref={ref}
        type="button"
        role="switch"
        aria-checked={isDevTheme}
        aria-label={
          isDevTheme
            ? t("theme.switchToSolarized", "Switch to Solarized theme")
            : t("theme.switchToDev", "Switch to Dev theme")
        }
        disabled={disabled}
        onClick={handleClick}
        data-testid={dataTestId}
        data-variant="dev"
        size={size}
        active={isDevTheme}
        className={cx("group motion-tactile", className)}
        {...buttonProps}
      >
        <StyledDevBadge size={size} active={isDevTheme}>
          {isDevTheme ? (
            <Terminal size={iconSize} />
          ) : (
            <Palette size={iconSize} />
          )}
        </StyledDevBadge>
        <StyledDevLabel size={size}>
          {isDevTheme ? "DEV" : "SOL"}
        </StyledDevLabel>
      </StyledDevButton>
    );
  },
);
DevToggleView.displayName = "DevToggleView";

export const Toggle = forwardRef<HTMLButtonElement, ToggleProps>(
  (props, ref) => {
    const {
      variant = "switch",
      activeOption,
      options,
      languages,
      onOptionChange,
      onLanguageChange,
      checked,
      isDark,
      isDev,
      showLabels,
      onToggle,
      ...restProps
    } = props;

    switch (variant) {
      case "zenith":
        return (
          <ZenithToggleView
            ref={ref}
            checked={checked}
            isDark={isDark}
            showLabels={showLabels}
            onToggle={onToggle}
            {...restProps}
          />
        );
      case "meridian":
        return (
          <MeridianToggleView
            ref={ref}
            activeOption={activeOption}
            options={options}
            languages={languages}
            onOptionChange={onOptionChange}
            onLanguageChange={onLanguageChange}
            {...restProps}
          />
        );
      case "cyber":
        return (
          <CyberToggleView
            ref={ref}
            checked={checked}
            onToggle={onToggle}
            {...restProps}
          />
        );
      case "dev":
        return (
          <DevToggleView
            ref={ref}
            isDev={isDev}
            checked={checked}
            onToggle={onToggle}
            {...restProps}
          />
        );
      default:
        return (
          <SwitchToggleView
            ref={ref}
            checked={checked}
            onToggle={onToggle}
            {...restProps}
          />
        );
    }
  },
);

Toggle.displayName = "Toggle";

export const ZenithThemeToggle = forwardRef<
  HTMLButtonElement,
  ZenithToggleProps
>((props, ref) => <Toggle ref={ref} variant="zenith" {...props} />);
ZenithThemeToggle.displayName = "ZenithThemeToggle";

export const LanguageToggle = forwardRef<
  HTMLButtonElement,
  MeridianToggleProps
>((props, ref) => <Toggle ref={ref} variant="meridian" {...props} />);
LanguageToggle.displayName = "LanguageToggle";

export const LanguageSwitcher = LanguageToggle;

export const DevThemeToggle = forwardRef<HTMLButtonElement, DevToggleProps>(
  (props, ref) => <Toggle ref={ref} variant="dev" {...props} />,
);
DevThemeToggle.displayName = "DevThemeToggle";
