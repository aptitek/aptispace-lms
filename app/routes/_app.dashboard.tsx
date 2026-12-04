import { useOutletContext } from "react-router";
import type { AppBootstrapPayload } from "../../src/core/contracts/settings";
import { DashboardOverview } from "./_app._index";

export default function DashboardAliasRoute() {
  const bootstrap = useOutletContext<AppBootstrapPayload>();
  return <DashboardOverview bootstrap={bootstrap} />;
}
