import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/types/content";
import { getDeveloperById, getProjects } from "@/lib/content";
import { technologyLabel } from "@/config/technologies";
import { buildMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProjectExplorer, type ExplorerProject } from "@/components/projects/project-explorer";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return buildMetadata({
    locale,
    path: "/projects",
    title: t("projectsTitle"),
    description: t("projectsDescription"),
  });
}

export default async function ProjectsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("projectsPage");

  // A kliensoldali szűrő csak a szükséges, már lokalizált mezőket kapja meg.
  const projects: ExplorerProject[] = getProjects().map((p) => ({
    slug: p.slug,
    title: p.title,
    summary: p.shortDescription[locale],
    category: p.category,
    technologies: p.technologies.map((id) => ({ id, label: technologyLabel(id) })),
    status: p.status,
    featured: p.featured,
    developers: p.contributors.flatMap((c) => {
      const d = getDeveloperById(c.developerId);
      return d ? [{ id: d.id, name: d.firstName }] : [];
    }),
    cover: p.coverImage
      ? { src: p.coverImage.src, width: p.coverImage.width, height: p.coverImage.height, alt: p.coverImage.alt[locale] }
      : undefined,
    terminalPreview: p.terminalSample
      ? `$ ${p.terminalSample.command}\n\n${p.terminalSample.output.split("\n").slice(0, 16).join("\n")}`
      : undefined,
  }));

  return (
    <Container className="pt-16 sm:pt-24">
      <SectionHeading as="h1" eyebrow={t("eyebrow")} title={t("title")} lead={t("lead")} />
      <div className="mt-14">
        <ProjectExplorer projects={projects} />
      </div>
    </Container>
  );
}
