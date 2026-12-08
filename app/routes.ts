import {
  type RouteConfig,
  index,
  layout,
  route,
} from "@react-router/dev/routes";

export default [
  layout("routes/_public.tsx", [
    route("login", "routes/_public.login.tsx"),
    route("onboarding", "routes/_public.onboarding.tsx"),
    route("schools", "routes/_public.schools.tsx"),
    route("auth/github", "routes/_public.auth-github.ts"),
  ]),
  route("logout", "routes/logout.ts"),
  route("api/telemetry", "routes/api.telemetry.ts"),
  route("api/avatars/:userId/:fileId", "routes/api.avatars.ts"),
  layout("routes/_app.tsx", [
    index("routes/_app._index.tsx"),
    route("dashboard", "routes/_app.dashboard.tsx"),
    route("settings", "routes/_app.settings.tsx", [
      index("routes/_app.settings._index.tsx"),
      route("profile", "routes/_app.settings.profile.tsx"),
      route("preferences", "routes/_app.settings.preferences.tsx"),
      route("security", "routes/_app.settings.security.tsx"),
    ]),
  ]),
] satisfies RouteConfig;
