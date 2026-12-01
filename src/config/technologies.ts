import type { Technology } from "@/types/content";

/**
 * Technológia-regiszter. A projektek és profilok azonosító alapján hivatkoznak
 * ide, így a megjelenített név és a szűrők egységesek maradnak.
 * Új technológiánál elég ide felvenni egy sort.
 */
export const technologies = {
  perl: { label: "Perl", group: "language" },
  typescript: { label: "TypeScript", group: "language" },
  javascript: { label: "JavaScript", group: "language" },
  sql: { label: "SQL", group: "language" },
  mojolicious: { label: "Mojolicious", group: "framework" },
  nextjs: { label: "Next.js", group: "framework" },
  react: { label: "React", group: "framework" },
  tailwind: { label: "Tailwind CSS", group: "framework" },
  dbi: { label: "DBI", group: "framework" },
  postgresql: { label: "PostgreSQL", group: "database" },
  sqlite: { label: "SQLite", group: "database" },
  playwright: { label: "Playwright", group: "testing" },
  test2: { label: "Test2", group: "testing" },
  docker: { label: "Docker", group: "infrastructure" },
  "github-actions": { label: "GitHub Actions", group: "infrastructure" },
  git: { label: "Git", group: "tooling" },
} as const satisfies Record<string, Technology>;

export type TechnologyId = keyof typeof technologies;

export function technologyLabel(id: string): string {
  return (technologies as Record<string, Technology>)[id]?.label ?? id;
}
