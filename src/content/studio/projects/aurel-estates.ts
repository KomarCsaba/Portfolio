import type { StudioImage, StudioProject } from "@/types/studio";

// AUREL Estates – fiktív ingatlaniroda weboldala (koncepcióprojekt, Csaba saját munkája).
// Forrás: github.com/KomarCsaba/AurelEstates (README, src/styles/site.css, src/content/) és az élő oldal.
// Képernyőképek: az élő oldalról készültek 2026-12-02-án (desktop 1440×900, mobil 390×844 @2x).

const dir = "/studio/projects/aurel-estates";
const image = (
  name: string,
  width: number,
  height: number,
  alt: StudioImage["alt"],
  extra: Partial<StudioImage> = {},
): StudioImage => ({
  src: `${dir}/${name}.jpg`,
  width,
  height,
  alt,
  ...extra,
});

const aurelEstates: StudioProject = {
  id: "aurel-estates",
  slug: "aurel-estates",
  title: "AUREL Estates",
  shortDescription: {
    hu: "Kétnyelvű, magazinszerű weboldal egy fiktív budapesti és balatoni ingatlanirodának, térképes keresővel és helyi kedvencekkel.",
    en: "A bilingual, editorial website for a fictional Budapest and Lake Balaton real estate agency, featuring map search and local favourites.",
  },
  description: {
    hu: "Az AUREL Estates egy kitalált prémium ingatlaniroda bemutató weboldala, amely 16 budapesti és balatoni mintaingatlant, 3 közvetítőt, 5 szolgáltatási területet és 6 építészeti magazincikket kapcsol össze magyarul és angolul. A katalógus URL-ben megőrzött többszempontú szűréssel, lista-, rács- és interaktív Leaflet-térképnézettel, valamint fiók nélküli kedvenclistával működik. Az adatok és az illusztrációk fiktívek; a demonstrációs űrlapok kizárólag a böngészőben futnak, az oldal alapértelmezésben nem indexelhető.",
    en: "AUREL Estates is a showcase website for an invented boutique real estate agency, bringing together 16 sample residences across Budapest and Lake Balaton, 3 advisors, 5 service areas and 6 architectural journal stories in Hungarian and English. Its catalogue pairs URL-persisted multi-criteria filtering with grid, list and interactive Leaflet map views plus account-free local favourites. All listings and illustrations are fictional; demo forms run solely in the browser and the site is set to noindex by default.",
  },
  industry: { hu: "Ingatlanközvetítés", en: "Real estate" },
  websiteType: "corporate",
  projectKind: "concept",
  publicationStatus: "published",
  featured: true,
  order: 2,
  liveUrl: { url: "https://aurelestates.vercel.app/hu", verifiedAt: "2026-12-02" },
  githubUrl: "https://github.com/KomarCsaba/AurelEstates",
  services: ["business-websites", "web-design", "interactive"],
  coverImage: image("cover", 1440, 900, {
    hu: "Az AUREL Estates kezdőlapja: „Találjon otthonra a hétköznapokon túl.” címsor, gyorskereső és kortárs villa illusztrációja",
    en: "AUREL Estates home page: the headline “Find a place beyond ordinary.”, quick search bar and a contemporary villa illustration",
  }),
  desktopImages: [
    image(
      "home-full",
      1440,
      5469,
      { hu: "A kezdőlap teljes hosszában, asztali nézetben", en: "The full-length home page on desktop" },
      { caption: { hu: "Kezdőlap – teljes oldal", en: "Home page – full length" }, fullPage: true },
    ),
    image(
      "properties",
      1440,
      900,
      { hu: "Az ingatlankatalógus rácsnézetben szűrőgombbal, rendezéssel és mentés ikonnal", en: "The property catalogue in grid view with filters, sorting and save icons" },
      { caption: { hu: "Ingatlankatalógus – rácsnézet és szűrők", en: "Property catalogue – grid view and filters" } },
    ),
    image(
      "map",
      1440,
      900,
      { hu: "Az ingatlankatalógus interaktív Leaflet-térképnézete árcímkés jelölőkkel", en: "The interactive Leaflet map view of the catalogue with price markers" },
      { caption: { hu: "Térképes kereső (OpenStreetMap + Leaflet)", en: "Interactive map view (OpenStreetMap + Leaflet)" } },
    ),
    image(
      "property",
      1440,
      900,
      { hu: "A Dunai loggia ingatlan adatlapja a galériával és az alapadatokkal", en: "The Loggia on the Danube listing page with gallery and headline figures" },
      { caption: { hu: "Ingatlan adatlapja és galéria", en: "Property detail page and gallery" } },
    ),
  ],
  mobileImages: [
    image(
      "mobile-home",
      780,
      1688,
      { hu: "A kezdőlap mobilon: címsor, gombok és a gyorskereső sáv", en: "The home page on mobile: headline, actions and quick search bar" },
      { caption: { hu: "Kezdőlap mobilon", en: "Home page on mobile" } },
    ),
    image(
      "mobile-properties",
      780,
      1688,
      { hu: "Az ingatlankatalógus mobilon szűrőkkel és kártyanézettel", en: "The property catalogue on mobile with filters and property cards" },
      { caption: { hu: "Ingatlanok mobilon", en: "Properties on mobile" } },
    ),
    image(
      "mobile-property",
      780,
      1688,
      { hu: "Ingatlan adatlapja mobilon galériával és megtekintés-egyeztető gombbal", en: "A property detail page on mobile with gallery and viewing request button" },
      { caption: { hu: "Adatlap mobilon", en: "Listing detail on mobile" } },
    ),
  ],
  gallery: [
    image(
      "journal",
      1440,
      900,
      { hu: "A Magazin oldal hat építészeti és életmódcikk kártyájával", en: "The Journal page displaying six architectural and living stories" },
      { caption: { hu: "Magazin – építészeti cikkek", en: "Journal – architectural stories" } },
    ),
    image(
      "sell",
      1440,
      900,
      { hu: "Az Ingatlan értékesítése oldal háromlépéses demonstrációs konzultációs űrlappal", en: "The Sell your property page with a three-step demonstration consultation form" },
      { caption: { hu: "Tulajdonosi konzultáció (demonstrációs űrlap)", en: "Seller consultation (demonstration form)" } },
    ),
  ],
  businessOverview: {
    audience: {
      hu: "Különleges építészeti karakterű ingatlant kereső vevők és értékesítésben gondolkodó tulajdonosok Budapesten és a Balatonnál, magyarul vagy angolul.",
      en: "Buyers looking for architecturally distinctive residences and homeowners considering a sale in Budapest and at Lake Balaton, in Hungarian or English.",
    },
    goal: {
      hu: "Megmutatni, hogyan egyesíthető egy nyugodt, magazinszerű vizuális világ a gyors többszempontú szűréssel, a térképes felfedezéssel és az akadálymentes űrlapokkal.",
      en: "To demonstrate how a calm, editorial visual aesthetic can work alongside fast multi-criteria filtering, map discovery and accessible enquiry flows.",
    },
    approach: {
      hu: "Típusos magyar–angol ingatlan- és szerkesztőségi katalógus, URL-ben tárolt szűrő- és nézetállapotok (rács, lista, Leaflet-térkép), böngészőben tárolt kedvencek és Zod-validált többlépéses űrlapok külső betűletöltés nélkül.",
      en: "A typed bilingual property and editorial catalogue, URL-synced filters and view modes (grid, list, Leaflet map), browser-local favourites and Zod-validated multi-step forms with zero external font downloads.",
    },
    needs: {
      hu: [
        "Prémium ingatlanok és öt lokáció letisztult, szerkesztőségi bemutatása",
        "Helyszín, típus, ár, alapterület, szobaszám és kényelmi funkciók szerinti kombinált szűrés",
        "Interaktív térképes nézet árcímkékkel és közvetlen adatlap-előnézettel",
        "Regisztráció nélküli kedvencmentés és kétnyelvű ajánlat-/megtekintéskérés",
      ],
      en: [
        "Refined, editorial presentation of residences across five locations",
        "Combined filtering by location, type, price, floor area, rooms and amenities",
        "Interactive map view with price pins and direct listing popups",
        "Account-free saved favourites and bilingual viewing/consultation flows",
      ],
    },
  },
  designDirection: {
    summary: {
      hu: "Törtfehér papír- és homoktónusok mély erdőzöld-fekete és bronz részletekkel, vékony elválasztóvonalakkal és nagy antikva címsorokkal – külső betűtípus-letöltés nélkül, helyi rendszerbetűkkel.",
      en: "Warm off-white paper and sand surfaces paired with deep charcoal-ink, bronze accents, hairline dividers and large serif headings, rendered using local system typefaces with no external font requests.",
    },
    imagery: {
      hu: "Helyben tárolt, az AUREL Estates portfólióprojekthez generált eredeti építészeti és enteriőr-illusztrációk; egyetlen kép sem származik valós hirdetésből.",
      en: "Locally hosted architectural and interior illustrations generated for the AUREL Estates concept project; no images come from real listings or agencies.",
    },
  },
  businessFeatures: [
    {
      title: { hu: "URL-ben tárolt katalógusszűrő", en: "URL-persisted catalogue filters" },
      description: {
        hu: "16 mintaingatlan szűrése lokáció, típus, ár, alapterület, szobaszám, állapot és kényelmi jellemzők szerint; a szűrés, a rendezés és a nézetváltás megosztható URL-ben marad.",
        en: "Filtering across 16 sample listings by location, type, price, floor area, rooms, condition and amenities, with filter, sort and view state preserved in the URL.",
      },
    },
    {
      title: { hu: "Interaktív Leaflet-térkép és kedvencek", en: "Interactive Leaflet map and favourites" },
      description: {
        hu: "Kliensoldalon betöltött OpenStreetMap-térkép az aktuális találatok árcímkéivel, valamint fülek között szinkronizált, helyi kedvencmentés fiók nélkül.",
        en: "A dynamically loaded OpenStreetMap view with price pins for matching listings, paired with cross-tab browser-local favourites requiring no account.",
      },
    },
    {
      title: { hu: "Adatlap, lightbox és űrlapok", en: "Listing pages, lightbox and demo forms" },
      description: {
        hu: "Részletes műszaki adatok, billentyűzettel és érintéssel lapozható képgaléria, valamint Zod-validált háromlépéses megtekintési és értékesítési demonstrációs űrlapok.",
        en: "Detailed property specs, a keyboard- and touch-accessible lightbox gallery, and Zod-validated three-step viewing and seller consultation demo flows.",
      },
    },
    {
      title: { hu: "Magazin, közvetítők és kétnyelvűség", en: "Journal, advisors and bilingual routing" },
      description: {
        hu: "Hat építészeti cikk, három közvetítői profil és öt szolgáltatási terület; a nyelvváltó megőrzi az aktuális útvonalat, szűrőket és horgonyt.",
        en: "Six architectural journal stories, three advisor profiles and five service areas; language switching preserves the current path, query filters and hash.",
      },
    },
  ],
  palette: [
    { name: { hu: "Papír", en: "Paper" }, hex: "#F7F5EF", usage: { hu: "Elsődleges világos háttér", en: "Primary light background" } },
    { name: { hu: "Homok", en: "Sand" }, hex: "#E9E4DA", usage: { hu: "Szolgáltatás- és űrlaphátterek", en: "Service bands and form surfaces" } },
    { name: { hu: "Tinta", en: "Ink" }, hex: "#20231F", usage: { hu: "Elsődleges szöveg és címsorok", en: "Primary text and headings" } },
    { name: { hu: "Bronz", en: "Bronze" }, hex: "#806541", usage: { hu: "Kiemelőfeliratok és finom akcentusok", en: "Eyebrows and subtle accents" } },
    { name: { hu: "Mély sötét", en: "Deep dark" }, hex: "#1D211E", usage: { hu: "Lábléc és sötét gombok", en: "Footer and dark buttons" } },
    { name: { hu: "Vonal", en: "Hairline" }, hex: "#CFCAC0", usage: { hu: "Elválasztók és keretek", en: "Dividers and borders" } },
  ],
  typography: [
    {
      family: "Baskerville / Georgia",
      role: { hu: "Címsorok és kiemelések (rendszerbetű)", en: "Headings and editorial display (system serif)" },
      sample: { hu: "Találjon otthonra a hétköznapokon túl.", en: "Find a place beyond ordinary." },
      cssFamily: '"Baskerville", "Palatino Linotype", "Book Antiqua", Georgia, serif',
    },
    {
      family: "Arial / Helvetica",
      role: { hu: "Szövegtörzs és kezelőfelület (rendszerbetű)", en: "Body text and interface (system sans)" },
      sample: { hu: "Építészeti karakter Budától a Balatonig", en: "Distinctive architecture from Buda to Balaton" },
      cssFamily: "Arial, Helvetica, sans-serif",
    },
  ],
  technologies: [
    "nextjs",
    "react",
    "typescript",
    "next-intl",
    "tailwind",
    "motion",
    "leaflet",
    "zod",
    "vitest",
    "playwright",
    "axe-core",
    "github-actions",
    "vercel",
  ],
  createdAt: "2026-12-02",
  updatedAt: "2026-12-02",
};

export default aurelEstates;
