import { useTranslation } from "react-i18next";
import {
  AnimationDecorator,
  Switch,
  type AnimationPresetName,
  type ThemeMode,
} from "reapti";
import type { SupportedLocale } from "../../core/contracts/settings";

const NOOP = () => {};

function FancyRailSwitch(props: {
  readonly checked: boolean;
  readonly locale: SupportedLocale;
  readonly ariaLabel: string;
  readonly dataTestId: string;
  readonly bgPreset: AnimationPresetName;
  readonly handlePreset: AnimationPresetName;
  readonly onToggle: () => void;
}) {
  return (
    <div className="landing-rail-switch-row">
      <div className="landing-rail-switch-scale">
        <Switch
          checked={props.checked}
          size="medium"
          locale={props.locale}
          ariaLabel={props.ariaLabel}
          dataTestId={props.dataTestId}
          background={
            <AnimationDecorator
              preset={props.bgPreset}
              active={props.checked}
            />
          }
          handleContent={
            <AnimationDecorator
              preset={props.handlePreset}
              active={props.checked}
            />
          }
          onChange={props.onToggle}
        />
      </div>
    </div>
  );
}

export function LandingPreferenceSwitches(props: {
  readonly themeMode: ThemeMode;
  readonly locale: SupportedLocale;
  readonly effectsEnabled?: boolean;
  readonly onToggleTheme: () => void;
  readonly onToggleLocale: () => void;
  readonly onToggleEffects?: () => void;
}) {
  const { t } = useTranslation();

  return (
    <div
      className="landing-rail-switches"
      data-testid="landing-preference-switches"
    >
      <FancyRailSwitch
        checked={props.themeMode === "dark"}
        locale={props.locale}
        ariaLabel={t("landing.theme_switch_aria")}
        dataTestId="landing-theme-switch"
        bgPreset="celestial-sky"
        handlePreset="celestial-orb"
        onToggle={props.onToggleTheme}
      />
      <FancyRailSwitch
        checked={props.locale === "fr"}
        locale={props.locale}
        ariaLabel={t("landing.locale_switch_aria")}
        dataTestId="landing-locale-switch"
        bgPreset="channel-map"
        handlePreset="locale-flag-orb"
        onToggle={props.onToggleLocale}
      />
      <FancyRailSwitch
        checked={props.effectsEnabled ?? true}
        locale={props.locale}
        ariaLabel={t("landing.effects_switch_aria")}
        dataTestId="landing-effects-switch"
        bgPreset="aurora-waves"
        handlePreset="sparkle-burst"
        onToggle={props.onToggleEffects ?? NOOP}
      />
    </div>
  );
}
