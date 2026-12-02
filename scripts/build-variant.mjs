// Tesztcélú buildváltozatok (platformfüggetlenül, környezeti változókkal).
//
//   node scripts/build-variant.mjs fixtures   – Studio-tesztfixture-ökkel (.next-fixtures)
//   node scripts/build-variant.mjs disabled   – kikapcsolt Studióval (.next-disabled)
//   node scripts/build-variant.mjs empty      – üres Studio-katalógussal (.next-empty)
//
// A Playwright ezeket külön porton indítja (playwright.config.ts). A production build
// (npm run build) ezektől független, és soha nem tartalmaz tesztfixture-t.
import { spawnSync } from "node:child_process";

export const variants = {
  fixtures: { NEXT_DIST_DIR: ".next-fixtures", STUDIO_FIXTURES: "1", STUDIO_FORM_ENDPOINT: "/api/test-brief" },
  disabled: { NEXT_DIST_DIR: ".next-disabled", STUDIO_ENABLED: "false" },
  empty: { NEXT_DIST_DIR: ".next-empty", STUDIO_EMPTY_CATALOG: "1" },
};

const name = process.argv[2];
const env = variants[name];
if (!env) {
  console.error(`Ismeretlen buildváltozat: ${name}. Lehetséges: ${Object.keys(variants).join(", ")}`);
  process.exit(1);
}

const run = (cmd, args) => {
  const result = spawnSync(cmd, args, { stdio: "inherit", shell: process.platform === "win32", env: { ...process.env, ...env } });
  if (result.status !== 0) process.exit(result.status ?? 1);
};

run("node", ["scripts/generate-content-index.mjs"]);
run("npx", ["next", "build"]);
