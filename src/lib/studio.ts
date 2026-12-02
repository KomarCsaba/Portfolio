import { existsSync } from "node:fs";
import { join } from "node:path";
import { allStudioProjects } from "@/content/studio/projects/index.generated";
import { studioFixtureProjects } from "@/content/studio/fixtures.generated";
import { studioServices } from "@/content/studio/services";
import { technologies } from "@/config/technologies";
import { studioConfig } from "@/config/studio";
import { getProjects } from "@/lib/content";
import { validateStudioProjects } from "@/lib/studio-validation";
import type { Locale } from "@/types/content";
import type { StudioProject, StudioService, StudioServiceId, StudioWebsiteType } from "@/types/studio";

/**
 * Studio-tartalom hozzáférési réteg (csak szerveroldalon használható: fájlrendszert
 * olvas a validációhoz). Kliens komponens ne importálja; az adat propként kerüljön át.
 *
 * Alapszabály: nyilvánosan KIZÁRÓLAG `published` referencia jelenik meg – a főoldalon, a
 * katalógusban, a referenciaoldalakon, a kiemelt és kapcsolódó munkák között és a
 * sitemapben. A vázlat és az archivált rekord közvetlen URL-en sem érhető el.
 */

const records: StudioProject[] = [...allStudioProjects, ...studioFixtureProjects];

const errors = validateStudioProjects(records, {
  engineeringProjectIds: new Set(getProjects().map((p) => p.id)),
  technologyIds: new Set(Object.keys(technologies)),
  imageExists: (src) => existsSync(join(process.cwd(), "public", src)),
});
if (errors.length > 0) {
  throw new Error(`Hibás Studio-tartalom:\n- ${errors.join("\n- ")}`);
}

// Tesztelési buildváltozatok (scripts/build-variant.mjs): a valódi referenciák minden
// buildben validálódnak, de a tesztkatalógus izolált –
//   STUDIO_FIXTURES=1        csak a tesztfixture-ök látszanak,
//   STUDIO_EMPTY_CATALOG=1   üres katalógus (az üres állapotok tesztjéhez).
// A production buildben egyik sincs beállítva: ott a valódi referenciák látszanak.
const visible: StudioProject[] =
  process.env.STUDIO_EMPTY_CATALOG === "1" ? [] : studioFixtureProjects.length > 0 ? studioFixtureProjects : allStudioProjects;

const published = visible
  .filter((p) => p.publicationStatus === "published")
  .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));

/** Látható-e a Studio egyáltalán (a publikálás letiltásakor minden lekérdezés üres). */
export function isStudioEnabled(): boolean {
  return studioConfig.enabled;
}

export function getPublishedStudioProjects(): StudioProject[] {
  return studioConfig.enabled ? published : [];
}

export function getFeaturedStudioProjects(): StudioProject[] {
  return getPublishedStudioProjects().filter((p) => p.featured);
}

/** Csak publikált referencia adható vissza – vázlatnál és archiváltnál `undefined` (→ 404). */
export function getStudioProjectBySlug(slug: string): StudioProject | undefined {
  return getPublishedStudioProjects().find((p) => p.slug === slug);
}

/** Kapcsolódó publikált referenciák: közös szolgáltatás, weboldaltípus vagy iparág alapján. */
export function getRelatedStudioProjects(project: StudioProject, limit = 2): StudioProject[] {
  return getPublishedStudioProjects()
    .filter((p) => p.slug !== project.slug)
    .map((p) => ({
      project: p,
      score:
        p.services.filter((s) => project.services.includes(s)).length * 2 +
        (p.websiteType === project.websiteType ? 2 : 0) +
        (p.industry.en === project.industry.en ? 1 : 0),
    }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || a.project.order - b.project.order)
    .slice(0, limit)
    .map((x) => x.project);
}

export function getStudioServices(): StudioService[] {
  return studioConfig.servicesEnabled ? studioServices : [];
}

export function getStudioProjectsByService(id: StudioServiceId): StudioProject[] {
  return getPublishedStudioProjects().filter((p) => p.services.includes(id));
}

/**
 * Szűrők a katalógushoz. Csak akkor jelennek meg, ha van mit szűrni: legalább négy
 * publikált referencia, és a szempontban legalább két különböző érték.
 */
export function getStudioFilterFacets(locale: Locale): {
  industries: string[];
  websiteTypes: StudioWebsiteType[];
} {
  const projects = getPublishedStudioProjects();
  if (projects.length < 4) return { industries: [], websiteTypes: [] };
  const industries = [...new Set(projects.map((p) => p.industry[locale]))].sort((a, b) => a.localeCompare(b, locale));
  const websiteTypes = [...new Set(projects.map((p) => p.websiteType))];
  return {
    industries: industries.length > 1 ? industries : [],
    websiteTypes: websiteTypes.length > 1 ? websiteTypes : [],
  };
}

/** A kapcsolódó Engineering-esettanulmány slugja, ha létezik. */
export function getEngineeringCaseStudySlug(project: StudioProject): string | undefined {
  if (!project.engineeringProjectId) return undefined;
  return getProjects().find((p) => p.id === project.engineeringProjectId)?.slug;
}
