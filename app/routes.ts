import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("edge-status", "routes/edge-status.tsx"),
] satisfies RouteConfig;
