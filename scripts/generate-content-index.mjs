// Tartalomindex-generátor.
//
// Végignézi a src/content/projects és src/content/developers mappát, és
// létrehozza a hozzájuk tartozó index.generated.ts fájlt. Így egy új
// projekthez elég egy új .ts fájl: a dev, build és typecheck parancsok
// előtt ez a szkript automatikusan lefut.
import { readdirSync, writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const collections = [
  { dir: "src/content/projects", type: "Project", exportName: "allProjects" },
  { dir: "src/content/developers", type: "Developer", exportName: "allDevelopers" },
];

for (const { dir, type, exportName } of collections) {
  const absDir = join(root, dir);
  const files = readdirSync(absDir)
    .filter((f) => f.endsWith(".ts") && !f.startsWith("index") && !f.startsWith("_"))
    .sort();

  const names = files.map((f) => f.replace(/\.ts$/, ""));
  const ident = (n) => "c_" + n.replace(/[^a-zA-Z0-9]/g, "_");

  const output = [
    "// AUTOMATIKUSAN GENERÁLT FÁJL – ne szerkeszd kézzel.",
    "// Forrás: scripts/generate-content-index.mjs",
    `import type { ${type} } from "@/types/content";`,
    ...names.map((n) => `import ${ident(n)} from "./${n}";`),
    "",
    `export const ${exportName}: ${type}[] = [${names.map(ident).join(", ")}];`,
    "",
  ].join("\n");

  const target = join(absDir, "index.generated.ts");
  if (!existsSync(target) || readFileSync(target, "utf8") !== output) {
    writeFileSync(target, output);
  }
  console.log(`[content] ${dir}: ${names.length} fájl`);
}
