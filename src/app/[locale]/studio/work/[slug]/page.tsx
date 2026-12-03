import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getFormatter, getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { technologies } from "@/config/technologies";
import { siteConfig } from "@/config/site";
import { buildStudioMetadata } from "@/lib/studio-seo";
import {
  getEngineeringCaseStudySlug,
  getPublishedStudioProjects,
  getRelatedStudioProjects,
  getStudioProjectBySlug,
} from "@/lib/studio";
import { Reveal } from "@/components/ui/reveal";
import { BrowserFrame } from "@/components/studio/gallery/device-frames";
import { StudioGallery, type StudioGalleryImage } from "@/components/studio/gallery/studio-gallery";
import { PaletteSwatches, TypographySpecimen } from "@/components/studio/projects/identity";
import { StudioProjectCard } from "@/components/studio/projects/studio-project-card";
import { StudioButtonLink, StudioContainer, StudioExternalButton, StudioSectionHeading } from "@/components/studio/ui/primitives";
import type { Locale } from "@/types/content";
import type { StudioImage } from "@/types/studio";

type Props = { params: Promise<{ locale: Locale; slug: string }> };

// Csak a publikált referenciák oldalai jönnek létre; minden más slug (vázlat, archivált,
// nem létező) 404 – közvetlen URL-en sem érhető el.
export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => getPublishedStudioProjects().map((p) => ({ locale, slug: p.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = getStudioProjectBySlug(slug);
  if (!project) return {};
  return buildStudioMetadata({
    locale,
    path: `/studio/work/${project.slug}`,
    title: project.title,
    description: project.shortDescription[locale],
    // Projektalapú megosztási kép: a valódi borítókép.
    images: [
      {
        url: `${siteConfig.url}${project.coverImage.src}`,
        width: project.coverImage.width,
        height: project.coverImage.height,
        alt: project.coverImage.alt[locale],
      },
    ],
  });
}

const toGallery = (images: StudioImage[], locale: Locale): StudioGalleryImage[] =>
  images.map((img) => ({
    src: img.src,
    width: img.width,
    height: img.height,
    alt: img.alt[locale],
    caption: img.caption?.[locale],
    fullPage: img.fullPage,
  }));

/**
 * Egyedi referenciaoldal. Minden opcionális szakasz automatikusan elmarad, ha nincs hozzá
 * adat – nem jelenik meg hiányos címsor, üres képkonténer vagy helykitöltő szöveg.
 */
export default async function StudioProjectPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const project = getStudioProjectBySlug(slug);
  if (!project) notFound();

  const t = await getTranslations("studio");
  const links = await getTranslations("links");
  const format = await getFormatter();
  const caseStudySlug = getEngineeringCaseStudySlug(project);
  const related = getRelatedStudioProjects(project);
  const overview = project.businessOverview;
  const identity = project.designDirection;
  const liveHost = project.liveUrl ? new URL(project.liveUrl.url).host : undefined;

  const hasIdentity = project.palette.length > 0 || project.typography.length > 0 || Boolean(identity?.summary || identity?.imagery);
  const hasViews = project.desktopImages.length > 0 || project.mobileImages.length > 0;
  const hasTechnology = project.technologies.length > 0 || Boolean(caseStudySlug) || Boolean(project.githubUrl);

  let index = 0;
  const next = () => ++index;

  return (
    <article>
      {/* Hero */}
      <StudioContainer className="pt-10 sm:pt-14 lg:pt-20">
        <Link href="/studio/work" className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-fg">
          <ArrowLeft aria-hidden className="size-4 transition-transform group-hover:-translate-x-0.5" />
          {t("project.back")}
        </Link>
        <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-3 border-t border-line pt-5 text-sm">
          {[
            [t("project.industry"), project.industry[locale]],
            [t("project.type"), t(`websiteType.${project.websiteType}`)],
            [t("project.kind"), t(`kind.${project.projectKind}`)],
          ].map(([term, value]) => (
            <div key={term} className="flex gap-2">
              <dt className="text-muted">{term}:</dt>
              <dd className="text-fg">{value}</dd>
            </div>
          ))}
        </dl>
        <h1 className="studio-display mt-10 max-w-[14ch] text-[3.25rem] text-fg sm:text-7xl lg:text-[7rem]">{project.title}</h1>
        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <p className="studio-lead max-w-2xl lg:col-span-7">{project.shortDescription[locale]}</p>
          <div className="flex flex-wrap items-start gap-3 lg:col-span-4 lg:col-start-9 lg:justify-end">
            {project.liveUrl && (
              <div>
                <StudioExternalButton href={project.liveUrl.url} srHint={links("external")}>
                  {t("project.openLive")}
                </StudioExternalButton>
                <p className="mt-2 text-xs text-muted">
                  {t("project.liveVerified", { date: format.dateTime(new Date(project.liveUrl.verifiedAt), { dateStyle: "long" }) })}
                </p>
              </div>
            )}
          </div>
        </div>
      </StudioContainer>

      <StudioContainer className="mt-14 lg:mt-20">
        <Reveal>
          <BrowserFrame label={liveHost}>
            <div className="studio-mask-in">
              <Image
                src={project.coverImage.src}
                width={project.coverImage.width}
                height={project.coverImage.height}
                alt={project.coverImage.alt[locale]}
                sizes="(min-width: 1320px) 1224px, 100vw"
                loading="eager"
                fetchPriority="high"
                className="h-auto w-full"
              />
            </div>
          </BrowserFrame>
        </Reveal>
      </StudioContainer>

      {/* Projektkoncepció */}
      <section aria-labelledby="concept-title" className="py-20 lg:py-32">
        <StudioContainer>
          <StudioSectionHeading id="concept-title" index={next()} eyebrow={t("project.concept.title")} title={project.title} />
          <div className="mt-12 grid gap-12 lg:ml-[25%] lg:grid-cols-2">
            <p className="text-lg leading-relaxed text-fg lg:col-span-2">{project.description[locale]}</p>
            {[
              [t("project.concept.audience"), overview?.audience?.[locale]],
              [t("project.concept.goal"), overview?.goal?.[locale]],
              [t("project.concept.approach"), overview?.approach?.[locale]],
            ]
              .filter((entry): entry is [string, string] => Boolean(entry[1]))
              .map(([label, text]) => (
                <div key={label} className="border-t border-line pt-5">
                  <h3 className="studio-eyebrow">{label}</h3>
                  <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">{text}</p>
                </div>
              ))}
            {overview?.needs && overview.needs[locale].length > 0 && (
              <div className="border-t border-line pt-5">
                <h3 className="studio-eyebrow">{t("project.concept.needs")}</h3>
                <ul className="mt-3 space-y-2 text-[0.9375rem] leading-relaxed text-muted">
                  {overview.needs[locale].map((need) => (
                    <li key={need} className="flex gap-3">
                      <span aria-hidden className="mt-2.5 h-px w-4 shrink-0 bg-accent" />
                      {need}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </StudioContainer>
      </section>

      {/* Vizuális identitás */}
      {hasIdentity && (
        <section aria-labelledby="identity-title" className="bg-surface py-20 lg:py-32">
          <StudioContainer>
            <StudioSectionHeading
              id="identity-title"
              index={next()}
              eyebrow={t("project.identity.title")}
              title={t("project.identity.title")}
              lead={identity?.summary?.[locale]}
            />
            <div className="mt-14 space-y-16 lg:mt-20">
              {project.palette.length > 0 && (
                <section aria-labelledby="palette-title">
                  <h3 id="palette-title" className="studio-eyebrow mb-6">{t("project.identity.palette")}</h3>
                  <PaletteSwatches colors={project.palette} locale={locale} />
                </section>
              )}
              {project.typography.length > 0 && (
                <div>
                  <h3 className="studio-eyebrow mb-6">{t("project.identity.typography")}</h3>
                  <TypographySpecimen faces={project.typography} locale={locale} />
                </div>
              )}
              {identity?.imagery && (
                <div className="grid gap-4 border-t border-line pt-6 lg:grid-cols-12 lg:gap-10">
                  <h3 className="studio-eyebrow lg:col-span-3">{t("project.identity.imagery")}</h3>
                  <p className="text-[0.9375rem] leading-relaxed text-muted lg:col-span-7">{identity.imagery[locale]}</p>
                </div>
              )}
            </div>
          </StudioContainer>
        </section>
      )}

      {/* Asztali és mobilos nézetek */}
      {hasViews && (
        <section aria-labelledby="views-title" className="py-20 lg:py-32">
          <StudioContainer>
            <StudioSectionHeading id="views-title" index={next()} eyebrow={t("project.views.title")} title={t("project.views.title")} />
            <div className="mt-14 space-y-16 lg:mt-20">
              {project.desktopImages.length > 0 && (
                <div>
                  <h3 className="studio-eyebrow mb-6">{t("project.views.desktop")}</h3>
                  <StudioGallery images={toGallery(project.desktopImages, locale)} frame="browser" frameLabel={liveHost} columns={project.desktopImages.length === 1 ? 1 : 2} />
                </div>
              )}
              {project.mobileImages.length > 0 && (
                <div>
                  <h3 className="studio-eyebrow mb-6">{t("project.views.mobile")}</h3>
                  <StudioGallery images={toGallery(project.mobileImages, locale)} frame="phone" />
                </div>
              )}
            </div>
          </StudioContainer>
        </section>
      )}

      {/* Fő funkciók */}
      {project.businessFeatures.length > 0 && (
        <section aria-labelledby="features-title" className="studio-dark py-20 lg:py-32">
          <StudioContainer>
            <StudioSectionHeading id="features-title" index={next()} eyebrow={t("project.features")} title={t("project.features")} />
            <ol className="mt-14 grid gap-px bg-line sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
              {project.businessFeatures.map((feature, i) => (
                <li key={feature.title.en} className="bg-canvas p-6 lg:p-8">
                  <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-6 text-xl font-medium text-fg">{feature.title[locale]}</h3>
                  <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">{feature.description[locale]}</p>
                </li>
              ))}
            </ol>
          </StudioContainer>
        </section>
      )}

      {/* Aloldalak és galéria */}
      {project.gallery.length > 0 && (
        <section aria-labelledby="gallery-title" className="py-20 lg:py-32">
          <StudioContainer>
            <StudioSectionHeading id="gallery-title" index={next()} eyebrow={t("project.gallery")} title={t("project.gallery")} />
            <div className="mt-14 lg:mt-20">
              <StudioGallery images={toGallery(project.gallery, locale)} columns={project.gallery.length >= 3 ? 3 : 2} />
            </div>
          </StudioContainer>
        </section>
      )}

      {/* Technológia – másodlagos szakasz */}
      {hasTechnology && (
        <section aria-labelledby="technology-title" className="pb-20 lg:pb-32">
          <StudioContainer>
            <div className="grid gap-6 border-t border-line pt-6 lg:grid-cols-12 lg:gap-10">
              <h2 id="technology-title" className="studio-eyebrow lg:col-span-3">
                <span className="mr-3 text-fg">{String(next()).padStart(2, "0")}</span>
                {t("project.technology.title")}
              </h2>
              <div className="lg:col-span-9">
                {project.technologies.length > 0 && (
                  <ul className="flex flex-wrap gap-2">
                    {project.technologies.map((id) => (
                      <li key={id} className="border border-line px-3 py-1.5 text-sm text-fg">
                        {technologies[id as keyof typeof technologies]?.label ?? id}
                      </li>
                    ))}
                  </ul>
                )}
                <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-sm">
                  {caseStudySlug && (
                    <Link href={`/projects/${caseStudySlug}`} className="inline-flex items-center gap-1 text-fg">
                      <span className="studio-link">{t("project.technology.caseStudy")}</span>
                      <ArrowUpRight aria-hidden className="size-3.5" />
                    </Link>
                  )}
                  {project.githubUrl && (
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-muted hover:text-fg">
                      <span className="studio-link">{t("project.technology.github")}</span>
                      <span className="sr-only"> {links("external")}</span>
                      <ArrowUpRight aria-hidden className="size-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </StudioContainer>
        </section>
      )}

      {/* Iparágspecifikus kapcsolatfelvétel */}
      <section aria-labelledby="project-contact-title" className="studio-dark">
        <StudioContainer className="py-20 lg:py-32">
          <h2 id="project-contact-title" className="studio-display max-w-[18ch] text-5xl text-fg sm:text-6xl lg:text-7xl">
            {t("project.contact.titleIndustry", { industry: project.industry[locale].toLocaleLowerCase(locale) })}
          </h2>
          <div className="mt-10 grid gap-10 lg:grid-cols-12">
            <p className="studio-lead max-w-lg lg:col-span-6">{t("project.contact.body")}</p>
            <div className="lg:col-span-4 lg:col-start-9 lg:self-end">
              <StudioButtonLink href={{ pathname: "/studio/contact", query: { project: project.slug } }}>{t("project.contact.cta")}</StudioButtonLink>
            </div>
          </div>
        </StudioContainer>
      </section>

      {/* Kapcsolódó munkák */}
      {related.length > 0 && (
        <section aria-labelledby="related-title" className="py-20 lg:py-32">
          <StudioContainer>
            <StudioSectionHeading id="related-title" eyebrow={t("project.related")} title={t("project.related")} />
            <ul className="mt-14 grid gap-x-10 gap-y-20 md:grid-cols-2 lg:mt-20">
              {related.map((p) => (
                <li key={p.slug}>
                  <StudioProjectCard project={p} />
                </li>
              ))}
            </ul>
          </StudioContainer>
        </section>
      )}
    </article>
  );
}
