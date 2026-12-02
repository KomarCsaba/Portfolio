import { locales } from "@/types/content";
import type { Localized } from "@/types/content";
import {
  studioProjectKinds,
  studioPublicationStatuses,
  studioServiceIds,
  studioWebsiteTypes,
  type StudioImage,
  type StudioProject,
} from "@/types/studio";

/**
 * A Studio-referenciák validációja (tiszta függvény, a fájlrendszert a hívó adja át).
 *
 * Szabályok:
 * - Minden rekordnál: egyedi és formailag helyes azonosító/slug, ismert állapot, típus és
 *   szolgáltatás. Ügyfélprojekt (`client`) csak megerősítéssel (`clientVerified: true`).
 * - Csak `published` rekordnál kötelező a teljes tartalom: kétnyelvű szövegek, létező
 *   képfájlok, HTTPS-es és ellenőrzési dátummal ellátott élő link, létező hivatkozások.
 *   A vázlatok (`draft`) hiányos adatai így nem törik el a buildet.
 */
export interface StudioValidationContext {
  engineeringProjectIds: Set<string>;
  technologyIds: Set<string>;
  /** Létezik-e a fájl a `public` mappában (pl. `/studio/projects/x/cover.webp`). */
  imageExists: (src: string) => boolean;
}

const isFilled = (value: Localized | undefined): boolean =>
  Boolean(value && locales.every((l) => typeof value[l] === "string" && value[l].trim().length > 0));

const isDate = (value: string): boolean => /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value));

const isHttps = (value: string): boolean => {
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
};

function checkImage(errors: string[], where: string, image: StudioImage | undefined, ctx: StudioValidationContext) {
  if (!image) {
    errors.push(`${where}: hiányzik a kép.`);
    return;
  }
  if (!image.src.startsWith("/")) errors.push(`${where}: a kép útvonala a public mappához képest, „/”-rel kezdődjön (${image.src}).`);
  else if (!ctx.imageExists(image.src)) errors.push(`${where}: a képfájl nem található: public${image.src}`);
  if (!(image.width > 0 && image.height > 0)) errors.push(`${where}: a kép width és height értéke kötelező (${image.src}).`);
  if (!isFilled(image.alt)) errors.push(`${where}: a kép alternatív szövege (alt) mindkét nyelven kötelező (${image.src}).`);
}

export function validateStudioProjects(projects: StudioProject[], ctx: StudioValidationContext): string[] {
  const errors: string[] = [];
  const slugs = new Set<string>();
  const ids = new Set<string>();

  for (const p of projects) {
    const name = p.slug || p.id || "(névtelen)";
    if (ids.has(p.id)) errors.push(`Duplikált Studio-projektazonosító: ${p.id}`);
    ids.add(p.id);
    if (slugs.has(p.slug)) errors.push(`Duplikált Studio-slug: ${p.slug}`);
    slugs.add(p.slug);
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(p.slug)) errors.push(`${name}: érvénytelen slug – csak kisbetű, szám és kötőjel.`);
    if (!studioPublicationStatuses.includes(p.publicationStatus)) errors.push(`${name}: ismeretlen publicationStatus (${p.publicationStatus}).`);
    if (!studioProjectKinds.includes(p.projectKind)) errors.push(`${name}: ismeretlen projectKind (${p.projectKind}).`);
    if (!studioWebsiteTypes.includes(p.websiteType)) errors.push(`${name}: ismeretlen websiteType (${p.websiteType}).`);
    if (p.projectKind === "client" && p.clientVerified !== true) {
      errors.push(`${name}: ügyfélprojekt (client) csak megerősített ügyfélmunkánál adható meg (clientVerified: true).`);
    }
    for (const service of p.services) {
      if (!studioServiceIds.includes(service)) errors.push(`${name}: ismeretlen szolgáltatás (${service}).`);
    }

    if (p.publicationStatus !== "published") continue;

    // Publikált referencia: a teljes tartalom kötelező.
    if (!p.title?.trim()) errors.push(`${name}: a title kötelező.`);
    if (!isFilled(p.shortDescription)) errors.push(`${name}: a shortDescription mindkét nyelven kötelező.`);
    if (!isFilled(p.description)) errors.push(`${name}: a description mindkét nyelven kötelező.`);
    if (!isFilled(p.industry)) errors.push(`${name}: az industry mindkét nyelven kötelező.`);
    if (!isDate(p.createdAt) || !isDate(p.updatedAt)) errors.push(`${name}: a createdAt/updatedAt ÉÉÉÉ-HH-NN formátumú legyen.`);

    checkImage(errors, `${name} coverImage`, p.coverImage, ctx);
    p.desktopImages.forEach((img, i) => checkImage(errors, `${name} desktopImages[${i}]`, img, ctx));
    p.mobileImages.forEach((img, i) => checkImage(errors, `${name} mobileImages[${i}]`, img, ctx));
    p.gallery.forEach((img, i) => checkImage(errors, `${name} gallery[${i}]`, img, ctx));

    if (p.liveUrl) {
      if (!isHttps(p.liveUrl.url)) errors.push(`${name}: a liveUrl.url HTTPS-es cím legyen.`);
      if (!isDate(p.liveUrl.verifiedAt)) errors.push(`${name}: a liveUrl.verifiedAt (ellenőrzés dátuma) ÉÉÉÉ-HH-NN formátumú legyen.`);
    }
    if (p.githubUrl && !isHttps(p.githubUrl)) errors.push(`${name}: a githubUrl HTTPS-es cím legyen.`);
    if (p.engineeringProjectId && !ctx.engineeringProjectIds.has(p.engineeringProjectId)) {
      errors.push(`${name}: nem létező Engineering-projektre hivatkozik (${p.engineeringProjectId}).`);
    }
    for (const tech of p.technologies) {
      if (!ctx.technologyIds.has(tech)) errors.push(`${name}: a(z) "${tech}" technológia hiányzik a src/config/technologies.ts fájlból.`);
    }
    for (const color of p.palette) {
      if (!/^#[0-9a-fA-F]{6}$/.test(color.hex)) errors.push(`${name}: érvénytelen színkód (${color.hex}) – #RRGGBB formátum kell.`);
      if (!isFilled(color.name)) errors.push(`${name}: a paletta színeinek neve mindkét nyelven kötelező.`);
    }
    for (const face of p.typography) {
      if (!face.family.trim() || !isFilled(face.role)) errors.push(`${name}: a tipográfia elemeinél a family és a role kötelező.`);
    }
    for (const feature of p.businessFeatures) {
      if (!isFilled(feature.title) || !isFilled(feature.description)) errors.push(`${name}: a businessFeatures elemei mindkét nyelven kitöltendők.`);
    }
  }

  return errors;
}
