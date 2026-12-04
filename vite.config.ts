import { fileURLToPath } from "node:url";
import { cloudflare } from "@cloudflare/vite-plugin";
import { reactRouter } from "@react-router/dev/vite";
import { defineConfig } from "vite";

const styledSystemPath = fileURLToPath(
  new URL("./styled-system", import.meta.url),
);

export default defineConfig({
  resolve: {
    alias: {
      "styled-system": styledSystemPath,
    },
  },
  plugins: [
    cloudflare({ viteEnvironment: { name: "ssr" } }),
    reactRouter(),
  ],
});
