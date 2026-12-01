import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import type { Locale, Project, TechnologyGroup } from "@/types/content";
import { technologies } from "@/config/technologies";
import { getDeveloperById, getProjectBySlug, getProjects, getRelatedProjects } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { formatMonthYear } from "@/lib/utils";
import { Container } from "@/components/ui/container";
import { ExternalLink } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/status-badge";
import { TechList } from "@/components/ui/tech-list";
import { Reveal } from "@/components/ui/reveal";
import { CaseSection } from "@/components/projects/case-section";
import { ProjectMedia } from "@/components/projects/project-media";
import { TerminalPanel } from "@/components/projects/terminal-panel";
import { ArchitectureDiagram } from "@/components/projects/architecture-diagram";
import { ScreenshotGallery } from "@/components/projects/screenshot-gallery";
import { ProjectMeta } from "@/components/projects/project-meta";

type Props = { params: Promise<{ locale: Locale; slug: string }> };

// Minden projekt- és nyelvkombináció build időben statikusan generálódik.
export function generateStaticParams() {
  return routing.locales.flatMap((locale) => getProjects().map((p) => ({ locale, slug: p.slug })));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return buildMetadata({
    locale,
    path: `/projects/${slug}`,
    title: project.title,
    description: project.shortDescription[locale],
    images: project.coverImage
      ? [
          {
            url: project.coverImage.src,
            width: project.coverImage.width,
            height: project.coverImage.height,
            alt: project.coverImage.alt[locale],
          },
        ]
      : undefined,
  });
}

const groupOrder: TechnologyGroup[] = ["language", "framework", "database", "testing", "infrastructure", "tooling"];
const groupLabels: Record<TechnologyGroup, Record<Locale, string>> = {
  language: { hu: "Nyelvek", en: "Languages" },
  framework: { hu: "Frameworkök és könyvtárak", en: "Frameworks and libraries" },
  database: { hu: "Adatbázis", en: "Database" },
  testing: { hu: "Tesztelés", en: "Testing" },
  infrastructure: { hu: "Infrastruktúra és CI", en: "Infrastructure and CI" },
  tooling: { hu: "Eszközök", en: "Tooling" },
};

export default async function ProjectPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const t = await getTranslations("caseStudy");
  const tc = await getTranslations("category");
  const tl = await getTranslations("links");
  const tp = await getTranslations("projectsPage");
  const isCli = project.category.includes("cli");
  const related = getRelatedProjects(project);
  const contributors = project.contributors
    .map((c) => ({ ...c, developer: getDeveloperById(c.developerId) }))
    .filter((c) => c.developer);
  const withContributions = contributors.filter((c) => (c.contributions?.[locale].length ?? 0) > 0);

  // A szakaszok csak akkor jelennek meg, ha van tartalmuk; a számozás ehhez igazodik.
  const sections: { id: string; title: string; content: ReactNode; wide?: ReactNode }[] = [];
  const add = (id: string, title: string, content: ReactNode, wide?: ReactNode) =>
    sections.push({ id, title, content, wide });

  if (project.problem || project.solution) {
    add(
      "problem",
      project.solution ? t("problemAndSolution") : t("problem"),
      <div className="grid gap-10">
        {project.problem && (
          <div>
            <p className="eyebrow mb-3">{t("problem")}</p>
            <p className="prose-body">{project.problem[locale]}</p>
          </div>
        )}
        {project.solution && (
          <div>
            <p className="eyebrow mb-3">{t("solution")}</p>
            <p className="text-lg leading-relaxed text-fg">{project.solution[locale]}</p>
          </div>
        )}
      </div>,
    );
  }

  if (project.features.length > 0) {
    add(
      "features",
      t("features"),
      <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
        {project.features.map((f, i) => (
          <li key={i} className="border-t border-line pt-5">
            <h3 className="font-medium text-fg">{f.title[locale]}</h3>
            <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{f.description[locale]}</p>
          </li>
        ))}
      </ul>,
    );
  }

  if (project.technologies.length > 0) {
    const grouped = groupOrder
      .map((g) => ({
        group: g,
        ids: project.technologies.filter((id) => technologies[id as keyof typeof technologies]?.group === g),
      }))
      .filter((g) => g.ids.length > 0);
    add(
      "stack",
      t("stack"),
      <dl className="divide-y divide-line border-y border-line">
        {grouped.map(({ group, ids }) => (
          <div key={group} className="grid gap-2 py-4 sm:grid-cols-[12rem_minmax(0,1fr)]">
            <dt className="eyebrow pt-0.5">{groupLabels[group][locale]}</dt>
            <dd>
              <TechList ids={ids} className="text-[0.875rem] text-fg" />
            </dd>
          </div>
        ))}
      </dl>,
    );
  }

  if (project.architecture) {
    const a = project.architecture;
    add(
      "architecture",
      t("architecture"),
      <div className="space-y-8">
        <p className="prose-body">{a.summary[locale]}</p>
        {a.points && a.points[locale].length > 0 && <BulletList items={a.points[locale]} />}
      </div>,
      a.diagram && (
        <ArchitectureDiagram diagram={a.diagram} locale={locale} title={t("diagramTitle", { project: project.title })} />
      ),
    );
  }

  if (project.database) {
    const d = project.database;
    add(
      "database",
      t("database"),
      <div className="space-y-10">
        <p className="prose-body">{d.summary[locale]}</p>
        {d.tables && d.tables.length > 0 && (
          <div>
            <h3 className="eyebrow mb-4">{t("tables")}</h3>
            <dl className="divide-y divide-line border-y border-line">
              {d.tables.map((table) => (
                <div key={table.name} className="grid gap-1 py-3 sm:grid-cols-[15rem_minmax(0,1fr)] sm:gap-6">
                  <dt className="font-mono text-[0.8125rem] text-fg">{table.name}</dt>
                  <dd className="text-[0.9375rem] text-muted">{table.purpose[locale]}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
        {d.constraints && d.constraints[locale].length > 0 && (
          <div>
            <h3 className="eyebrow mb-4">{t("constraints")}</h3>
            <BulletList items={d.constraints[locale]} />
          </div>
        )}
      </div>,
    );
  }

  if (project.technicalChallenges.length > 0) {
    add(
      "challenges",
      t("challenges"),
      <ol className="space-y-12">
        {project.technicalChallenges.map((c, i) => (
          <li key={i}>
            <h3 className="text-xl font-medium">{c.title[locale]}</h3>
            <div className="mt-4 grid gap-6 sm:grid-cols-2">
              <div>
                <p className="eyebrow mb-2">{t("challengeProblem")}</p>
                <p className="text-[0.9375rem] leading-relaxed text-muted">{c.problem[locale]}</p>
              </div>
              <div className="border-l border-accent/60 pl-5">
                <p className="eyebrow mb-2">{t("challengeSolution")}</p>
                <p className="text-[0.9375rem] leading-relaxed text-fg/90">{c.solution[locale]}</p>
              </div>
            </div>
          </li>
        ))}
      </ol>,
    );
  }

  if (project.testing) {
    add(
      "testing",
      t("testing"),
      <div className="space-y-8">
        <p className="prose-body">{project.testing.summary[locale]}</p>
        <BulletList items={project.testing.items[locale]} />
      </div>,
    );
  }

  if (project.metrics) {
    const mtr = project.metrics;
    add(
      "metrics",
      t("metrics"),
      <div className="space-y-10">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line lg:grid-cols-4">
          {mtr.highlights.map((h) => (
            <div key={h.value} className="flex flex-col-reverse bg-surface p-5">
              <dt className="mt-1 text-sm text-muted">{h.label[locale]}</dt>
              <dd className="font-mono text-2xl text-fg">{h.value}</dd>
            </div>
          ))}
        </dl>
        {mtr.table && (
          <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={t("metrics")}>
            <table className="w-full min-w-[30rem] text-left text-sm">
              <thead>
                <tr className="border-b border-line-strong">
                  {mtr.table.columns[locale].map((col, i) => (
                    <th key={col} scope="col" className={`py-3 font-medium text-muted ${i > 0 ? "text-right" : ""}`}>
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="font-mono text-[0.8125rem]">
                {mtr.table.rows.map((row) => (
                  <tr key={row[0]} className="border-b border-line">
                    {row.map((cell, i) => (
                      <td key={i} className={`py-3 ${i > 0 ? "text-right text-muted" : "text-fg"}`}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <p className="text-sm leading-relaxed text-subtle">
          {mtr.context[locale]}
          {mtr.source && (
            <>
              {" "}
              {t("metricsSource", { source: mtr.source })}
            </>
          )}
        </p>
      </div>,
    );
  }

  if (project.screenshots.length > 0) {
    add(
      "gallery",
      t("gallery"),
      <ScreenshotGallery
        images={project.screenshots.map((s) => ({
          src: s.src,
          width: s.width,
          height: s.height,
          alt: s.alt[locale],
          caption: s.caption?.[locale],
        }))}
      />,
    );
  }

  if (withContributions.length > 0) {
    add(
      "contributions",
      t("contributors"),
      <div className="grid gap-10 sm:grid-cols-2">
        {withContributions.map((c) => (
          <div key={c.developerId}>
            <h3 className="text-lg font-medium">
              <Link href={`/developers/${c.developer!.slug}`} className="link-underline">
                {c.developer!.name[locale]}
              </Link>
            </h3>
            <p className="mt-1 text-sm text-subtle">{c.role[locale]}</p>
            <BulletList items={c.contributions![locale]} className="mt-4" />
          </div>
        ))}
      </div>,
    );
  }

  return (
    <article>
      <Container className="pt-12 sm:pt-16">
        <Link href="/projects" className="group inline-flex items-center gap-2 text-sm text-muted hover:text-fg">
          <ArrowLeft aria-hidden className="size-4 transition-transform group-hover:-translate-x-0.5" />
          {t("back")}
        </Link>

        <header className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="animate-rise lg:col-span-8">
            <p className="eyebrow">{tc(project.category[0])}</p>
            <h1
              className={`mt-5 text-5xl leading-[1.02] font-semibold tracking-[-0.035em] sm:text-7xl ${isCli ? "font-mono tracking-[-0.05em]" : ""}`}
            >
              {project.title}
            </h1>
            <p className="prose-body mt-6 max-w-2xl text-lg">{project.shortDescription[locale]}</p>
          </div>

          <dl className="animate-enter grid grid-cols-2 content-end gap-x-6 gap-y-5 text-sm [animation-delay:120ms] lg:col-span-4 lg:grid-cols-1">
            <MetaItem label={t("category")}>{project.category.map((c) => tc(c)).join(", ")}</MetaItem>
            <MetaItem label={t("status")}>
              <StatusBadge status={project.status} className="text-sm text-fg" />
            </MetaItem>
            {contributors.length > 0 && (
              <MetaItem label={t("developers")}>
                {contributors.map((c, i) => (
                  <span key={c.developerId}>
                    {i > 0 && ", "}
                    <Link href={`/developers/${c.developer!.slug}`} className="link-underline">
                      {c.developer!.name[locale]}
                    </Link>
                  </span>
                ))}
              </MetaItem>
            )}
            <MetaItem label={t("updated")}>{formatMonthYear(project.updatedAt, locale)}</MetaItem>
          </dl>
        </header>

        {(project.githubUrl || project.demoUrl) && (
          <div className="mt-10 flex flex-wrap gap-3">
            {project.githubUrl && (
              <ExternalLink href={project.githubUrl} variant="primary" srHint={tl("external")}>
                {t("viewSource")}
              </ExternalLink>
            )}
            {project.demoUrl && (
              <ExternalLink href={project.demoUrl} variant="secondary" srHint={tl("external")}>
                {t("liveDemo")}
              </ExternalLink>
            )}
          </div>
        )}
      </Container>

      <Container className="mt-14 sm:mt-20">
        <div className="animate-enter [animation-delay:200ms]">
          {project.terminalSample ? (
            <figure>
              <TerminalPanel
                command={project.terminalSample.command}
                output={project.terminalSample.output}
                title={project.slug}
              />
              <figcaption className="mt-4 max-w-3xl text-sm text-subtle">
                {project.terminalSample.caption[locale]}
              </figcaption>
            </figure>
          ) : (
            <ProjectMedia
              project={project}
              locale={locale}
              priority
              sizes="(min-width: 1200px) 1136px, 100vw"
              placeholderLabel={tp("noScreenshot")}
            />
          )}
        </div>
      </Container>

      <Container className="mt-16 sm:mt-24">
        <section aria-labelledby="overview-title" className="grid gap-8 pb-14 md:grid-cols-12 md:gap-10 sm:pb-20">
          <h2 id="overview-title" className="eyebrow md:col-span-4 md:pt-2">
            {t("overview")}
          </h2>
          <div className="md:col-span-8">
            <p className="text-xl leading-relaxed text-fg sm:text-2xl sm:leading-[1.5]">{project.description[locale]}</p>
            {project.status === "in-development" && (
              <p className="mt-8 border-l border-accent/60 pl-4 text-sm text-muted">{t("inDevelopmentNote")}</p>
            )}
          </div>
        </section>

        {sections.map((s, i) => (
          <CaseSection key={s.id} id={s.id} index={i + 1} title={s.title} mono={isCli} wide={s.wide}>
            {s.content}
          </CaseSection>
        ))}

        {project.githubUrl && (
          <Reveal>
            <div className="mt-6 flex flex-col gap-6 rounded-lg border border-line bg-surface p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
              <div>
                <p className="eyebrow">{t("repository")}</p>
                <p className="mt-2 font-mono text-sm break-all text-fg">
                  {project.githubUrl.replace("https://", "")}
                </p>
              </div>
              <ExternalLink href={project.githubUrl} variant="secondary" srHint={tl("external")}>
                {t("viewSource")}
              </ExternalLink>
            </div>
          </Reveal>
        )}

        {related.length > 0 && <RelatedProjects projects={related} locale={locale} title={t("related")} />}
      </Container>
    </article>
  );
}

function MetaItem({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="border-t border-line pt-3">
      <dt className="eyebrow">{label}</dt>
      <dd className="mt-1.5 text-fg">{children}</dd>
    </div>
  );
}

function BulletList({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={`space-y-3 ${className ?? ""}`}>
      {items.map((item, i) => (
        <li key={i} className="flex gap-4 text-[0.9375rem] leading-relaxed text-muted">
          <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-subtle" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function RelatedProjects({ projects, locale, title }: { projects: Project[]; locale: Locale; title: string }) {
  return (
    <section aria-labelledby="related-title" className="mt-24">
      <h2 id="related-title" className="eyebrow mb-6">
        {title}
      </h2>
      <ul className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
        {projects.map((p) => (
          <li key={p.slug} className="bg-canvas">
            <Link href={`/projects/${p.slug}`} className="group flex h-full flex-col p-6 transition-colors hover:bg-surface sm:p-8">
              <span className="flex items-center justify-between">
                <span className="text-2xl font-semibold">{p.title}</span>
                <ArrowRight aria-hidden className="size-4 text-subtle transition-[color,transform] group-hover:translate-x-1 group-hover:text-accent" />
              </span>
              <span className="mt-3 text-sm text-muted">{p.shortDescription[locale]}</span>
              <ProjectMeta project={p} className="mt-6" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
