import { defineConfig, devices } from "@playwright/test";

// Smoke test of the production build: `npm run build` first, then `npm run test:smoke`.
// Set BASE_URL to test a site that is already running (for example the live Vercel site).
const PORT = 3100;
const baseURL = process.env.BASE_URL ?? `http://127.0.0.1:${PORT}`;

export default defineConfig({
  testDir: "tests/smoke",
  timeout: 60_000,
  // Like the unit tests, failures are retried and every attempt is kept in the report,
  // so a flaky check shows up as "flaky" instead of disappearing.
  retries: process.env.CI ? 2 : 0,
  reporter: [["list"], ["junit", { outputFile: "reports/smoke.xml" }], ["html", { open: "never" }]],
  use: { baseURL, trace: "retain-on-failure" },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1366, height: 900 } } },
    { name: "phone", use: { ...devices["Pixel 7"] } },
  ],
  webServer: process.env.BASE_URL
    ? undefined
    : { command: `npx next start -p ${PORT}`, url: baseURL, reuseExistingServer: false, timeout: 120_000 },
});
