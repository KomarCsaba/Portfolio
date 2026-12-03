import type { Developer } from "@/types/content";

/**
 * Milán profilja.
 *
 * A technológiák és a bemutatkozás a Műszakiworld webshop backendjére épülnek
 * (https://github.com/Herrmylan/webshop).
 * TODO: részletes bemutatkozás (bio), érdeklődési területek, tanulmányok,
 * szakmai tapasztalat, LinkedIn, profilkép és önéletrajz kitöltése.
 * Az üres mezők nem jelennek meg a nyilvános oldalon.
 */
const milan: Developer = {
  id: "milan",
  slug: "milan",
  name: { hu: "Boldi Milán", en: "Milán Boldi" },
  firstName: "Milán",
  headline: { hu: "Szoftverfejlesztő", en: "Software developer" },
  summary: {
    hu: "A Műszakiworld webáruház backendjének fejlesztője. Java és Spring Boot alapú REST API-kat, PostgreSQL-adatbázisokat és automatizált teszteket készít.",
    en: "Backend developer of the Műszakiworld online store. He builds Java and Spring Boot REST APIs, PostgreSQL databases and automated tests.",
  },
  bio: null,
  interests: { hu: [], en: [] },
  languages: ["java", "sql"],
  frameworks: ["spring-boot", "spring-security"],
  tools: ["postgresql", "flyway", "junit"],
  education: [],
  experience: [],
  githubUrl: "https://github.com/Herrmylan",
  email: "herr.milan.boldi@gmail.com",
  order: 2,
};

export default milan;
