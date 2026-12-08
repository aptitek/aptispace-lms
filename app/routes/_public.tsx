import { useState, type Dispatch, type SetStateAction } from "react";
import { useTranslation } from "react-i18next";
import {
  Outlet,
  redirect,
  useLocation,
  useNavigate,
  type LoaderFunctionArgs,
} from "react-router";
import "../../styles/landing.css";
import "../../styles/landing-rail.css";
import "../../styles/landing-responsive.css";
import { useClientPreferences } from "../../src/client/state/client-preferences-context";
import { useSystemStatus } from "../../src/client/state/system-status-context";
import { useToast } from "../../src/client/state/toast-context";
import {
  AuroraBackdrop,
  type ThemeMode,
} from "../../src/components/atoms/AuroraBackdrop";
import { GalaxyBackdrop } from "../../src/components/atoms/GalaxyBackdrop";
import { AptitekFooterChip } from "../../src/components/molecules/AptitekFooterChip";
import { LandingNavRail } from "../../src/components/organisms/LandingNavRail";
import {
  DEV_ONBOARDING_PROFILE,
  type OnboardingProfile,
} from "../../src/core/onboarding/profile";
import { openAuthenticatedScope } from "../../src/server/http-helpers";

export interface PublicOutletContext {
  readonly onboardingProfile: OnboardingProfile;
  readonly setOnboardingProfile: Dispatch<SetStateAction<OnboardingProfile>>;
}

export async function loader({ request, context }: LoaderFunctionArgs) {
  const scope = await openAuthenticatedScope(request, context, "read-replica");
  if (scope.ok) {
    return redirect("/", { headers: scope.data.collectCookies() });
  }
  return null;
}

function usePreferenceToastHandlers() {
  const { t } = useTranslation();
  const prefs = useClientPreferences();
  const { pushToast } = useToast();

  const onToggleTheme = () => {
    const nextDark = prefs.themeMode !== "dark";
    prefs.toggleThemeMode();
    pushToast({
      id: "pref-theme",
      message: nextDark ? t("toasts.theme_dark") : t("toasts.theme_light"),
    });
  };

  const onToggleLocale = () => {
    const nextFr = prefs.locale !== "fr";
    prefs.toggleLocale();
    pushToast({
      id: "pref-locale",
      message: nextFr ? t("toasts.locale_fr") : t("toasts.locale_en"),
    });
  };

  const onToggleEffects = () => {
    const nextEnabled = !prefs.effectsEnabled;
    prefs.toggleEffects();
    pushToast({
      id: "pref-effects",
      message: nextEnabled ? t("toasts.effects_on") : t("toasts.effects_off"),
    });
  };

  return { prefs, onToggleTheme, onToggleLocale, onToggleEffects };
}

function useSessionRailHandlers(
  setOnboardingProfile: Dispatch<SetStateAction<OnboardingProfile>>,
) {
  const { t } = useTranslation();
  const sys = useSystemStatus();
  const { pushToast } = useToast();
  const navigate = useNavigate();

  const onOpenCenter = () => {
    sys.openDrawer();
    pushToast({
      id: "status-center",
      message: t("toasts.diagnostic_opened"),
      severity: sys.state.incidentCount > 0 ? "warning" : "info",
    });
  };

  const onLogout = () => {
    setOnboardingProfile(DEV_ONBOARDING_PROFILE);
    pushToast({
      id: "session-logout",
      message: t("toasts.signed_out"),
      severity: "info",
    });
    void navigate("/login");
  };

  const onNavigateSchools = () => {
    void navigate("/schools");
  };

  return { sys, onOpenCenter, onLogout, onNavigateSchools };
}

function PublicBackdropSlot(props: {
  readonly useAurora: boolean;
  readonly effectsEnabled: boolean;
  readonly themeMode: ThemeMode;
}) {
  const fallbackProps = props.effectsEnabled ? {} : { forceFallback: true };
  if (props.useAurora) {
    return (
      <AuroraBackdrop themeMode={props.themeMode} {...fallbackProps} />
    );
  }
  return (
    <GalaxyBackdrop interactive={props.effectsEnabled} {...fallbackProps} />
  );
}

function PublicMainColumn(props: {
  readonly outletContext: PublicOutletContext;
  readonly showJwstCredit: boolean;
}) {
  return (
    <div className="landing-main-column">
      <main className="landing-center-stage">
        <Outlet context={props.outletContext} />
      </main>
      <footer className="landing-footer">
        <AptitekFooterChip showJwstCredit={props.showJwstCredit} />
      </footer>
    </div>
  );
}

export default function PublicLayout() {
  const location = useLocation();
  const isSchools = location.pathname.startsWith("/schools");
  const isWorkspaceStage =
    location.pathname.startsWith("/onboarding") || isSchools;
  const [onboardingProfile, setOnboardingProfile] = useState<OnboardingProfile>(
    DEV_ONBOARDING_PROFILE,
  );
  const prefHandlers = usePreferenceToastHandlers();
  const sessionHandlers = useSessionRailHandlers(setOnboardingProfile);
  const userRailProps = isWorkspaceStage
    ? { userProfile: onboardingProfile, onLogout: sessionHandlers.onLogout }
    : {};

  return (
    <div className="landing-viewport" data-testid="landing-viewport">
      <PublicBackdropSlot
        useAurora={isWorkspaceStage}
        effectsEnabled={prefHandlers.prefs.effectsEnabled}
        themeMode={prefHandlers.prefs.themeMode}
      />
      <LandingNavRail
        themeMode={prefHandlers.prefs.themeMode}
        locale={prefHandlers.prefs.locale}
        effectsEnabled={prefHandlers.prefs.effectsEnabled}
        activeNavId={isSchools ? "schools" : null}
        onNavigateSchools={sessionHandlers.onNavigateSchools}
        {...userRailProps}
        status={sessionHandlers.sys.state.indicator}
        pendingCount={sessionHandlers.sys.state.pendingMutations}
        incidentCount={sessionHandlers.sys.state.incidentCount}
        isCenterOpen={sessionHandlers.sys.state.isDrawerOpen}
        onToggleTheme={prefHandlers.onToggleTheme}
        onToggleLocale={prefHandlers.onToggleLocale}
        onToggleEffects={prefHandlers.onToggleEffects}
        onOpenCenter={sessionHandlers.onOpenCenter}
      />
      <PublicMainColumn
        outletContext={{ onboardingProfile, setOnboardingProfile }}
        showJwstCredit={
          !isWorkspaceStage && !prefHandlers.prefs.effectsEnabled
        }
      />
    </div>
  );
}
