import type { StudioProject } from "@/types/studio";
import { fixtureImages } from "./_images";

// TESZTFIXTURE – megerősített ügyfélprojekt (clientVerified), ugyanabban az iparágban, mint az Alpha.
const fixtureDelta: StudioProject = {
  id: "fixture-delta",
  slug: "fixture-delta",
  title: "Fixture Delta",
  shortDescription: { hu: "Ügyfélprojekt típusú tesztreferencia.", en: "Client-project test reference." },
  description: { hu: "Tesztleírás a Delta fixture-höz.", en: "Test description for the Delta fixture." },
  industry: { hu: "Építőipar", en: "Construction" },
  websiteType: "redesign",
  projectKind: "client",
  clientVerified: true,
  publicationStatus: "published",
  featured: true,
  order: 4,
  services: ["redesign", "business-websites"],
  coverImage: fixtureImages.cover,
  desktopImages: [],
  mobileImages: [],
  gallery: [],
  businessFeatures: [],
  palette: [],
  typography: [],
  technologies: [],
  createdAt: "2026-11-04",
  updatedAt: "2026-11-22",
};

export default fixtureDelta;
