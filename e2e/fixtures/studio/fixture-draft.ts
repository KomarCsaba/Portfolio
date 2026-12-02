import type { StudioProject } from "@/types/studio";

// TESZTFIXTURE – vázlat: kiemeltnek jelölve és hiányos képpel sem jelenhet meg, és nem töri el a buildet.
const fixtureDraft: StudioProject = {
  id: "fixture-draft",
  slug: "fixture-draft",
  title: "Fixture Draft",
  shortDescription: { hu: "", en: "" },
  description: { hu: "", en: "" },
  industry: { hu: "Építőipar", en: "Construction" },
  websiteType: "corporate",
  projectKind: "concept",
  publicationStatus: "draft",
  featured: true,
  order: 0,
  services: ["business-websites"],
  coverImage: { src: "/studio/__fixtures__/does-not-exist.png", width: 1440, height: 900, alt: { hu: "", en: "" } },
  desktopImages: [],
  mobileImages: [],
  gallery: [],
  businessFeatures: [],
  palette: [],
  typography: [],
  technologies: [],
  createdAt: "2026-11-05",
  updatedAt: "2026-11-05",
};

export default fixtureDraft;
