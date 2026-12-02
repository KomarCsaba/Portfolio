import { defineConfig, devices } from "@playwright/test";

// End-to-end tesztek a lefordított (production) weboldalon.
//
//   E2E_BASE_URL            a tesztelt oldal címe (alapból http://localhost:3200)
//   E2E_SKIP_SERVER=1       nem indít saját szervert (pl. már futó példány ellen)
//   PW_CHROMIUM_EXECUTABLE  a Playwright saját böngészője helyett egy telepített Chrome
//
// Négy buildváltozat fut párhuzamosan (előtte: `npm run build:e2e`):
//   3200 – production build (valódi Studio-referenciák, alapértelmezett beállítások)
//   3201 – csak Studio-tesztfixture-ökkel (.next-fixtures, STUDIO_FIXTURES=1)
//   3202 – kikapcsolt Studióval (.next-disabled, STUDIO_ENABLED=false)
//   3203 – üres Studio-katalógussal (.next-empty, STUDIO_EMPTY_CATALOG=1)
// A tesztfixture-ök csak a 3201-es változatban léteznek, a production buildbe nem kerülnek.
const port = 3200;
const fixturesPort = 3201;
const disabledPort = 3202;
const emptyPort = 3203;
const baseURL = process.env.E2E_BASE_URL ?? `http://localhost:${port}`;
const executablePath = process.env.PW_CHROMIUM_EXECUTABLE || undefined;
const desktop = { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 }, launchOptions: { executablePath } };

const server = (p: number, env?: Record<string, string>) => ({
  command: `npm run start -- -p ${p}`,
  url: `http://localhost:${p}/hu`,
  reuseExistingServer: !process.env.CI,
  timeout: 120_000,
  ...(env ? { env } : {}),
});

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
      use: desktop,
      testIgnore: [/mobile\.spec\.ts/, /studio-fixtures\.spec\.ts/, /studio-disabled\.spec\.ts/, /studio-empty\.spec\.ts/],
    },
    {
      name: "mobile",
      use: { ...devices["Pixel 7"], launchOptions: { executablePath } },
      testMatch: /mobile\.spec\.ts/,
    },
    {
      name: "studio-fixtures",
      use: { ...desktop, baseURL: `http://localhost:${fixturesPort}` },
      testMatch: /studio-fixtures\.spec\.ts/,
    },
    {
      name: "studio-disabled",
      use: { ...desktop, baseURL: `http://localhost:${disabledPort}` },
      testMatch: /studio-disabled\.spec\.ts/,
    },
    {
      name: "studio-empty",
      use: { ...desktop, baseURL: `http://localhost:${emptyPort}` },
      testMatch: /studio-empty\.spec\.ts/,
    },
  ],
  webServer: process.env.E2E_SKIP_SERVER
    ? undefined
    : [
        server(port),
        server(fixturesPort, { NEXT_DIST_DIR: ".next-fixtures", STUDIO_FIXTURES: "1", STUDIO_FORM_ENDPOINT: "/api/test-brief" }),
        server(disabledPort, { NEXT_DIST_DIR: ".next-disabled", STUDIO_ENABLED: "false" }),
        server(emptyPort, { NEXT_DIST_DIR: ".next-empty", STUDIO_EMPTY_CATALOG: "1" }),
      ],
});
