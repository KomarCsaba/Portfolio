import type { Project } from "@/types/content";

/**
 * Műszakiworld – ügyfélprojekt, fejlesztés alatt.
 *
 * Kizárólag nyilvánosan megosztható információ szerepelhet itt. Az elkészült
 * funkciókat (pl. termékkatalógus, adminfelület, készletkezelés) csak akkor
 * vedd fel a `features` listába, ha ténylegesen működnek. A technológiákat,
 * a közreműködőket és a képernyőképeket szintén a tényleges állapot szerint
 * kell kitölteni – amíg üresek, a megfelelő szakaszok nem jelennek meg.
 */
const muszakiworld: Project = {
  id: "muszakiworld",
  slug: "muszakiworld",
  title: "Műszakiworld",
  shortDescription: {
    hu: "Egyedi e-commerce platform háztartási gépeket értékesítő vállalkozás számára. Fejlesztés alatt.",
    en: "A custom e-commerce platform for a business selling household appliances. Currently in development.",
  },
  description: {
    hu: "Egyedi webáruház-platform egy háztartási gépeket értékesítő vállalkozás számára, saját architektúrával a kész webshopmotorok helyett. A projekt jelenleg fejlesztés alatt áll; a részletes esettanulmány a nyilvánosan bemutatható eredmények elkészültével bővül.",
    en: "A custom online store platform for a business selling household appliances, built on its own architecture rather than an off-the-shelf shop engine. The project is currently in development; the case study will grow as publicly shareable results are completed.",
  },
  category: ["e-commerce", "full-stack"],
  technologies: [],
  status: "in-development",
  featured: false,
  order: 3,
  contributors: [],
  screenshots: [],
  features: [],
  technicalChallenges: [],
  createdAt: "2026-12-01",
  updatedAt: "2026-12-01",
};

export default muszakiworld;
