import type { Technology } from "@/types/content";

/**
 * Technológia-regiszter. A projektek és profilok azonosító alapján hivatkoznak
 * ide, így a megjelenített név és a szűrők egységesek maradnak.
 * Új technológiánál elég ide felvenni egy sort.
 */
export const technologies = {
  perl: { label: "Perl", group: "language" },
  java: { label: "Java", group: "language" },
  typescript: { label: "TypeScript", group: "language" },
  javascript: { label: "JavaScript", group: "language" },
  sql: { label: "SQL", group: "language" },
  mojolicious: { label: "Mojolicious", group: "framework" },
  "spring-boot": { label: "Spring Boot", group: "framework" },
  "spring-security": { label: "Spring Security", group: "framework" },
  nextjs: { label: "Next.js", group: "framework" },
  astro: { label: "Astro", group: "framework" },
  react: { label: "React", group: "framework" },
  vite: { label: "Vite", group: "tooling" },
  "react-router": { label: "React Router", group: "framework" },
  zustand: { label: "Zustand", group: "framework" },
  "react-i18next": { label: "react-i18next", group: "framework" },
  nuxt: { label: "Nuxt", group: "framework" },
  vue: { label: "Vue", group: "framework" },
  pinia: { label: "Pinia", group: "framework" },
  tailwind: { label: "Tailwind CSS", group: "framework" },
  "next-intl": { label: "next-intl", group: "framework" },
  "nuxt-i18n": { label: "@nuxtjs/i18n", group: "framework" },
  motion: { label: "Motion", group: "framework" },
  gsap: { label: "GSAP", group: "framework" },
  leaflet: { label: "Leaflet", group: "framework" },
  "react-hook-form": { label: "React Hook Form", group: "framework" },
  zod: { label: "Zod", group: "framework" },
  "date-fns": { label: "date-fns", group: "framework" },
  dbi: { label: "DBI", group: "framework" },
  postgresql: { label: "PostgreSQL", group: "database" },
  sqlite: { label: "SQLite", group: "database" },
  flyway: { label: "Flyway", group: "database" },
  playwright: { label: "Playwright", group: "testing" },
  test2: { label: "Test2", group: "testing" },
  junit: { label: "JUnit", group: "testing" },
  vitest: { label: "Vitest", group: "testing" },
  "axe-core": { label: "axe-core", group: "testing" },
  docker: { label: "Docker", group: "infrastructure" },
  "github-actions": { label: "GitHub Actions", group: "infrastructure" },
  vercel: { label: "Vercel", group: "infrastructure" },
  git: { label: "Git", group: "tooling" },
} as const satisfies Record<string, Technology>;

export type TechnologyId = keyof typeof technologies;

export function technologyLabel(id: string): string {
  return (technologies as Record<string, Technology>)[id]?.label ?? id;
}
