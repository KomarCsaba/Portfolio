import type { StudioImage, StudioProject } from "@/types/studio";

// FORGE Engineering – fiktív építőipari és mérnöki vállalat weboldala (koncepcióprojekt, Csaba saját munkája).
// Forrás: github.com/KomarCsaba/FORGE_Engineering (README, app/assets/css/main.css, app/content/) és az élő oldal.
// Képernyőképek: az élő oldalról készültek 2026-12-02-án (desktop 1440×900, mobil 390×844 @2x).

const dir = "/studio/projects/forge-engineering";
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

const forgeEngineering: StudioProject = {
  id: "forge-engineering",
  slug: "forge-engineering",
  title: "FORGE Engineering",
  shortDescription: {
    hu: "Kétnyelvű B2B weboldal egy fiktív építőipari és mérnöki vállalatnak, interaktív axonometrikus ábrával, Gantt-idővonallal és nyolclépéses ajánlatkérővel.",
    en: "A bilingual B2B website for a fictional construction and engineering company, with an interactive axonometric diagram, Gantt timeline and eight-step quote wizard.",
  },
  description: {
    hu: "A FORGE Engineering egy kitalált, nagy léptékű ipari, logisztikai és kereskedelmi beruházásokra szakosodott mérnöki és generálkivitelező vállalat bemutató weboldala. A rendszer 12 projektkoncepciót, 8 mérnöki szolgáltatást, 9 műszaki szakterületet és 6 magazincikket fog össze magyarul és angolul. Tartalmaz interaktív hatrétegű axonometrikus SVG épületmodellt, adatvezérelt Gantt-ütemtervet és Pinia- és Zod-alapú nyolclépéses ajánlatkérő rendszert. A vállalat és minden adat fiktív; az oldal alapértelmezésben nem indexelhető.",
    en: "FORGE Engineering is a showcase website for an invented engineering and general contracting company focused on industrial, logistics and commercial developments. It brings together 12 project concepts, 8 engineering services, 9 technical competencies and 6 insights articles in Hungarian and English. Interactive tools include a six-layer axonometric SVG building model, a data-driven Gantt timeline and a Pinia- and Zod-backed eight-step quote workflow. All company data and projects are fictional, and the site is set to noindex by default.",
  },
  industry: { hu: "Építőipar és mérnöki tervezés", en: "Construction and engineering" },
  websiteType: "corporate",
  projectKind: "concept",
  publicationStatus: "published",
  featured: true,
  order: 3,
  liveUrl: { url: "https://forge-engineering-seven.vercel.app/hu", verifiedAt: "2026-12-02" },
  githubUrl: "https://github.com/KomarCsaba/FORGE_Engineering",
  services: ["business-websites", "web-design", "interactive"],
  coverImage: image("cover", 1440, 900, {
    hu: "A FORGE Engineering kezdőlapja: „Mi építjük a következő lépést.” címsor, narancs gombok és acélszerkezetű csarnok fotója",
    en: "FORGE Engineering home page: the headline “We build what comes next.”, orange action buttons and a steel-truss hall photo",
  }),
  desktopImages: [
    image(
      "home-full",
      1440,
      6926,
      { hu: "A kezdőlap teljes hosszában, asztali nézetben", en: "The full-length home page on desktop" },
      { caption: { hu: "Kezdőlap – teljes oldal", en: "Home page – full length" }, fullPage: true },
    ),
    image(
      "projects",
      1440,
      900,
      { hu: "A projektkatalógus keresővel, nyolcszempontos szűrőkkel és rács/jegyzék nézetváltóval", en: "The project catalogue with search, eight filter controls and grid/register view toggle" },
      { caption: { hu: "Mérnöki projektkoncepciók katalógusa", en: "Engineering project concepts catalogue" } },
    ),
    image(
      "project",
      1440,
      900,
      { hu: "A Vector Logistics Hub esettanulmánya műszaki adatlappal és projektbemutatással", en: "The Vector Logistics Hub case study with technical data sheet and overview" },
      { caption: { hu: "Projekt-esettanulmány és műszaki adatlap", en: "Project case study and technical data sheet" } },
    ),
    image(
      "engineering",
      1440,
      900,
      { hu: "Interaktív hatrétegű axonometrikus SVG épületábra a tartószerkezeti réteg kijelölésével", en: "Interactive six-layer axonometric SVG building diagram with the structural layer selected" },
      { caption: { hu: "Axonometrikus épületrendszer-ábra", en: "Axonometric building system diagram" } },
    ),
  ],
  mobileImages: [
    image(
      "mobile-home",
      780,
      1688,
      { hu: "A kezdőlap mobilon: címsor, gombok és a szerkezeti fotó", en: "The home page on mobile: headline, action buttons and structural photo" },
      { caption: { hu: "Kezdőlap mobilon", en: "Home page on mobile" } },
    ),
    image(
      "mobile-projects",
      780,
      1688,
      { hu: "A projektkatalógus mobilon keresővel és lenyitható szűrőkkel", en: "The project catalogue on mobile with search and collapsible filters" },
      { caption: { hu: "Projektek mobilon", en: "Projects on mobile" } },
    ),
    image(
      "mobile-project",
      780,
      1688,
      { hu: "A Vector Logistics Hub esettanulmánya mobilon", en: "The Vector Logistics Hub case study on mobile" },
      { caption: { hu: "Esettanulmány mobilon", en: "Case study on mobile" } },
    ),
  ],
  gallery: [
    image(
      "timeline",
      1440,
      900,
      { hu: "Az esettanulmány interaktív Gantt-ütemterve projektfázisokkal", en: "The case study interactive Gantt schedule showing project phases" },
      { caption: { hu: "Interaktív projektidővonal (Gantt-nézet)", en: "Interactive project timeline (Gantt view)" } },
    ),
    image(
      "quote",
      1440,
      900,
      { hu: "A nyolclépéses B2B ajánlatkérő varázsló a számított előkészítési profillal", en: "The eight-step B2B quote wizard with the live readiness summary panel" },
      { caption: { hu: "Nyolclépéses ajánlatkérő és előkészítési modul", en: "Eight-step quote wizard and readiness panel" } },
    ),
  ],
  businessOverview: {
    audience: {
      hu: "Ipari, logisztikai és kereskedelmi beruházások műszaki döntéshozói és beruházási projektvezetői, magyarul vagy angolul.",
      en: "Technical decision-makers and capital project managers planning industrial, logistics or commercial developments, in Hungarian or English.",
    },
    goal: {
      hu: "Bemutatni, hogyan kommunikálhat egy mérnöki és kivitelező vállalat műszaki fegyelmet, átlátható folyamatokat és interaktív előkészítési eszközöket valótlan referenciák nélkül.",
      en: "To show how an engineering and construction company can communicate technical rigour, transparent workflows and interactive scoping tools without fabricated claims.",
    },
    approach: {
      hu: "Svájci tipográfiai rács, sötét obszidián és világos beton felületek váltakozása jelzőnaranccsal, egyedi SVG mérnöki komponensekkel és típusos tartalommodellel (automatikus konzisztencia-ellenőrzéssel).",
      en: "A Swiss typographic grid alternating dark obsidian and light concrete bands with signal orange accents, custom SVG engineering components and a typed content model with automated consistency checks.",
    },
    needs: {
      hu: [
        "12 projektkoncepció szűrése iparág, típus, szolgáltatás, régió, méret és állapot alapján",
        "Műszaki rétegek (alapozás, szerkezet, homlokzat, tető, gépészet, villamosság) közérthető bemutatása",
        "Ütemterv- és fázisvizualizáció mobilbarát szöveges alternatívával",
        "Strukturált, nyolclépéses B2B projektbejelentő és ajánlatkérő folyamat",
      ],
      en: [
        "Filtering 12 project concepts by industry, type, service, region, scale and status",
        "Clear explanation of building layers (foundation, structure, facade, roof, MEP, electrical)",
        "Schedule and phase visualisation with an accessible mobile text fallback",
        "Structured eight-step B2B project scoping and quote workflow",
      ],
    },
  },
  designDirection: {
    summary: {
      hu: "Ipari brutalizmus és svájci mérnöki dokumentáció: obszidián- és acélszürke sötét sávok, világos betonblokkok, éles sarkok, látható szerkezeti rácsvonalak és #FF641E jelzőnarancs kiemelések.",
      en: "Industrial brutalism meets Swiss technical documentation: obsidian and steel-grey dark bands, light concrete sections, sharp corners, visible structural gridlines and #FF641E signal-orange highlights.",
    },
    imagery: {
      hu: "Helyben tárolt, progresszív JPEG-re optimalizált építészeti és szerkezetépítési fotók, valamint egyedi SVG nézet-, metszet- és csomóponti rajzlemezek.",
      en: "Locally hosted architectural and construction photos optimised as progressive JPEGs, paired with custom SVG elevations, sections and technical connection details.",
    },
  },
  businessFeatures: [
    {
      title: { hu: "Szűrhető projektkatalógus és jegyzék", en: "Filterable catalogue and register" },
      description: {
        hu: "12 projektkoncepció kereséssel, nyolc szűrővel, öt rendezési móddal, rács- és táblázatos mérnöki jegyzéknézettel, az URL-ben megőrzött állapotokkal.",
        en: "12 project concepts with search, eight filters, five sort modes, and both grid and tabular engineering register views persisted in the URL.",
      },
    },
    {
      title: { hu: "Hatrétegű axonometrikus épületábra", en: "Six-layer axonometric diagram" },
      description: {
        hu: "Billentyűzettel és kattintással is bejárható interaktív SVG-modell az alapozástól a tartószerkezeten át az épületgépészetig és villamosságig.",
        en: "An interactive SVG model navigable by click or keyboard, spanning foundations, structure, envelope, roof, MEP and electrical systems.",
      },
    },
    {
      title: { hu: "Adatvezérelt Gantt-idővonal", en: "Data-driven Gantt timeline" },
      description: {
        hu: "Minden projekt esettanulmányán dinamikusan számolt fázissávok és mérföldkövek, mobilon átlátható függőleges nézettel és táblázatos alternatívával.",
        en: "Dynamically positioned project phases and milestones on each case study, with a vertical layout and tabular fallback on smaller screens.",
      },
    },
    {
      title: { hu: "Nyolclépéses B2B ajánlatkérő", en: "Eight-step B2B quote wizard" },
      description: {
        hu: "Pinia-állapotkezeléssel és Zod-validációval épített többlépéses űrlap, valós idejű előkészítési összegzővel és demonstrációs fájlellenőrzéssel.",
        en: "A multi-step form powered by Pinia and Zod validation, complete with a live deterministic readiness summary panel and demo file checks.",
      },
    },
  ],
  palette: [
    { name: { hu: "Obszidián", en: "Obsidian" }, hex: "#17191C", usage: { hu: "Elsődleges sötét háttér", en: "Primary dark background" } },
    { name: { hu: "Acél", en: "Steel" }, hex: "#22252A", usage: { hu: "Kártyák és másodlagos sötét sávok", en: "Cards and secondary dark bands" } },
    { name: { hu: "Világos beton", en: "Light concrete" }, hex: "#F1F1ED", usage: { hu: "Váltakozó világos szekciók", en: "Alternating light sections" } },
    { name: { hu: "Beton", en: "Concrete" }, hex: "#D4D5D0", usage: { hu: "Másodlagos világos felületek", en: "Secondary light surfaces" } },
    { name: { hu: "Jelzőnarancs", en: "Signal orange" }, hex: "#FF641E", usage: { hu: "Fő gombok, aktív rétegek, kiemelések", en: "Primary CTAs, active layers, accents" } },
    { name: { hu: "Rácsvonal", en: "Grid divider" }, hex: "#383D43", usage: { hu: "Szerkezeti rácsok és elválasztók", en: "Structural grids and borders" } },
  ],
  typography: [
    {
      family: "Barlow Condensed",
      role: { hu: "Címsorok és számkódok", en: "Headings and display codes" },
      sample: { hu: "MI ÉPÍTJÜK A KÖVETKEZŐ LÉPÉST.", en: "WE BUILD WHAT COMES NEXT." },
      cssFamily: '"Barlow Condensed", "Arial Narrow", sans-serif',
    },
    {
      family: "IBM Plex Sans",
      role: { hu: "Szövegtörzs és felület", en: "Body text and interface" },
      sample: { hu: "Integrált mérnöki tervezés és kivitelezés", en: "Integrated engineering and construction" },
      cssFamily: '"IBM Plex Sans", system-ui, -apple-system, sans-serif',
    },
    {
      family: "IBM Plex Mono",
      role: { hu: "Műszaki adatok és kódok", en: "Technical data and codes" },
      sample: { hu: "SYS-02 // TARTÓSZERKEZET", en: "SYS-02 // STRUCTURAL FRAME" },
      cssFamily: '"IBM Plex Mono", ui-monospace, SFMono-Regular, monospace',
    },
  ],
  technologies: [
    "nuxt",
    "vue",
    "typescript",
    "pinia",
    "nuxt-i18n",
    "tailwind",
    "gsap",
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

export default forgeEngineering;
