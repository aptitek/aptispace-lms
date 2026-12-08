import type { ReactNode } from "react";
import type { TFunction } from "i18next";
import { useTranslation } from "react-i18next";
import {
  Badge,
  PillNavRail,
  type BadgeTone,
  type PillNavRailItem,
  type ThemeMode,
} from "reapti";
import type { SupportedLocale } from "../../core/contracts/settings";
import type { OnboardingProfile } from "../../core/onboarding/profile";
import { BrandWordmark } from "../atoms/BrandWordmark";
import { LandingPreferenceSwitches } from "../molecules/LandingPreferenceSwitches";
import { RailUserAvatar } from "../molecules/RailUserAvatar";
import type { SystemIndicatorKind } from "../molecules/SystemStatusBadge";

function RailBrandIcon() {
  const { t } = useTranslation();
  return (
    <img
      src="/favicon.svg"
      alt={t("landing.brand_compact_alt")}
      className="landing-rail-favicon"
      data-testid="landing-rail-favicon"
    />
  );
}

function buildSchoolsNavItems(label: string): readonly PillNavRailItem[] {
  return [{ id: "schools", label, icon: "school", selectedIcon: "school" }];
}

type DiagnosticBadgeSpec = Readonly<{
  tone: BadgeTone;
  dim: boolean;
  content?: string;
  ariaLabel: string;
}>;

function resolveDiagnosticBadge(
  status: SystemIndicatorKind,
  pendingCount: number,
  incidentCount: number,
  t: TFunction,
): DiagnosticBadgeSpec {
  if (status === "incident" || incidentCount > 0) {
    const label = t("status.incident_reported", { count: incidentCount });
    return {
      tone: "error",
      dim: false,
      content: incidentCount > 1 ? String(incidentCount) : "×",
      ariaLabel: t("status.open_center_aria", { status: label }),
    };
  }
  if (status === "offline" || status === "degraded") {
    return {
      tone: "warning",
      dim: false,
      ...(pendingCount > 0 ? { content: String(pendingCount) } : {}),
      ariaLabel: t("status.open_center_aria", {
        status: t("status.offline_short"),
      }),
    };
  }
  return {
    tone: "muted",
    dim: true,
    ariaLabel: t("landing.diagnostic_nominal_aria"),
  };
}

function RailDiagnosticFooter(props: {
  readonly status: SystemIndicatorKind;
  readonly pendingCount: number;
  readonly incidentCount: number;
  readonly isCenterOpen: boolean;
  readonly onOpenCenter: () => void;
}) {
  const { t } = useTranslation();
  const spec = resolveDiagnosticBadge(
    props.status,
    props.pendingCount,
    props.incidentCount,
    t,
  );
  return (
    <Badge
      status
      pulse
      dim={spec.dim}
      tone={spec.tone}
      size={spec.content ? "medium" : "small"}
      expanded={props.isCenterOpen}
      controlsId="diagnostic-center-dialog"
      ariaLabel={spec.ariaLabel}
      testId="rail-diagnostic"
      onSelect={props.onOpenCenter}
    >
      {spec.content}
    </Badge>
  );
}

function RailUserAvatarSlot(props: {
  readonly locale: SupportedLocale;
  readonly userProfile?: OnboardingProfile | undefined;
  readonly isImpersonating?: boolean | undefined;
  readonly onLogout?: (() => void) | undefined;
  readonly onStopImpersonating?: (() => void) | undefined;
}) {
  if (!props.userProfile || !props.onLogout) return null;
  const impersonateProps =
    props.isImpersonating !== undefined
      ? { isImpersonating: props.isImpersonating }
      : {};
  const stopProps = props.onStopImpersonating
    ? { onStopImpersonating: props.onStopImpersonating }
    : {};
  return (
    <RailUserAvatar
      profile={props.userProfile}
      locale={props.locale}
      {...impersonateProps}
      onLogout={props.onLogout}
      {...stopProps}
    />
  );
}

function RailPreferenceSlot(props: {
  readonly themeMode: ThemeMode;
  readonly locale: SupportedLocale;
  readonly effectsEnabled?: boolean;
  readonly userProfile?: OnboardingProfile;
  readonly isImpersonating?: boolean;
  readonly onLogout?: () => void;
  readonly onStopImpersonating?: () => void;
  readonly onToggleTheme: () => void;
  readonly onToggleLocale: () => void;
  readonly onToggleEffects?: () => void;
}) {
  return (
    <>
      <RailUserAvatarSlot
        locale={props.locale}
        userProfile={props.userProfile}
        isImpersonating={props.isImpersonating}
        onLogout={props.onLogout}
        onStopImpersonating={props.onStopImpersonating}
      />
      <LandingPreferenceSwitches
        themeMode={props.themeMode}
        locale={props.locale}
        {...(props.effectsEnabled !== undefined
          ? { effectsEnabled: props.effectsEnabled }
          : {})}
        onToggleTheme={props.onToggleTheme}
        onToggleLocale={props.onToggleLocale}
        {...(props.onToggleEffects
          ? { onToggleEffects: props.onToggleEffects }
          : {})}
      />
    </>
  );
}

function RailShellContent(props: {
  readonly locale: SupportedLocale;
  readonly railAria: string;
  readonly schoolsLabel: string;
  readonly activeNavId?: "schools" | null | undefined;
  readonly onNavigateSchools?: (() => void) | undefined;
  readonly footer: ReactNode;
  readonly children: ReactNode;
}) {
  const handleSelect = (_idx: number, item: PillNavRailItem) => {
    if (item.id === "schools") {
      props.onNavigateSchools?.();
    }
  };

  return (
    <PillNavRail
      side="left"
      mode="compact"
      items={buildSchoolsNavItems(props.schoolsLabel)}
      selectedIndex={props.activeNavId === "schools" ? 0 : -1}
      ariaLabel={props.railAria}
      locale={props.locale}
      className="landing-pill-rail"
      dataTestId="landing-pill-nav-rail"
      home={<RailBrandIcon />}
      homeLabel={<BrandWordmark dataTestId="landing-rail-brand-wordmark" />}
      footer={props.footer}
      onSelect={handleSelect}
    >
      {props.children}
    </PillNavRail>
  );
}

export function LandingNavRail(props: {
  readonly themeMode: ThemeMode;
  readonly locale: SupportedLocale;
  readonly effectsEnabled?: boolean;
  readonly activeNavId?: "schools" | null;
  readonly onNavigateSchools?: () => void;
  readonly userProfile?: OnboardingProfile;
  readonly isImpersonating?: boolean;
  readonly onLogout?: () => void;
  readonly onStopImpersonating?: () => void;
  readonly status: SystemIndicatorKind;
  readonly pendingCount: number;
  readonly incidentCount: number;
  readonly isCenterOpen: boolean;
  readonly onToggleTheme: () => void;
  readonly onToggleLocale: () => void;
  readonly onToggleEffects?: () => void;
  readonly onOpenCenter: () => void;
}) {
  const { t } = useTranslation();
  const railAria = t("landing.rail_aria");
  return (
    <aside
      className="landing-rail-shell"
      aria-label={railAria}
      data-testid="landing-rail-shell"
    >
      <RailShellContent
        locale={props.locale}
        railAria={railAria}
        schoolsLabel={t("nav.schools")}
        activeNavId={props.activeNavId}
        onNavigateSchools={props.onNavigateSchools}
        footer={<RailDiagnosticFooter {...props} />}
      >
        <RailPreferenceSlot {...props} />
      </RailShellContent>
    </aside>
  );
}
