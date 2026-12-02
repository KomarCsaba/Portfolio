/**
 * A Web Studio tartalmi típusai.
 *
 * A Studio a meglévő lokalizált típusokat (Localized) használja, de saját
 * referenciamodellt kap: a hangsúly a weboldalképernyőképeken, az iparágon és az
 * üzleti funkciókon van, nem a technikai esettanulmányon. Egy Studio-referencia
 * opcionálisan hivatkozhat egy Engineering-projektre (engineeringProjectId), így
 * a technikai részletek nem duplikálódnak.
 */
import type { Localized } from "@/types/content";

/** Publikálási állapot: kizárólag a `published` referencia jelenik meg bárhol. */
export const studioPublicationStatuses = ["draft", "published", "archived"] as const;
export type StudioPublicationStatus = (typeof studioPublicationStatuses)[number];

/**
 * A munka jellege. `client` csak megerősített ügyfélmunkánál használható
 * (lásd `clientVerified`): a portfólió nem sugallhat valótlan ügyfélkapcsolatot.
 */
export const studioProjectKinds = ["concept", "own", "client"] as const;
export type StudioProjectKind = (typeof studioProjectKinds)[number];

/** Weboldaltípus (szűrés és a szolgáltatásokhoz kapcsolás alapja). */
export const studioWebsiteTypes = [
  "corporate",
  "landing",
  "webshop",
  "portfolio",
  "web-app",
  "redesign",
] as const;
export type StudioWebsiteType = (typeof studioWebsiteTypes)[number];

/** A szolgáltatások azonosítói (src/content/studio/services.ts). */
export const studioServiceIds = [
  "business-websites",
  "web-design",
  "webshops",
  "interactive",
  "redesign",
  "maintenance",
] as const;
export type StudioServiceId = (typeof studioServiceIds)[number];

/** Képernyőkép vagy egyéb referenciakép, a `public` mappához viszonyított útvonallal. */
export interface StudioImage {
  /** Útvonal a `public` mappához képest, pl. `/studio/projects/pelda/desktop-home.webp`. */
  src: string;
  width: number;
  height: number;
  alt: Localized;
  caption?: Localized;
  /** Teljes oldalas képernyőmentés (magas kép): a megjelenítő görgethető keretben mutatja. */
  fullPage?: boolean;
}

export interface StudioPaletteColor {
  name: Localized;
  /** #RRGGBB formátum. */
  hex: string;
  /** Mire használja a weboldal (pl. „Elsődleges akcentus”). */
  usage?: Localized;
}

export interface StudioTypeface {
  family: string;
  /** Szerep a weboldalon (pl. „Címsorok”, „Törzsszöveg”). */
  role: Localized;
  /** Bemutatómondat; hiányában a betűtípus neve jelenik meg. */
  sample?: Localized;
  /**
   * CSS font-family a bemutatóhoz. Csak a weboldal saját betűtípusai betöltése
   * nélkül is elérhető (rendszer- vagy már betöltött) családokat érdemes megadni;
   * hiányában a Studio saját címsorbetűjével jelenik meg a minta.
   */
  cssFamily?: string;
}

export interface StudioBusinessFeature {
  title: Localized;
  description: Localized;
}

/** Ellenőrzött élő weboldallink: csak a dátummal igazolt link jelenik meg. */
export interface StudioLiveUrl {
  url: string;
  /** Az utolsó kézi ellenőrzés dátuma (ÉÉÉÉ-HH-NN). */
  verifiedAt: string;
}

export interface StudioProject {
  id: string;
  slug: string;
  title: string;
  shortDescription: Localized;
  description: Localized;
  industry: Localized;
  websiteType: StudioWebsiteType;
  projectKind: StudioProjectKind;
  /** Kötelező `true` a `client` projekttípushoz: az ügyfélmunka ténye megerősített. */
  clientVerified?: boolean;
  publicationStatus: StudioPublicationStatus;
  featured: boolean;
  /** Kisebb szám előrébb kerül. */
  order: number;
  liveUrl?: StudioLiveUrl;
  githubUrl?: string;
  /** Kapcsolódó Engineering-esettanulmány azonosítója (src/content/projects). */
  engineeringProjectId?: string;
  /** Kapcsolódó szolgáltatások (szolgáltatási oldal referenciablokkjai). */
  services: StudioServiceId[];
  coverImage: StudioImage;
  desktopImages: StudioImage[];
  mobileImages: StudioImage[];
  /** Funkcionális aloldalak és további képek. */
  gallery: StudioImage[];
  /** Megcélzott vállalkozás, a weboldal célja, designmegközelítés, demonstrált üzleti igények. */
  businessOverview?: {
    audience?: Localized;
    goal?: Localized;
    approach?: Localized;
    needs?: Localized<string[]>;
  };
  /** Vizuális identitás: designirány és képi világ. */
  designDirection?: {
    summary?: Localized;
    imagery?: Localized;
  };
  businessFeatures: StudioBusinessFeature[];
  palette: StudioPaletteColor[];
  typography: StudioTypeface[];
  /** Technológiák azonosítói (src/config/technologies.ts) – másodlagos szakasz. */
  technologies: string[];
  createdAt: string;
  updatedAt: string;
}

export interface StudioService {
  id: StudioServiceId;
  title: Localized;
  summary: Localized;
  /** Tipikus üzleti igények, amelyekre a szolgáltatás választ ad. */
  businessNeeds: Localized<string[]>;
  /** Lehetséges funkciók. */
  capabilities: Localized<string[]>;
}
