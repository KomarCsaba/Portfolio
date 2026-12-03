import type { Developer } from "@/types/content";

/**
 * Csaba profilja.
 *
 * A technológiák a publikus repositoryk (StockFlow, LogScope) alapján szerepelnek.
 * TODO: bemutatkozás (bio), érdeklődési területek, tanulmányok, szakmai
 * tapasztalat, LinkedIn, profilkép és önéletrajz kitöltése.
 * Az üres mezők nem jelennek meg a nyilvános oldalon.
 */
const csaba: Developer = {
  id: "csaba",
  slug: "csaba",
  name: { hu: "Komar Csaba", en: "Csaba Komar" },
  firstName: "Csaba",
  headline: { hu: "Szoftverfejlesztő", en: "Software developer" },
  summary: {
    hu: "A StockFlow és a LogScope fejlesztője, a Műszakiworld webáruház frontendjének készítője. Perl backendekkel, PostgreSQL- és SQLite-adatbázisokkal, valamint Next.js-alapú felületekkel dolgozik.",
    en: "Developer of StockFlow and LogScope, and of the Műszakiworld storefront. He works with Perl backends, PostgreSQL and SQLite databases, and Next.js user interfaces.",
  },
  bio: null,
  interests: { hu: [], en: [] },
  languages: ["perl", "typescript", "sql"],
  frameworks: ["mojolicious", "nextjs", "react", "tailwind"],
  tools: ["postgresql", "sqlite", "docker", "playwright", "github-actions"],
  education: [],
  experience: [],
  githubUrl: "https://github.com/KomarCsaba",
  email: "komar.csaba05@gmail.com",
  order: 1,
};

export default csaba;
