import { redirect, type LoaderFunctionArgs } from "react-router";

export function loader({ request }: LoaderFunctionArgs) {
  const url = new URL(request.url);
  const redirectTarget = url.searchParams.get("redirect");
  if (!redirectTarget) {
    return redirect("/onboarding");
  }
  return redirect(`/onboarding?redirect=${encodeURIComponent(redirectTarget)}`);
}
