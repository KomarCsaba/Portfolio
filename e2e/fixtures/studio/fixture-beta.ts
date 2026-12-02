import type { StudioProject } from "@/types/studio";
import { fixtureImages } from "./_images";

// TESZTFIXTURE – minimális publikált referencia: minden opcionális szakasz hiányzik.
const fixtureBeta: StudioProject = {
  id: "fixture-beta",
  slug: "fixture-beta",
  title: "Fixture Beta",
  shortDescription: { hu: "Minimális tesztreferencia.", en: "Minimal test reference." },
  description: { hu: "Tesztleírás a Beta fixture-höz.", en: "Test description for the Beta fixture." },
  industry: { hu: "Kereskedelem", en: "Retail" },
  websiteType: "webshop",
  projectKind: "own",
  publicationStatus: "published",
  featured: true,
  order: 2,
  services: ["webshops"],
  coverImage: fixtureImages.cover,
  desktopImages: [],
  mobileImages: [],
  gallery: [],
  businessFeatures: [],
  palette: [],
  typography: [],
  technologies: [],
  createdAt: "2026-11-02",
  updatedAt: "2026-11-20",
};

export default fixtureBeta;
