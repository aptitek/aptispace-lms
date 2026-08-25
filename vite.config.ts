import { cloudflare } from "@cloudflare/vite-plugin";
import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [
    cloudflare({
      viteEnvironment: {
        name: "ssr",
      },
    }),
    tailwindcss(),
    reactRouter(),
  ],
  server: {
    port: 5173,
    host: true,
    hmr: {
      overlay: true,
    },
    watch: {
      usePolling: false,
      ignored: [
        "**/node_modules/**",
        "**/.git/**",
        "**/build/**",
        "**/.wrangler/**",
        "**/drizzle/**",
      ],
    },
  },
  resolve: {
    tsconfigPaths: true,
    alias: {
      "holographic-sticker": "holographic-sticker/dist/index.esm.js",
    },
  },

});

