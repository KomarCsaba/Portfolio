import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { buildStudioMetadata } from "@/lib/studio-seo";
import { getPublishedStudioProjects, getStudioFilterFacets } from "@/lib/studio";
import { StudioProjectCard } from "@/components/studio/projects/studio-project-card";
import { StudioWorkFilters } from "@/components/studio/projects/studio-work-filters";
import { StudioButtonLink, StudioContainer, StudioSectionHeading } from "@/components/studio/ui/primitives";
import { studioWebsiteTypes } from "@/types/studio";
import type { Locale } from "@/types/content";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "studio.meta" });
  return buildStudioMetadata({ locale, path: "/studio/work", title: t("workTitle"), description: t("workDescription") });
}

/**
 * Referenciakatalógus. Amíg nincs publikált referencia, szándékosan kialakított üres
 * állapotot mutat (nem skeletont és nem kitalált kártyákat).
 */
export default async function StudioWorkPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("studio.work");
  const tType = await getTranslations("studio.websiteType");
  const projects = getPublishedStudioProjects();
  const facets = getStudioFilterFacets(locale);

  return (
    <StudioContainer className="pt-14 pb-24 sm:pt-20 lg:pt-28 lg:pb-32">
      <StudioSectionHeading level={1} eyebrow={t("eyebrow")} title={t("title")} lead={projects.length > 0 ? t("lead") : undefined} />

      {projects.length === 0 ? (
        <section aria-labelledby="work-empty-title" className="mt-16 grid gap-10 border-t border-line pt-14 lg:mt-24 lg:grid-cols-12">
          <div aria-hidden className="hidden lg:col-span-3 lg:block">
            <svg viewBox="0 0 120 120" className="w-28" fill="none">
              <rect x="0.5" y="0.5" width="119" height="119" className="studio-geometry-line" />
              <path d="M0 120 L120 0" className="studio-geometry-line" />
              <rect x="60" y="60" width="60" height="60" fill="var(--color-studio-accent)" />
            </svg>
          </div>
          <div className="lg:col-span-8">
            <h2 id="work-empty-title" className="studio-display text-4xl text-fg sm:text-5xl lg:text-6xl">
              {t("emptyTitle")}
            </h2>
            <p className="studio-lead mt-6 max-w-xl">{t("emptyBody")}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <StudioButtonLink href="/studio/contact">{t("emptyContact")}</StudioButtonLink>
              <StudioButtonLink href="/studio" variant="outline">
                {t("emptyBack")}
              </StudioButtonLink>
            </div>
          </div>
        </section>
      ) : (
        <div className="mt-16 lg:mt-24">
          <StudioWorkFilters
            items={projects.map((p) => ({ slug: p.slug, industry: p.industry[locale], websiteType: p.websiteType }))}
            industries={facets.industries}
            websiteTypes={facets.websiteTypes}
            websiteTypeLabels={Object.fromEntries(studioWebsiteTypes.map((type) => [type, tType(type)]))}
          >
            {projects.map((project, i) => (
              <StudioProjectCard key={project.slug} project={project} priority={i < 2} headingLevel={2} />
            ))}
          </StudioWorkFilters>
        </div>
      )}
    </StudioContainer>
  );
}
