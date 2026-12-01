import { getLocale, getTranslations } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { Locale, Project } from "@/types/content";
import { getFeaturedProjects, getProjects } from "@/lib/content";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { LinkButton } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { TechList } from "@/components/ui/tech-list";
import { ProjectMedia } from "@/components/projects/project-media";
import { ProjectMeta } from "@/components/projects/project-meta";
import { cn } from "@/lib/utils";

/**
 * Kiemelt projektek magazinszerű elrendezésben. Az első projekt teljes
 * szélességet kap, a többi felváltva bal/jobb oldali képpel jelenik meg,
 * így az oldal ritmusa változatos, a designrendszer mégis egységes.
 */
export async function FeaturedProjects() {
  const t = await getTranslations("featured");
  const locale = (await getLocale()) as Locale;
  const featured = getFeaturedProjects();
  const others = getProjects().filter((p) => !p.featured);

  return (
    <section aria-labelledby="featured-title" className="py-24 sm:py-32">
      <Container>
        <SectionHeading
          id="featured-title"
          eyebrow={t("eyebrow")}
          title={t("title")}
          lead={t("lead")}
          aside={
            <LinkButton href="/projects" variant="ghost">
              {t("allProjects")}
              <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
            </LinkButton>
          }
        />

        <div className="mt-16 space-y-24 sm:mt-20 sm:space-y-32">
          {featured.map((project, index) =>
            index === 0 ? (
              <LeadProject key={project.slug} project={project} locale={locale} label={t("viewCase")} />
            ) : (
              <SplitProject
                key={project.slug}
                project={project}
                locale={locale}
                reverse={index % 2 === 0}
                index={index}
                label={t("viewCase")}
              />
            ),
          )}
        </div>

        {others.length > 0 && (
          <Reveal className="mt-24 border-t border-line pt-8 sm:mt-32">
            <ul className="divide-y divide-line">
              {others.map((project) => (
                <li key={project.slug}>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="group grid gap-2 py-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-8"
                  >
                    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                      <span className="text-xl font-medium text-fg">{project.title}</span>
                      <span className="text-sm text-muted">{project.shortDescription[locale]}</span>
                    </div>
                    <span className="flex items-center gap-4">
                      <ProjectMeta project={project} />
                      <ArrowRight
                        aria-hidden
                        className="size-4 text-subtle transition-[color,transform] group-hover:translate-x-0.5 group-hover:text-fg"
                      />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        )}
      </Container>
    </section>
  );
}

function CaseLink({ project, label }: { project: Project; label: string }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="inline-flex items-center gap-2 text-sm font-medium text-fg after:absolute after:inset-0 after:content-['']"
    >
      {label}
      <span className="sr-only">: {project.title}</span>
      <ArrowRight aria-hidden className="size-4 text-accent transition-transform group-hover:translate-x-1" />
    </Link>
  );
}

function LeadProject({ project, locale, label }: { project: Project; locale: Locale; label: string }) {
  return (
    <Reveal>
      <article className="group relative">
        <div className="grid gap-6 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-5">
            <p className="font-mono text-xs text-subtle">01</p>
            <h3 className="mt-3 text-4xl font-semibold sm:text-5xl">{project.title}</h3>
          </div>
          <div className="md:col-span-7 md:pt-7">
            <p className="prose-body">{project.shortDescription[locale]}</p>
            <ProjectMeta project={project} className="mt-6" />
          </div>
        </div>
        <div className="relative mt-10">
          <ProjectMedia project={project} locale={locale} sizes="(min-width: 1200px) 1136px, 100vw" />
        </div>
        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <TechList ids={project.technologies} limit={8} />
          <CaseLink project={project} label={label} />
        </div>
      </article>
    </Reveal>
  );
}

function SplitProject({
  project,
  locale,
  reverse,
  index,
  label,
}: {
  project: Project;
  locale: Locale;
  reverse: boolean;
  index: number;
  label: string;
}) {
  return (
    <Reveal>
      <article className="group relative grid items-center gap-10 md:grid-cols-12">
        <div className={cn("min-w-0 md:col-span-7", reverse && "md:order-2")}>
          <ProjectMedia
            project={project}
            locale={locale}
            sizes="(min-width: 1200px) 660px, (min-width: 768px) 58vw, 100vw"
            terminalLines={18}
          />
        </div>
        <div className={cn("min-w-0 md:col-span-5", reverse ? "md:order-1 md:pr-6" : "md:pl-6")}>
          <p className="font-mono text-xs text-subtle">{String(index + 1).padStart(2, "0")}</p>
          <h3 className="mt-3 text-4xl font-semibold">{project.title}</h3>
          <p className="prose-body mt-5">{project.shortDescription[locale]}</p>
          <ProjectMeta project={project} className="mt-6" />
          <TechList ids={project.technologies} className="mt-6" />
          <div className="mt-8">
            <CaseLink project={project} label={label} />
          </div>
        </div>
      </article>
    </Reveal>
  );
}
