import type { StudioImage, StudioProject } from "@/types/studio";

function screenshot(file: string, hu: string, en: string, width = 1440, height = 900): StudioImage {
  return { src: `/studio/projects/noir/${file}.jpg`, width, height, alt: { hu, en }, caption: { hu, en } };
}

const noir: StudioProject = {
  id: "noir",
  slug: "noir",
  title: "NOIR",
  shortDescription: {
    hu: "Egy budapesti étterem koncepciója téli étlappal, degusztációs menükkel és interaktív asztalfoglalási bemutatóval.",
    en: "A Budapest restaurant concept with a winter menu, tasting menus and an interactive table reservation demo.",
  },
  description: {
    hu: "A NOIR egy fiktív budapesti fine dining étterem magyar és angol nyelvű weboldala. A vendég megnézheti a fogásokat, kiválaszthat egy degusztációs menüt, majd végigjárhatja az asztalfoglalás hét lépését.",
    en: "NOIR is a bilingual website for a fictional fine dining restaurant in Budapest. Guests can explore the dishes, choose a tasting menu and walk through a seven-step reservation demo.",
  },
  industry: { hu: "Vendéglátás", en: "Hospitality" },
  websiteType: "corporate",
  projectKind: "concept",
  publicationStatus: "published",
  featured: true,
  order: 4,
  liveUrl: { url: "https://noir-lyart-seven.vercel.app/hu/", verifiedAt: "2026-12-02" },
  githubUrl: "https://github.com/KomarCsaba/NOIR",
  services: ["business-websites", "web-design", "interactive"],
  coverImage: screenshot("desktop", "Zellerrózsa a NOIR nyitóképén", "Celeriac rose on the NOIR home page"),
  desktopImages: [
    { ...screenshot("home-full", "A teljes magyar főoldal", "The full Hungarian home page", 1440, 5001), fullPage: true },
    screenshot("experience", "Az este állomásai", "Stages of the dining experience"),
    screenshot("menu", "A téli étlap fogásai és szűrői", "Winter dishes and menu filters"),
    screenshot("tasting", "Degusztációs menük", "Tasting menus"),
  ],
  mobileImages: [screenshot("mobile", "A NOIR főoldala telefonon", "The NOIR home page on mobile", 390, 844)],
  gallery: [
    screenshot("calendar", "Dátumválasztás a foglalási naptárban", "Choosing a date in the reservation calendar"),
    screenshot("summary", "A foglalás összesítése", "Reservation summary"),
    screenshot("events", "Privát rendezvények az étteremben", "Private dining and events"),
  ],
  designDirection: {
    summary: { hu: "A meleg fekete háttéren pezsgőszínű kiemelések és törtfehér címsorok kísérik az ételfotókat.", en: "Champagne accents and ivory headings frame the food photography against a warm black background." },
  },
  businessFeatures: [
    {
      title: { hu: "Szűrhető étlap", en: "Filterable menu" },
      description: { hu: "A vendég étrendi preferenciái szerint szűrhet, és fogásonként láthatja az összetevőket és az allergéneket.", en: "Guests can filter by dietary preference and check the ingredients and allergens for each dish." },
    },
    {
      title: { hu: "Asztalfoglalási bemutató", en: "Reservation demo" },
      description: { hu: "A hétlépéses bemutató 1–8 főre kínál időpontokat. A naptár figyelembe veszi az asztalméretet, a nyitvatartást és a választott menü időtartamát.", en: "The seven-step demo offers seatings for parties of one to eight. Availability depends on table size, opening hours and the length of the selected menu." },
    },
    {
      title: { hu: "Degusztációs menük és italpárosítás", en: "Tasting menus and drink pairings" },
      description: {
        hu: "A vendég a degusztációs oldalról a kiválasztott menüvel indíthatja el a foglalási bemutatót. Italpárosítást is választhat, az összesítő pedig a menü, az italok és a létszám alapján számolja ki az árat.",
        en: "Guests can start the reservation demo with their tasting menu already selected, then add a drink pairing. The summary calculates the total from the menu, pairing and party size.",
      },
    },
    {
      title: { hu: "Ajánlatkérés privát rendezvényre", en: "Private event enquiries" },
      description: {
        hu: "A szervező megadhatja a rendezvény dátumát és a fejenkénti keretet. A demóűrlap helyben ellenőrzi a kapcsolattartási adatokat, így a folyamat üzenetküldés nélkül kipróbálható.",
        en: "Organisers can specify the event date and a budget per guest. The demo validates contact details locally so visitors can try the enquiry without sending a message.",
      },
    },
  ],
  palette: [
    { name: { hu: "Meleg fekete", en: "Warm black" }, hex: "#100F0E" },
    { name: { hu: "Pezsgő", en: "Champagne" }, hex: "#D1B785" },
    { name: { hu: "Törtfehér", en: "Ivory" }, hex: "#F1EDE5" },
  ],
  typography: [
    { family: "Cormorant Garamond", role: { hu: "Címsorok", en: "Headings" } },
    { family: "DM Sans", role: { hu: "Kezelőfelület", en: "Interface" } },
  ],
  technologies: ["astro", "react", "typescript", "tailwind", "gsap", "zod", "playwright", "axe-core", "github-actions", "vercel"],
  createdAt: "2026-12-02",
  updatedAt: "2026-12-02",
};

export default noir;
