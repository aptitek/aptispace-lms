import { defineConfig, devices } from "@playwright/test";

const isCi = Boolean(process.env["CI"]);
const enableFirefox =
  process.env["PLAYWRIGHT_FIREFOX"] === "1" ||
  (!isCi && process.env["PLAYWRIGHT_FIREFOX"] !== "0");

const firefoxProjects = enableFirefox
  ? [
      {
        name: "firefox",
        use: {
          ...devices["Desktop Firefox"],
          launchOptions: {
            firefoxUserPrefs: {
              "gfx.webrender.all": true,
            },
          },
        },
      },
    ]
  : [];

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  forbidOnly: isCi,
  retries: isCi ? 2 : 0,
  reporter: "list",
  use: {
    baseURL: "http://127.0.0.1:5173",
    trace: "on-first-retry",
  },
  webServer: {
    command: "pnpm exec react-router dev --port 5173 --host 127.0.0.1",
    url: "http://127.0.0.1:5173/login",
    reuseExistingServer: !isCi,
    timeout: 60000,
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
    ...firefoxProjects,
  ],
});
