import type { StudioProject } from "@/types/studio";
import { fixtureImages } from "./_images";

// TESZTFIXTURE – archivált referencia: sehol nem jelenhet meg.
const fixtureArchived: StudioProject = {
  id: "fixture-archived",
  slug: "fixture-archived",
  title: "Fixture Archived",
  shortDescription: { hu: "Archivált tesztreferencia.", en: "Archived test reference." },
  description: { hu: "Archivált.", en: "Archived." },
  industry: { hu: "Kereskedelem", en: "Retail" },
  websiteType: "webshop",
  projectKind: "own",
  publicationStatus: "archived",
  featured: true,
  order: 0,
  services: ["webshops"],
  coverImage: fixtureImages.cover,
  desktopImages: [],
  mobileImages: [],
  gallery: [],
  businessFeatures: [],
  palette: [],
  typography: [],
  technologies: [],
  createdAt: "2026-11-06",
  updatedAt: "2026-11-06",
};

export default fixtureArchived;
