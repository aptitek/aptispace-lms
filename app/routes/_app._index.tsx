import { useTranslation } from "react-i18next";
import { Link, useOutletContext } from "react-router";
import { Badge, Card, CollectionHeader, GridTrackLayout } from "reapti";
import { css } from "styled-system/css";
import type { AppBootstrapPayload } from "../../src/core/contracts/settings";
import type { UserAffiliationDto } from "../../src/core/contracts/user";

const dashboardStackStyle = css({
  display: "flex",
  flexDirection: "column",
  gap: "6",
});

const heroRowStyle = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "3",
});

const quickLinksRowStyle = css({
  display: "flex",
  flexWrap: "wrap",
  gap: "3",
});

const pillLinkStyle = css({
  display: "inline-flex",
  alignItems: "center",
  minHeight: "touch",
  paddingInline: "5",
  borderRadius: "full",
  bg: "primaryContainer",
  color: "onPrimaryContainer",
  textDecoration: "none",
  fontWeight: "600",
});

function AffiliationsGridSection(props: {
  readonly affiliations: readonly UserAffiliationDto[];
}) {
  const { t } = useTranslation();
  return (
    <GridTrackLayout
      ariaLabel={t("dashboard.affiliations_aria")}
      header={
        <CollectionHeader
          title={t("dashboard.affiliations_title")}
          count={props.affiliations.length}
        />
      }
      empty={<p>{t("dashboard.affiliations_empty")}</p>}
    >
      {props.affiliations.length > 0
        ? props.affiliations.map((aff) => (
            <div key={aff.id} role="listitem">
              <Card
                size="sm"
                header={<strong>{aff.institutionName}</strong>}
                footer={<span>{aff.role}</span>}
              >
                <p>{aff.cohortName ?? aff.institutionName}</p>
              </Card>
            </div>
          ))
        : null}
    </GridTrackLayout>
  );
}

export function DashboardOverview(props: {
  readonly bootstrap: AppBootstrapPayload;
}) {
  const { t } = useTranslation();
  const { user, etag } = props.bootstrap;

  return (
    <div className={dashboardStackStyle} data-testid="dashboard-view">
      <div className={heroRowStyle}>
        <div>
          <h1>{t("dashboard.welcome", { name: user.displayName })}</h1>
          <h2>{t("app.subtitle")}</h2>
        </div>
        <Badge tone="primary" size="large" testId="dashboard-role-badge">
          {t("dashboard.role_badge", { role: user.globalRole })}
        </Badge>
      </div>

      <Card
        size="md"
        dataTestId="dashboard-edge-card"
        header={<CollectionHeader title={t("dashboard.edge_card_title")} />}
      >
        <p className="app-etag-text" data-testid="dashboard-etag-text">
          {t("dashboard.edge_etag", { etag })}
        </p>
      </Card>

      <AffiliationsGridSection affiliations={user.affiliations} />

      <Card
        size="md"
        header={<CollectionHeader title={t("dashboard.quick_actions_title")} />}
      >
        <nav
          aria-label={t("dashboard.quick_actions_title")}
          className={quickLinksRowStyle}
        >
          <Link to="/settings/profile" className={pillLinkStyle}>
            {t("dashboard.open_profile")}
          </Link>
          <Link to="/settings/preferences" className={pillLinkStyle}>
            {t("dashboard.open_preferences")}
          </Link>
          <Link to="/settings/security" className={pillLinkStyle}>
            {t("dashboard.open_security")}
          </Link>
        </nav>
      </Card>
    </div>
  );
}

export default function AppIndexRoute() {
  const bootstrap = useOutletContext<AppBootstrapPayload>();
  return <DashboardOverview bootstrap={bootstrap} />;
}
