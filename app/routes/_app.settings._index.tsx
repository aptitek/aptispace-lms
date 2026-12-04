import { redirect } from "react-router";

export function loader() {
  return redirect("/settings/preferences");
}

export function clientLoader() {
  return redirect("/settings/preferences");
}
