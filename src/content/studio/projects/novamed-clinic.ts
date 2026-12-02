import type { StudioImage, StudioProject } from "@/types/studio";

// NOVAMED Clinic – fiktív magánklinika weboldala (koncepcióprojekt, Csaba saját munkája).
// Forrás: github.com/KomarCsaba/NovamedClinic (README) és az élő oldal.
// Képernyőképek: az élő oldalról készültek 2026-12-02-án (a hero mobiljavítása után) (desktop 1440×900, mobil 390×844 @2x).

const dir = "/studio/projects/novamed-clinic";
const image = (name: string, width: number, height: number, alt: StudioImage["alt"], extra: Partial<StudioImage> = {}): StudioImage => ({
  src: `${dir}/${name}.jpg`,
  width,
  height,
  alt,
  ...extra,
});

const novamedClinic: StudioProject = {
  id: "novamed-clinic",
  slug: "novamed-clinic",
  title: "NOVAMED Clinic",
  shortDescription: {
    hu: "Kétnyelvű weboldal egy fiktív budapesti magánklinikának, hétlépéses interaktív időpontfoglalással.",
    en: "A bilingual website for a fictional Budapest private clinic, with a seven-step interactive booking flow.",
  },
  description: {
    hu: "A NOVAMED Clinic egy kitalált, modern magánklinika bemutató oldala, amely azt mutatja meg, hogyan nézhet ki egy egészségügyi szolgáltató teljes, kétnyelvű weboldala. A szakterületek, orvosok, vizsgálatok és árak katalógusa mellett végigvezetett időpontfoglalási folyamatot, tudástárat, GYIK-ot és páciensinformációkat tartalmaz. A klinika, az orvosok és minden adat fiktív; az oldal szándékosan nem indexelhető.",
    en: "NOVAMED Clinic is the website of an invented, modern private clinic, showing what a complete bilingual site for a healthcare provider can look like. Alongside catalogues of specialties, doctors, examinations and prices, it offers a guided appointment booking flow, a knowledge base, an FAQ and patient information. The clinic, the doctors and all data are fictional, and the site is intentionally set to noindex.",
  },
  industry: { hu: "Egészségügy", en: "Healthcare" },
  websiteType: "corporate",
  projectKind: "concept",
  publicationStatus: "published",
  featured: true,
  order: 1,
  liveUrl: { url: "https://novamed-clinic-xi.vercel.app/hu", verifiedAt: "2026-12-02" },
  githubUrl: "https://github.com/KomarCsaba/NovamedClinic",
  services: ["business-websites", "web-design", "interactive"],
  coverImage: image("cover", 1440, 900, {
    hu: "A NOVAMED Clinic kezdőlapja: „Az Ön egészsége. A mi elkötelezettségünk.” címsor, időpontfoglalás gomb és a rendelő fotója",
    en: "NOVAMED Clinic home page: the headline “Your health. Our commitment.”, a booking button and a photo of the clinic",
  }),
  desktopImages: [
    image(
      "home-full",
      1440,
      8663,
      { hu: "A kezdőlap teljes hosszában, asztali nézetben", en: "The full-length home page on desktop" },
      { caption: { hu: "Kezdőlap – teljes oldal", en: "Home page – full length" }, fullPage: true },
    ),
    image(
      "appointments",
      1440,
      900,
      { hu: "Az időpontfoglalás első lépése: szakterület kiválasztása, oldalt a hét lépés listájával", en: "First step of the booking flow: choosing a specialty, with the seven steps listed on the side" },
      { caption: { hu: "Hétlépéses időpontfoglalás", en: "Seven-step appointment booking" } },
    ),
    image(
      "doctors",
      1440,
      900,
      { hu: "Az orvosok katalógusa kereséssel és szűrőkkel", en: "The doctor catalogue with search and filters" },
      { caption: { hu: "Orvosaink – keresés és szűrés", en: "Our doctors – search and filters" } },
    ),
    image(
      "services",
      1440,
      900,
      { hu: "A vizsgálatok és szolgáltatások oldala", en: "The examinations and services page" },
      { caption: { hu: "Vizsgálatok", en: "Examinations" } },
    ),
  ],
  mobileImages: [
    image(
      "mobile-home",
      780,
      1688,
      { hu: "A kezdőlap mobilon: címsor, bevezető és időpontfoglalás gomb", en: "The home page on mobile: headline, introduction and booking button" },
      { caption: { hu: "Kezdőlap mobilon", en: "Home page on mobile" } },
    ),
    image(
      "mobile-appointments",
      780,
      1688,
      { hu: "Az időpontfoglalás mobilon, lépésjelzővel", en: "The booking flow on mobile, with a step indicator" },
      { caption: { hu: "Időpontfoglalás mobilon", en: "Booking on mobile" } },
    ),
    image(
      "mobile-doctors",
      780,
      1688,
      { hu: "Az orvosok oldala mobilon, keresőmezővel", en: "The doctors page on mobile, with a search field" },
      { caption: { hu: "Orvosaink mobilon", en: "Doctors on mobile" } },
    ),
  ],
  gallery: [
    image(
      "prices",
      1440,
      900,
      { hu: "Az árlista oldal", en: "The price list page" },
      { caption: { hu: "Árlista (demonstrációs árak)", en: "Price list (demonstration prices)" } },
    ),
    image(
      "journal",
      1440,
      900,
      { hu: "A Tudástár cikklistája", en: "The knowledge base article list" },
      { caption: { hu: "Tudástár", en: "Knowledge base" } },
    ),
  ],
  businessOverview: {
    audience: {
      hu: "Egy magánklinika páciensei, akik szakorvost, vizsgálatot vagy szabad időpontot keresnek, magyarul vagy angolul.",
      en: "Patients of a private clinic looking for a specialist, an examination or a free slot, in Hungarian or English.",
    },
    goal: {
      hu: "Bemutatni, hogyan vezethet el egy egészségügyi weboldal a tájékozódástól a konkrét időpontig, átlátható és megbízható benyomást keltve.",
      en: "To show how a healthcare website can lead visitors from finding information to a specific appointment, while feeling clear and trustworthy.",
    },
    approach: {
      hu: "Típusos tartalomkatalógus (szakterületek, orvosok, vizsgálatok, cikkek), amelyre minden oldal és a foglalási folyamat épül; a foglalás mélylinkelhető, így a kezdőlap gyorskeresője és az orvosprofilok közvetlenül a megfelelő lépésre visznek.",
      en: "A typed content catalogue (specialties, doctors, examinations, articles) that every page and the booking flow build on. Booking is deep-linkable, so the home page quick search and the doctor profiles lead straight to the right step.",
    },
    needs: {
      hu: [
        "Szakterületek, orvosok és vizsgálatok áttekinthető bemutatása",
        "Online időpontfoglalás valósághű szabad időpontokkal",
        "Kétnyelvű tartalom",
        "Árak, GYIK és páciensinformációk egy helyen",
      ],
      en: [
        "Clear presentation of specialties, doctors and examinations",
        "Online booking with realistic available slots",
        "Bilingual content",
        "Prices, FAQ and patient information in one place",
      ],
    },
  },
  designDirection: {
    summary: {
      hu: "Nyugodt, tiszta egészségügyi arculat: petróleumkék és mélykék alapszínek, sok fehér tér, lekerekített kártyák és gombok, Plus Jakarta Sans címsorok Manrope szövegtörzzsel.",
      en: "A calm, clean healthcare identity: petrol blue and deep navy base colours, generous white space, rounded cards and buttons, Plus Jakarta Sans headings with Manrope body text.",
    },
    imagery: {
      hu: "Világos klinikai környezetet mutató stockfotók és egységes stílusú, generált orvosportrék.",
      en: "Stock photos of bright clinical spaces and generated doctor portraits in a consistent style.",
    },
  },
  businessFeatures: [
    {
      title: { hu: "Hétlépéses időpontfoglalás", en: "Seven-step booking" },
      description: {
        hu: "Szakterület, vizsgálat, orvos, dátum, időpont, adatok és összegzés – végigvezetett folyamatban, űrlapvalidációval. Demonstrációs oldal: adat nem kerül továbbításra.",
        en: "Specialty, examination, doctor, date, time, details and summary in a guided flow with form validation. As a demo site, no data is sent anywhere.",
      },
    },
    {
      title: { hu: "Valósághű szabad időpontok", en: "Realistic available slots" },
      description: {
        hu: "Rendelési időt, vizsgálati időtartamot és foglaltságot figyelembe vevő időpontgenerálás 60 napos foglalási ablakkal, budapesti időzónában.",
        en: "Slot generation that respects opening hours, examination length and existing bookings, within a 60-day window in the Budapest time zone.",
      },
    },
    {
      title: { hu: "Orvos- és szolgáltatáskatalógus", en: "Doctor and service catalogue" },
      description: {
        hu: "12 orvosprofil 8 szakterületen, kereséssel és szűrőkkel (szakterület, beszélt nyelv, elérhetőség), valamint vizsgálatok és árlista.",
        en: "12 doctor profiles across 8 specialties, with search and filters (specialty, spoken language, availability), plus examinations and a price list.",
      },
    },
    {
      title: { hu: "Tudástár és páciensinformációk", en: "Knowledge base and patient information" },
      description: {
        hu: "Cikkek, GYIK, páciensinformációk és kapcsolat oldal, mind magyarul és angolul.",
        en: "Articles, FAQ, patient information and a contact page, all in Hungarian and English.",
      },
    },
  ],
  palette: [
    { name: { hu: "Petróleumkék", en: "Petrol blue" }, hex: "#176B87", usage: { hu: "Elsődleges szín, gombok, kiemelések", en: "Primary colour, buttons, highlights" } },
    { name: { hu: "Mélykék", en: "Deep navy" }, hex: "#123647", usage: { hu: "Felső sáv, erős kiemelések", en: "Top bar, strong accents" } },
    { name: { hu: "Tinta", en: "Ink" }, hex: "#172D38", usage: { hu: "Szöveg és címsorok", en: "Text and headings" } },
    { name: { hu: "Zöld", en: "Green" }, hex: "#28755C", usage: { hu: "Állapotjelzők", en: "Status indicators" } },
    { name: { hu: "Halvány felület", en: "Soft surface" }, hex: "#F3F7FA", usage: { hu: "Szakaszhátterek", en: "Section backgrounds" } },
    { name: { hu: "Homok", en: "Sand" }, hex: "#F6F2EA", usage: { hu: "Meleg kiegészítő háttér", en: "Warm secondary background" } },
  ],
  typography: [
    { family: "Plus Jakarta Sans", role: { hu: "Címsorok", en: "Headings" }, sample: { hu: "Az Ön egészsége.", en: "Your health." }, cssFamily: "'Plus Jakarta Sans', system-ui, sans-serif" },
    { family: "Manrope", role: { hu: "Szövegtörzs és felület", en: "Body text and interface" }, sample: { hu: "Modern egészségügyi ellátás", en: "Modern healthcare" }, cssFamily: "Manrope, system-ui, sans-serif" },
  ],
  technologies: ["nextjs", "react", "typescript", "next-intl", "tailwind", "react-hook-form", "zod", "date-fns", "vitest", "playwright", "axe-core", "github-actions", "vercel"],
  createdAt: "2026-12-02",
  updatedAt: "2026-12-02",
};

export default novamedClinic;
