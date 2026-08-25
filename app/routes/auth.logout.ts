import { redirect } from "react-router";
import { destroySessionCookie } from "~/lib/auth.server";

function handleLogoutRedirect() {
  return redirect("/", {
    headers: {
      "Set-Cookie": destroySessionCookie(),
    },
  });
}

export async function action() {
  return handleLogoutRedirect();
}

export async function loader() {
  return handleLogoutRedirect();
}
