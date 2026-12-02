import { formatTitle, t } from "./index";
import { ActionButton } from "./components/atoms/ActionButton";

export function HomePage() {
  return (
    <main className="app-shell">
      <img src="/assets/logo.svg" alt={t("app.logo_alt")} />
      <h1>{formatTitle(t("app.title"))}</h1>
      <ActionButton label={t("app.cta")} />
    </main>
  );
}
