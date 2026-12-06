import { type ReactNode, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Galaxy } from "reapti";

export const LANDING_GALAXY_SPIKES = 6;

export function resolveGalaxyBackdropConfig(interactive = true) {
  return {
    disableAnimation: !interactive,
    mouseInteraction: interactive,
    mouseRepulsion: interactive,
    starSpeed: interactive ? 0.35 : 0.1,
    twinkleIntensity: interactive ? 0.3 : 0.15,
  };
}

export function GalaxyBackdrop(props: {
  readonly className?: string;
  readonly forceFallback?: boolean;
  readonly interactive?: boolean;
  readonly dataTestId?: string;
  readonly children?: ReactNode;
}) {
  const { t, i18n } = useTranslation();
  const [hydrated, setHydrated] = useState(false);
  const motion = resolveGalaxyBackdropConfig(props.interactive ?? true);

  useEffect(() => {
    setHydrated(true);
  }, []);

  const rootClass = props.className
    ? `landing-galaxy-layer ${props.className}`
    : "landing-galaxy-layer";

  return (
    <Galaxy
      spikeCount={LANDING_GALAXY_SPIKES}
      density={0.85}
      glowIntensity={0.35}
      disableAnimation={motion.disableAnimation}
      starSpeed={motion.starSpeed}
      twinkleIntensity={motion.twinkleIntensity}
      mouseInteraction={motion.mouseInteraction}
      mouseRepulsion={motion.mouseRepulsion}
      repulsionMode="repel"
      repulsionStrength={0.8}
      locale={i18n.language}
      ariaLabel={t("landing.galaxy_aria")}
      className={rootClass}
      forceFallback={props.forceFallback ?? !hydrated}
      dataTestId={props.dataTestId ?? "landing-galaxy"}
    >
      {props.children}
    </Galaxy>
  );
}
