import { existsSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "@playwright/test";
import { allStudioProjects } from "@/content/studio/projects/index.generated";
import { technologies } from "@/config/technologies";
import { getProjects } from "@/lib/content";
import { validateStudioProjects, type StudioValidationContext } from "@/lib/studio-validation";
import type { StudioProject } from "@/types/studio";
import fixtureAlpha from "./fixtures/studio/fixture-alpha";
import fixtureBeta from "./fixtures/studio/fixture-beta";
import fixtureDraft from "./fixtures/studio/fixture-draft";

// A Studio-adatvalidáció tiszta függvényként, böngésző nélkül.

const ctx: StudioValidationContext = {
  engineeringProjectIds: new Set(["muszakiworld"]),
  technologyIds: new Set(fixtureAlpha.technologies),
  imageExists: (src) => src.startsWith("/studio/__fixtures__/"),
};

const validate = (...projects: StudioProject[]) => validateStudioProjects(projects, ctx);
const variant = (overrides: Partial<StudioProject>): StudioProject => ({ ...fixtureBeta, id: "v", slug: "v", ...overrides });

test("a hiánytalan tesztadatok érvényesek, a hiányos vázlat nem töri el a buildet", () => {
  expect(validate(fixtureAlpha, fixtureBeta, fixtureDraft)).toEqual([]);
});

test("a nyilvános Studio-referenciák érvényesek és minden képfájl létezik", () => {
  const realErrors = validateStudioProjects(allStudioProjects, {
    engineeringProjectIds: new Set(getProjects().map((p) => p.id)),
    technologyIds: new Set(Object.keys(technologies)),
    imageExists: (src) => existsSync(join(process.cwd(), "public", src)),
  });
  expect(realErrors).toEqual([]);
});

test("üres katalógus érvényes", () => {
  expect(validate()).toEqual([]);
});

test("duplikált azonosító és slug, érvénytelen slug", () => {
  const errors = validate(fixtureBeta, { ...fixtureBeta }, variant({ id: "x", slug: "Rossz Slug" }));
  expect(errors.some((e) => e.includes("Duplikált Studio-projektazonosító"))).toBe(true);
  expect(errors.some((e) => e.includes("Duplikált Studio-slug"))).toBe(true);
  expect(errors.some((e) => e.includes("érvénytelen slug"))).toBe(true);
});

test("ügyfélprojekt csak megerősítéssel – vázlatként sem", () => {
  expect(validate(variant({ projectKind: "client" })).join()).toContain("clientVerified");
  expect(validate(variant({ projectKind: "client", publicationStatus: "draft" })).join()).toContain("clientVerified");
  expect(validate(variant({ projectKind: "client", clientVerified: true }))).toEqual([]);
});

test("publikált referencia: hiányzó fordítás, kép, alt szöveg", () => {
  const errors = validate(
    variant({
      shortDescription: { hu: "Csak magyar", en: "" },
      coverImage: { ...fixtureBeta.coverImage, src: "/studio/projects/v/nincs.webp", alt: { hu: "", en: "" } },
    }),
  );
  expect(errors.some((e) => e.includes("shortDescription"))).toBe(true);
  expect(errors.some((e) => e.includes("nem található"))).toBe(true);
  expect(errors.some((e) => e.includes("alt"))).toBe(true);
});

test("élő link csak HTTPS-sel és ellenőrzési dátummal; nem létező esettanulmány és technológia", () => {
  const errors = validate(
    variant({
      liveUrl: { url: "http://example.com", verifiedAt: "tegnap" },
      githubUrl: "http://github.com/x",
      engineeringProjectId: "nincs-ilyen",
      technologies: ["nincs-ilyen-tech"],
      palette: [{ name: { hu: "Szín", en: "Color" }, hex: "#12345" }],
    }),
  );
  for (const fragment of ["liveUrl.url", "verifiedAt", "githubUrl", "Engineering-projektre", "nincs-ilyen-tech", "#12345"]) {
    expect(errors.some((e) => e.includes(fragment)), fragment).toBe(true);
  }
});

test("ismeretlen állapot, típus és szolgáltatás", () => {
  const errors = validate(
    variant({
      publicationStatus: "live" as StudioProject["publicationStatus"],
      websiteType: "blog" as StudioProject["websiteType"],
      services: ["seo" as StudioProject["services"][number]],
    }),
  );
  expect(errors.some((e) => e.includes("publicationStatus"))).toBe(true);
  expect(errors.some((e) => e.includes("websiteType"))).toBe(true);
  expect(errors.some((e) => e.includes("szolgáltatás"))).toBe(true);
});
