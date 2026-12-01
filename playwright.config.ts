import { defineConfig, devices } from "@playwright/test";

// End-to-end tesztek a lefordított (production) weboldalon.
//
//   E2E_BASE_URL            a tesztelt oldal címe (alapból http://localhost:3200)
//   E2E_SKIP_SERVER=1       nem indít saját szervert (pl. már futó példány ellen)
//   PW_CHROMIUM_EXECUTABLE  a Playwright saját böngészője helyett egy telepített Chrome
//
// A szerver indítása előtt `npm run build` szükséges (CI-ban külön lépés).
const port = 3200;
const baseURL = process.env.E2E_BASE_URL ?? `http://localhost:${port}`;
const executablePath = process.env.PW_CHROMIUM_EXECUTABLE || undefined;

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: process.env.CI ? [["list"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [
    {
      name: "desktop",
      use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 }, launchOptions: { executablePath } },
      testIgnore: /mobile\.spec\.ts/,
    },
    {
      name: "mobile",
      use: { ...devices["Pixel 7"], launchOptions: { executablePath } },
      testMatch: /mobile\.spec\.ts/,
    },
  ],
  webServer: process.env.E2E_SKIP_SERVER
    ? undefined
    : {
        command: `npm run start -- -p ${port}`,
        url: `${baseURL}/hu`,
        reuseExistingServer: !process.env.CI,
        timeout: 120_000,
      },
});
