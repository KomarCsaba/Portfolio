import type { StudioImage, StudioProject } from "@/types/studio";

function screenshot(file: string, hu: string, en: string, width = 1440, height = 900): StudioImage {
  const caption = { hu, en };
  return { src: `/studio/projects/apex-combat-club/${file}.webp`, width, height, alt: caption, caption };
}

const apex: StudioProject = {
  id: "apex-combat-club",
  slug: "apex-combat-club",
  title: "APEX Combat Club",
  industry: { hu: "Sport és fitnesz", en: "Sport and fitness" },
  websiteType: "web-app",
  projectKind: "concept",
  publicationStatus: "published",
  featured: true,
  order: 5,
  shortDescription: {
    hu: "Kilenc sportág egy budapesti klub koncepciójában. A látogató órarendet állíthat össze, bérleteket hasonlíthat össze és kipróbálhatja a próbaedzésre jelentkezést.",
    en: "Nine disciplines at a fictional Budapest club. Visitors can plan their training week, compare memberships and try the introductory class booking flow.",
  },
  description: {
    hu: "A kétnyelvű oldal az első edzésükre készülőknek és a több sportágban edző klubtagoknak készült. A sportági adatlapokról elérhetők az edzők és az órák, a kiválasztott alkalomból pedig közvetlenül elindítható a jelentkezési bemutató.",
    en: "This bilingual club concept serves first-time visitors and members who train across disciplines. Each discipline leads to its coaches and classes, and a visitor can start the trial sign-up demo from a specific session.",
  },
  liveUrl: { url: "https://apexcombatclub.vercel.app/", verifiedAt: "2026-12-03" },
  githubUrl: "https://github.com/KomarCsaba/Apex_Combat_Club",
  services: ["business-websites", "web-design", "interactive"],
  coverImage: screenshot("desktop-home", "Az APEX nyitóképe ökölvívóval és a következő edzés időpontjával", "APEX home page with a boxer and the next class time"),
  desktopImages: [
    { ...screenshot("desktop-home-full", "A teljes klubfőoldal", "Full club home page", 1440, 7130), fullPage: true },
    screenshot("weekly-schedule", "Heti órarend párhuzamos edzésekkel", "Weekly timetable with overlapping classes"),
    screenshot("training-planner", "Személyes heti edzésterv", "Personal weekly training plan"),
    screenshot("membership-finder-result", "A bérletválasztó ajánlása", "Membership finder recommendation"),
  ],
  mobileImages: [
    screenshot("mobile-home", "A klub kezdőlapja mobilon", "Club home page on mobile", 390, 844),
    screenshot("mobile-daily-schedule", "Napi edzések mobilnézetben", "Daily classes on mobile", 390, 844),
  ],
  gallery: [
    screenshot("disciplines-catalog", "A kilenc sportág katalógusa", "Catalogue of nine disciplines"),
    screenshot("discipline-detail", "A Muay Thai sportági adatlapja", "Muay Thai discipline page"),
    screenshot("coach-profile", "Egy edző bemutatkozó oldala", "Individual coach profile"),
    screenshot("membership-comparison", "Bérletek összehasonlítása", "Membership comparison"),
    screenshot("trial-booking", "Próbaedzés kiválasztása", "Choosing a trial class"),
    screenshot("facilities-floorplan", "Az edzőterem interaktív alaprajza", "Interactive gym floor plan"),
  ],
  businessFeatures: [
    {
      title: { hu: "Heti és napi órarend", en: "Weekly and daily timetable" },
      description: { hu: "A heti órarend jelzi a helyettesítéseket, az elmaradó és az áthelyezett edzéseket. Telefonon a napi nézetből közvetlenül kiválasztható egy próbaalkalom.", en: "The timetable accounts for substitute coaches, cancellations and rescheduled sessions. On mobile, visitors can choose a trial session directly from the daily view." },
    },
    {
      title: { hu: "Személyes edzéstervező", en: "Personal training planner" },
      description: { hu: "A sportoló összeállíthatja a hetét, láthatja az összes edzésidőt és az ütköző órákat, majd naptárfájlként exportálhatja a tervet.", en: "Members can assemble a week of classes, check total training time, spot overlaps and export their plan as a calendar file." },
    },
    {
      title: { hu: "Bérletválasztó", en: "Membership finder" },
      description: { hu: "A sportágak, a heti edzésszám és a költségkeret alapján a rendszer a legolcsóbb megfelelő bérletet ajánlja. Ha nincs pontos találat, megmutatja a legközelebbi lehetőségeket.", en: "The finder recommends the lowest-priced pass that covers the chosen disciplines, visit frequency and budget. If no pass fits, it shows the closest alternatives." },
    },
    {
      title: { hu: "Próbaedzésre jelentkezés", en: "Trial class sign-up" },
      description: { hu: "Az órarendből indított hatlépéses bemutató átveszi a kiválasztott edzést. Csak jövőbeli, megtartott próbaalkalom választható, és a lezárás törli a megadott elérhetőségeket.", en: "The six-step demo carries the selected class over from the timetable. Only upcoming, eligible sessions are offered, and contact details are cleared at the end." },
    },
  ],
  designDirection: {
    summary: { hu: "A fekete-fehér sportfotók mellett a limezöld gombok emelik ki az órarendet és a próbaedzést. A keskeny, nagybetűs címsorokat jól olvasható órarendi adatok egészítik ki.", en: "Lime buttons beside monochrome sports photography draw attention to the timetable and trial classes. Condensed uppercase headlines are paired with legible schedule details." },
  },
  palette: [
    { name: { hu: "Sötét háttér", en: "Dark background" }, hex: "#0B0D0C" },
    { name: { hu: "Törtfehér", en: "Off-white" }, hex: "#F1F3EE" },
    { name: { hu: "Limezöld", en: "Lime green" }, hex: "#C6F432" },
  ],
  typography: [
    { family: "Barlow Condensed", role: { hu: "Címsorok", en: "Headings" } },
    { family: "Inter", role: { hu: "Törzsszöveg és órarend", en: "Body text and timetable" } },
  ],
  technologies: ["react", "vite", "typescript", "react-router", "tailwind", "motion", "zustand", "react-hook-form", "zod", "date-fns", "react-i18next", "vitest", "playwright", "axe-core", "github-actions", "vercel"],
  createdAt: "2026-12-03",
  updatedAt: "2026-12-03",
};

export default apex;
