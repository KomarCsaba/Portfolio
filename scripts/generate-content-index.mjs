// Tartalomindex-generátor.
//
// Végignézi a tartalommappákat, és létrehozza a hozzájuk tartozó index.generated.ts
// fájlt. Így egy új projekthez (Engineering vagy Studio) elég egy új .ts fájl: a dev,
// build és typecheck parancsok előtt ez a szkript automatikusan lefut.
//
// Studio-tesztfixture-ök: STUDIO_FIXTURES=1 esetén az e2e/fixtures/studio mappa
// referenciái és képei is bekerülnek egy külön, verziókezelésen kívüli indexbe
// (src/content/studio/fixtures.generated.ts, public/studio/__fixtures__). Normál
// buildnél ez az index üres, és a fixture-képek mappája törlődik – így a
// tesztadatok soha nem kerülnek a nyilvános tartalomba.
import { readdirSync, writeFileSync, readFileSync, existsSync, mkdirSync, rmSync, cpSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const collections = [
  { dir: "src/content/projects", type: "Project", typeModule: "@/types/content", exportName: "allProjects" },
  { dir: "src/content/developers", type: "Developer", typeModule: "@/types/content", exportName: "allDevelopers" },
  { dir: "src/content/studio/projects", type: "StudioProject", typeModule: "@/types/studio", exportName: "allStudioProjects" },
];

const ident = (n) => "c_" + n.replace(/[^a-zA-Z0-9]/g, "_");

function writeIfChanged(target, output) {
  if (!existsSync(target) || readFileSync(target, "utf8") !== output) {
    writeFileSync(target, output);
  }
}

function contentFiles(absDir) {
  if (!existsSync(absDir)) mkdirSync(absDir, { recursive: true });
  return readdirSync(absDir)
    .filter((f) => f.endsWith(".ts") && !f.startsWith("index") && !f.startsWith("_") && !f.endsWith(".generated.ts"))
    .sort()
    .map((f) => f.replace(/\.ts$/, ""));
}

for (const { dir, type, typeModule, exportName } of collections) {
  const absDir = join(root, dir);
  const names = contentFiles(absDir);
  const output = [
    "// AUTOMATIKUSAN GENERÁLT FÁJL – ne szerkeszd kézzel.",
    "// Forrás: scripts/generate-content-index.mjs",
    `import type { ${type} } from "${typeModule}";`,
    ...names.map((n) => `import ${ident(n)} from "./${n}";`),
    "",
    `export const ${exportName}: ${type}[] = [${names.map(ident).join(", ")}];`,
    "",
  ].join("\n");
  writeIfChanged(join(absDir, "index.generated.ts"), output);
  console.log(`[content] ${dir}: ${names.length} fájl`);
}

// Studio-tesztfixture-ök (csak STUDIO_FIXTURES=1 esetén).
const fixturesEnabled = process.env.STUDIO_FIXTURES === "1";
const fixtureDir = join(root, "e2e/fixtures/studio");
const fixtureImagesTarget = join(root, "public/studio/__fixtures__");
const fixtureNames = fixturesEnabled ? contentFiles(fixtureDir) : [];
writeIfChanged(
  join(root, "src/content/studio/fixtures.generated.ts"),
  [
    "// AUTOMATIKUSAN GENERÁLT FÁJL – ne szerkeszd kézzel, és ne tedd verziókezelésbe.",
    "// Csak STUDIO_FIXTURES=1 esetén tartalmaz tesztadatot (lásd scripts/generate-content-index.mjs).",
    'import type { StudioProject } from "@/types/studio";',
    ...fixtureNames.map((n) => `import ${ident(n)} from "../../../e2e/fixtures/studio/${n}";`),
    "",
    `export const studioFixtureProjects: StudioProject[] = [${fixtureNames.map(ident).join(", ")}];`,
    "",
  ].join("\n"),
);
rmSync(fixtureImagesTarget, { recursive: true, force: true });
if (fixturesEnabled && existsSync(join(fixtureDir, "images"))) {
  cpSync(join(fixtureDir, "images"), fixtureImagesTarget, { recursive: true });
}
console.log(`[content] studio fixtures: ${fixturesEnabled ? `${fixtureNames.length} fájl (TESZTBUILD)` : "kikapcsolva"}`);
