import { useTranslation } from "react-i18next";
import { Outlet, redirect, type LoaderFunctionArgs } from "react-router";
import { css } from "styled-system/css";
import { useSystemStatus } from "../../src/client/state/system-status-context";
import { SystemStatusBadge } from "../../src/components/molecules/SystemStatusBadge";
import { openAuthenticatedScope } from "../../src/server/http-helpers";

const publicShellStyle = css({
  minHeight: "full",
  display: "flex",
  flexDirection: "column",
  bg: "background",
  color: "onBackground",
  padding: "6",
  gap: "6",
});

const publicHeaderStyle = css({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "4",
});

const brandGroupStyle = css({
  display: "flex",
  alignItems: "center",
  gap: "3",
});

const logoStyle = css({
  width: "brand",
  height: "brand",
});

const publicMainStyle = css({
  flex: "1",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
});

export async function loader({ request, context }: LoaderFunctionArgs) {
  const scope = await openAuthenticatedScope(request, context, "read-replica");
  if (scope.ok) {
    return redirect("/", { headers: scope.data.collectCookies() });
  }
  return null;
}

export default function PublicLayout() {
  const { t } = useTranslation();
  const sys = useSystemStatus();

  return (
    <div className={publicShellStyle}>
      <header className={publicHeaderStyle}>
        <div className={brandGroupStyle}>
          <img
            src="/assets/logo.svg"
            alt={t("app.logo_alt")}
            className={logoStyle}
          />
          <div>
            <strong>{t("app.title")}</strong>
            <p>{t("app.subtitle")}</p>
          </div>
        </div>
        <SystemStatusBadge
          status={sys.state.indicator}
          pendingCount={sys.state.pendingMutations}
          incidentCount={sys.state.incidentCount}
          isCenterOpen={sys.state.isDrawerOpen}
          onOpenCenter={sys.openDrawer}
        />
      </header>
      <main className={publicMainStyle}>
        <Outlet />
      </main>
    </div>
  );
}
