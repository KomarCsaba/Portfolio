import { allProjects } from "@/content/projects/index.generated";
import { allDevelopers } from "@/content/developers/index.generated";
import { technologies } from "@/config/technologies";
import type { Developer, DeveloperId, Project } from "@/types/content";

/**
 * Tartalom-hozzáférési réteg. A komponensek csak ezen keresztül olvasnak
 * projekt- és fejlesztőadatot, így a tárolás módja később cserélhető.
 */

function validateContent(projects: Project[], developers: Developer[]): void {
  const errors: string[] = [];
  const developerIds = new Set(developers.map((d) => d.id));
  const slugs = new Set<string>();

  for (const project of projects) {
    if (slugs.has(project.slug)) errors.push(`Duplikált projekt-slug: ${project.slug}`);
    slugs.add(project.slug);

    if (!/^[a-z0-9-]+$/.test(project.slug)) {
      errors.push(`Érvénytelen slug (${project.slug}): csak kisbetű, szám és kötőjel engedélyezett.`);
    }
    for (const c of project.contributors) {
      if (!developerIds.has(c.developerId)) {
        errors.push(`${project.slug}: ismeretlen fejlesztő (${c.developerId}).`);
      }
    }
    for (const tech of project.technologies) {
      if (!(tech in technologies)) {
        errors.push(`${project.slug}: a(z) "${tech}" technológia hiányzik a src/config/technologies.ts fájlból.`);
      }
    }
    const diagram = project.architecture?.diagram;
    if (diagram?.edgeLabels && diagram.edgeLabels.length !== diagram.nodes.length - 1) {
      errors.push(`${project.slug}: az architektúradiagram edgeLabels hossza nodes.length - 1 kell legyen.`);
    }
  }

  for (const developer of developers) {
    for (const tech of [...developer.languages, ...developer.frameworks, ...developer.tools]) {
      if (!(tech in technologies)) {
        errors.push(`${developer.id}: a(z) "${tech}" technológia hiányzik a src/config/technologies.ts fájlból.`);
      }
    }
  }

  if (errors.length > 0) {
    throw new Error(`Hibás tartalom:\n- ${errors.join("\n- ")}`);
  }
}

validateContent(allProjects, allDevelopers);

const projects = [...allProjects].sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));
const developers = [...allDevelopers].sort((a, b) => a.order - b.order);

export function getProjects(): Project[] {
  return projects;
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getProjectsByDeveloper(id: DeveloperId): Project[] {
  return projects.filter((p) => p.contributors.some((c) => c.developerId === id));
}

/** Kapcsolódó projektek: közös kategória vagy technológia alapján rangsorolva. */
export function getRelatedProjects(project: Project, limit = 2): Project[] {
  return projects
    .filter((p) => p.slug !== project.slug)
    .map((p) => ({
      project: p,
      score:
        p.category.filter((c) => project.category.includes(c)).length * 2 +
        p.technologies.filter((t) => project.technologies.includes(t)).length,
    }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || a.project.order - b.project.order)
    .slice(0, limit)
    .map((x) => x.project);
}

export function getDevelopers(): Developer[] {
  return developers;
}

export function getDeveloperBySlug(slug: string): Developer | undefined {
  return developers.find((d) => d.slug === slug);
}

export function getDeveloperById(id: DeveloperId): Developer | undefined {
  return developers.find((d) => d.id === id);
}

/** Egy fejlesztő összes technológiája egy listában, ismétlés nélkül. */
export function developerTechnologies(developer: Developer): string[] {
  return [...new Set([...developer.languages, ...developer.frameworks, ...developer.tools])];
}
