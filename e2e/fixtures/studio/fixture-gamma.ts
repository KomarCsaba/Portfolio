import type { StudioProject } from "@/types/studio";
import { fixtureImages } from "./_images";

// TESZTFIXTURE – publikált, nem kiemelt referencia.
const fixtureGamma: StudioProject = {
  id: "fixture-gamma",
  slug: "fixture-gamma",
  title: "Fixture Gamma",
  shortDescription: { hu: "Nem kiemelt tesztreferencia.", en: "Non-featured test reference." },
  description: { hu: "Tesztleírás a Gamma fixture-höz.", en: "Test description for the Gamma fixture." },
  industry: { hu: "Vendéglátás", en: "Hospitality" },
  websiteType: "landing",
  projectKind: "concept",
  publicationStatus: "published",
  featured: false,
  order: 3,
  services: ["web-design"],
  coverImage: fixtureImages.cover,
  desktopImages: [],
  mobileImages: [],
  gallery: [],
  businessFeatures: [],
  palette: [],
  typography: [],
  technologies: [],
  createdAt: "2026-11-03",
  updatedAt: "2026-11-21",
};

export default fixtureGamma;
