import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { buildStudioMetadata } from "@/lib/studio-seo";
import { getStudioProjectsByService, getStudioServices } from "@/lib/studio";
import { Reveal } from "@/components/ui/reveal";
import { StudioProjectCard } from "@/components/studio/projects/studio-project-card";
import { StudioButtonLink, StudioContainer, StudioSectionHeading } from "@/components/studio/ui/primitives";
import { ClosingCta } from "@/components/studio/sections/home-sections";
import type { Locale } from "@/types/content";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "studio.meta" });
  return buildStudioMetadata({ locale, path: "/studio/services", title: t("servicesTitle"), description: t("servicesDescription") });
}

/**
 * Szolgáltatások üzleti nyelven. Az árazás szándékosan nem szerepel; a kapcsolódó
 * referenciablokk csak publikált referenciával jelenik meg.
 */
export default async function StudioServicesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const services = getStudioServices();
  if (services.length === 0) notFound();
  const t = await getTranslations("studio.services");

  return (
    <>
      <StudioContainer className="pt-14 pb-10 sm:pt-20 lg:pt-28">
        <StudioSectionHeading level={1} eyebrow={t("eyebrow")} title={t("title")} lead={t("lead")} />
        <nav aria-label={t("title")} className="mt-12 lg:ml-[25%]">
          <ol className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {services.map((service, i) => (
              <li key={service.id}>
                <a href={`#${service.id}`} className="studio-link text-muted hover:text-fg">
                  <span className="mr-2 font-mono text-xs">{String(i + 1).padStart(2, "0")}</span>
                  {service.title[locale]}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </StudioContainer>

      <div className="pb-24 lg:pb-32">
        {services.map((service, i) => {
          const related = getStudioProjectsByService(service.id).slice(0, 2);
          return (
            <section key={service.id} id={service.id} aria-labelledby={`${service.id}-title`} className="scroll-mt-24 pt-16 lg:pt-24">
              <StudioContainer>
                <div className="grid gap-8 border-t border-line pt-8 lg:grid-cols-12 lg:gap-10">
                  <p className="font-mono text-xs text-muted lg:col-span-3">{String(i + 1).padStart(2, "0")}</p>
                  <div className="lg:col-span-9">
                    <Reveal>
                      <h2 id={`${service.id}-title`} className="studio-display text-[2.5rem] text-fg sm:text-6xl">
                        {service.title[locale]}
                      </h2>
                    </Reveal>
                    <p className="studio-lead mt-6 max-w-2xl">{service.summary[locale]}</p>
                    <div className="mt-10 grid gap-10 md:grid-cols-2">
                      <div>
                        <h3 className="studio-eyebrow">{t("needs")}</h3>
                        <ul className="mt-4 space-y-3 text-[0.9375rem] leading-relaxed text-fg">
                          {service.businessNeeds[locale].map((need) => (
                            <li key={need} className="flex gap-3">
                              <span aria-hidden className="mt-2.5 h-px w-4 shrink-0 bg-accent" />
                              {need}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h3 className="studio-eyebrow">{t("capabilities")}</h3>
                        <ul className="mt-4 flex flex-wrap gap-2">
                          {service.capabilities[locale].map((capability) => (
                            <li key={capability} className="border border-line px-3 py-1.5 text-sm text-fg">
                              {capability}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    {related.length > 0 && (
                      <div className="mt-14">
                        <h3 className="studio-eyebrow mb-6">{t("related")}</h3>
                        <ul className="grid gap-10 md:grid-cols-2">
                          {related.map((project) => (
                            <li key={project.slug}>
                              <StudioProjectCard project={project} />
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    <div className="mt-10">
                      <StudioButtonLink href={{ pathname: "/studio/contact", query: { service: service.id } }} variant="outline">
                        {t("cta")}
                      </StudioButtonLink>
                    </div>
                  </div>
                </div>
              </StudioContainer>
            </section>
          );
        })}
      </div>
      <ClosingCta />
    </>
  );
}
