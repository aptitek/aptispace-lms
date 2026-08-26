import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("edge-status", "routes/edge-status.tsx"),
  route("api/health", "routes/api.health.ts"),
  route("auth/github", "routes/auth.github.ts"),
  route("auth/github/callback", "routes/auth.github.callback.ts"),
  route("auth/dev-login", "routes/auth.dev-login.ts"),
  route("auth/impersonate", "routes/auth.impersonate.ts"),
  route("auth/stop-impersonating", "routes/auth.stop-impersonating.ts"),
  route("auth/logout", "routes/auth.logout.ts"),
] satisfies RouteConfig;
