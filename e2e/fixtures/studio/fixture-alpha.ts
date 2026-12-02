import type { StudioProject } from "@/types/studio";
import { fixtureImages } from "./_images";

// TESZTFIXTURE – csak STUDIO_FIXTURES=1 buildben létezik. Minden opcionális szakasz kitöltve.
const fixtureAlpha: StudioProject = {
  id: "fixture-alpha",
  slug: "fixture-alpha",
  title: "Fixture Alpha",
  shortDescription: { hu: "Teljes adatkészletű tesztreferencia.", en: "Test reference with a complete data set." },
  description: { hu: "Tesztleírás az Alpha fixture-höz.", en: "Test description for the Alpha fixture." },
  industry: { hu: "Építőipar", en: "Construction" },
  websiteType: "corporate",
  projectKind: "concept",
  publicationStatus: "published",
  featured: true,
  order: 1,
  liveUrl: { url: "https://example.com/", verifiedAt: "2026-12-01" },
  githubUrl: "https://github.com/example/fixture-alpha",
  engineeringProjectId: "muszakiworld",
  services: ["business-websites", "web-design"],
  coverImage: fixtureImages.cover,
  desktopImages: [fixtureImages.desktopA, fixtureImages.fullPage],
  mobileImages: [fixtureImages.mobileA, fixtureImages.mobileB],
  gallery: [fixtureImages.detail, fixtureImages.desktopB],
  businessOverview: {
    audience: { hu: "Teszt célközönség.", en: "Test audience." },
    goal: { hu: "Teszt cél.", en: "Test goal." },
    approach: { hu: "Teszt megközelítés.", en: "Test approach." },
    needs: { hu: ["Első teszt igény", "Második teszt igény"], en: ["First test need", "Second test need"] },
  },
  designDirection: {
    summary: { hu: "Teszt designirány.", en: "Test design direction." },
    imagery: { hu: "Teszt képi világ.", en: "Test imagery." },
  },
  businessFeatures: [
    { title: { hu: "Teszt funkció A", en: "Test feature A" }, description: { hu: "Leírás A.", en: "Description A." } },
    { title: { hu: "Teszt funkció B", en: "Test feature B" }, description: { hu: "Leírás B.", en: "Description B." } },
  ],
  palette: [
    { name: { hu: "Tesztfekete", en: "Test black" }, hex: "#171717", usage: { hu: "Szöveg", en: "Text" } },
    { name: { hu: "Tesztbézs", en: "Test beige" }, hex: "#f4f2ed" },
    { name: { hu: "Tesztarany", en: "Test gold" }, hex: "#947445" },
  ],
  typography: [
    { family: "Fixture Serif", role: { hu: "Címsorok", en: "Headings" }, sample: { hu: "Árvíztűrő tükörfúrógép", en: "Sphinx of black quartz" } },
    { family: "Fixture Sans", role: { hu: "Törzsszöveg", en: "Body text" }, cssFamily: "sans-serif" },
  ],
  technologies: ["nextjs", "typescript"],
  createdAt: "2026-11-01",
  updatedAt: "2026-12-01",
};

export default fixtureAlpha;
