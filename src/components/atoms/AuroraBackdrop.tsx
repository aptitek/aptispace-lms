import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { AuroraBackground, type ThemeMode } from "reapti";

export type { ThemeMode };

export function resolveAuroraBackdropProps(themeMode: ThemeMode) {
  const isLight = themeMode !== "dark";
  return {
    lightMode: isLight,
    opacity: isLight ? 0.34 : 0.44,
    brightness: 0.85,
    height: 0.42,
    blend: 0.62,
    glow: 0.55,
    layers: 2,
    speed: 0.65,
    amplitude: 0.9,
    mouseInteraction: false,
  } as const;
}

export function AuroraBackdrop(props: {
  readonly themeMode: ThemeMode;
  readonly className?: string;
  readonly forceFallback?: boolean;
  readonly dataTestId?: string;
}) {
  const { t, i18n } = useTranslation();
  const [hydrated, setHydrated] = useState(false);
  const visual = resolveAuroraBackdropProps(props.themeMode);

  useEffect(() => {
    setHydrated(true);
  }, []);

  const rootClass = props.className
    ? `onboarding-aurora-layer ${props.className}`
    : "onboarding-aurora-layer";

  return (
    <AuroraBackground
      amplitude={visual.amplitude}
      blend={visual.blend}
      speed={visual.speed}
      height={visual.height}
      glow={visual.glow}
      brightness={visual.brightness}
      layers={visual.layers}
      opacity={visual.opacity}
      lightMode={visual.lightMode}
      mouseInteraction={visual.mouseInteraction}
      dpr={0.5}
      direction="top"
      intro
      locale={i18n.language}
      ariaLabel={t("onboarding.aurora_aria")}
      className={rootClass}
      forceFallback={props.forceFallback ?? !hydrated}
      dataTestId={props.dataTestId ?? "onboarding-aurora"}
    />
  );
}
