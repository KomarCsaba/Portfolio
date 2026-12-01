import type { Developer } from "@/types/content";

/**
 * Milán profilja.
 *
 * TODO: teljes név, bemutatkozás, technológiák, GitHub, LinkedIn, tanulmányok,
 * szakmai tapasztalat, profilkép és önéletrajz kitöltése.
 * Amíg egy mező üres vagy `null`, a hozzá tartozó szakasz nem jelenik meg.
 */
const milan: Developer = {
  id: "milan",
  slug: "milan",
  name: { hu: "Milán", en: "Milán" },
  firstName: "Milán",
  headline: { hu: "Szoftverfejlesztő", en: "Software developer" },
  summary: null,
  bio: null,
  interests: { hu: [], en: [] },
  languages: [],
  frameworks: [],
  tools: [],
  education: [],
  experience: [],
  order: 2,
};

export default milan;
