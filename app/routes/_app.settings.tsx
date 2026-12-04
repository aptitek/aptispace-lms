import { useTranslation } from "react-i18next";
import { NavLink, Outlet, useOutletContext } from "react-router";
import { css } from "styled-system/css";
import type { AppBootstrapPayload } from "../../src/core/contracts/settings";

const settingsContainerStyle = css({
  display: "flex",
  flexDirection: "column",
  gap: "6",
});

const tabNavStyle = css({
  display: "flex",
  flexWrap: "wrap",
  gap: "2",
});

const tabBaseStyle = css({
  display: "inline-flex",
  alignItems: "center",
  minHeight: "touch",
  paddingInline: "5",
  borderRadius: "full",
  bg: "surfaceContainerHigh",
  color: "onSurface",
  textDecoration: "none",
  fontWeight: "600",
});

const tabActiveStyle = css({
  display: "inline-flex",
  alignItems: "center",
  minHeight: "touch",
  paddingInline: "5",
  borderRadius: "full",
  bg: "primary",
  color: "onPrimary",
  textDecoration: "none",
  fontWeight: "600",
});

export default function SettingsLayoutRoute() {
  const { t } = useTranslation();
  const bootstrap = useOutletContext<AppBootstrapPayload>();

  return (
    <div className={settingsContainerStyle}>
      <div>
        <h1>{t("settings.heading")}</h1>
        <h2>{t("app.subtitle")}</h2>
      </div>
      <nav aria-label={t("settings.tabs_aria")} className={tabNavStyle}>
        <NavLink
          to="/settings/profile"
          className={({ isActive }) => (isActive ? tabActiveStyle : tabBaseStyle)}
        >
          {t("nav.profile")}
        </NavLink>
        <NavLink
          to="/settings/preferences"
          className={({ isActive }) => (isActive ? tabActiveStyle : tabBaseStyle)}
        >
          {t("nav.preferences")}
        </NavLink>
        <NavLink
          to="/settings/security"
          className={({ isActive }) => (isActive ? tabActiveStyle : tabBaseStyle)}
        >
          {t("nav.security")}
        </NavLink>
      </nav>
      <Outlet context={bootstrap} />
    </div>
  );
}
