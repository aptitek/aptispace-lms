import path from "node:path";
import { fileURLToPath } from "node:url";
import { cloudflare } from "@cloudflare/vite-plugin";
import { reactRouter } from "@react-router/dev/vite";
import { defineConfig, type Plugin } from "vite";

const rootDir = fileURLToPath(new URL(".", import.meta.url));
const rootStyledSystem = path.join(rootDir, "styled-system");
const reaptiDir = path.join(rootDir, "packages", "reapti");
const reaptiSrcDir = path.join(reaptiDir, "src");
const reaptiStyledSystem = path.join(reaptiDir, "styled-system");

const PANDA_DEV_VIRTUAL_ID = "\0reapti-panda-dev-noop";
const PANDA_DEV_STUB =
  "const id = (v) => v; export const defineSlotRecipe = id; export const defineRecipe = id; export const defineTokens = id; export const defineSemanticTokens = id; export const defineKeyframes = id; export const defineGlobalStyles = id; export const definePreset = id;";

const REAPTI_PREBUNDLE_DEPS = [
  "@m3e/react/badge",
  "@m3e/react/button",
  "@m3e/react/card",
  "@m3e/react/chips",
  "@m3e/react/icon",
  "@m3e/react/icon-button",
  "@m3e/react/nav-bar",
  "@m3e/react/nav-rail",
  "@m3e/react/progress-indicator",
  "@m3e/react/shape",
  "@m3e/react/skeleton",
  "@m3e/react/switch",
  "@mdi/js",
  "maplibre-gl",
  "zod",
];

function resolveReaptiTarget(
  source: string,
  importer: string | undefined,
): string | null {
  if (source === "reapti") {
    return path.join(reaptiSrcDir, "index.ts");
  }
  if (!source.startsWith("styled-system/")) {
    return null;
  }
  const sub = source.slice("styled-system/".length);
  const isReaptiImporter = importer?.startsWith(reaptiDir) ?? false;
  const base = isReaptiImporter ? reaptiStyledSystem : rootStyledSystem;
  return path.join(base, sub);
}

function reaptiLiveHmrPlugin(): Plugin {
  return {
    name: "reapti-live-hmr",
    enforce: "pre",
    resolveId(source, importer) {
      if (source === "@pandacss/dev") {
        return PANDA_DEV_VIRTUAL_ID;
      }
      const target = resolveReaptiTarget(source, importer);
      if (!target) return null;
      return this.resolve(target, importer, { skipSelf: true });
    },
    load(id) {
      return id === PANDA_DEV_VIRTUAL_ID ? PANDA_DEV_STUB : null;
    },
  };
}

export default defineConfig(({ command }) => ({
  resolve: {
    dedupe: ["react", "react-dom"],
    alias:
      command === "serve"
        ? {}
        : {
            "styled-system": rootStyledSystem,
          },
  },
  optimizeDeps: {
    exclude: ["reapti", "@pandacss/dev"],
    include: REAPTI_PREBUNDLE_DEPS,
  },
  server: {
    fs: {
      allow: [rootDir, reaptiDir],
    },
  },
  plugins: [
    ...(command === "serve" ? [reaptiLiveHmrPlugin()] : []),
    cloudflare({ viteEnvironment: { name: "ssr" } }),
    reactRouter(),
  ],
}));
