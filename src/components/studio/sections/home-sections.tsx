import { getLocale, getTranslations } from "next-intl/server";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/ui/reveal";
import { getDevelopers } from "@/lib/content";
import { getFeaturedStudioProjects, getStudioServices } from "@/lib/studio";
import { StudioProjectCard, StudioProjectGrid } from "@/components/studio/projects/studio-project-card";
import { StudioButtonLink, StudioContainer, StudioSectionHeading } from "@/components/studio/ui/primitives";
import type { Locale } from "@/types/content";

/**
 * Válogatott munkák: automatikusan a publikált, kiemelt referenciák.
 * Ha nincs ilyen, a szakasz egyáltalán nem renderelődik (nincs üres kártya vagy helykitöltő).
 */
export async function SelectedWork({ index }: { index: number }) {
  const projects = getFeaturedStudioProjects();
  if (projects.length === 0) return null;
  const t = await getTranslations("studio.selectedWork");

  return (
    <section aria-labelledby="selected-work-title" className="py-20 lg:py-32">
      <StudioContainer>
        <StudioSectionHeading id="selected-work-title" index={index} eyebrow={t("eyebrow")} title={t("title")} />
        <div className="mt-14 lg:mt-20">
          <StudioProjectGrid>
            {projects.map((project, i) => (
              <StudioProjectCard key={project.slug} project={project} size={i === 0 ? "feature" : i % 3 === 1 ? "large" : "small"} />
            ))}
          </StudioProjectGrid>
        </div>
        <div className="mt-16">
          <StudioButtonLink href="/studio/work" variant="outline">
            {t("viewAll")}
          </StudioButtonLink>
        </div>
      </StudioContainer>
    </section>
  );
}

/** Rövid szolgáltatásbemutató számozott, kétoszlopos listában. */
export async function ServicesOverview({ index }: { index: number }) {
  const services = getStudioServices();
  if (services.length === 0) return null;
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("studio.servicesSection");

  return (
    <section aria-labelledby="services-overview-title" className="py-20 lg:py-32">
      <StudioContainer>
        <StudioSectionHeading id="services-overview-title" index={index} eyebrow={t("eyebrow")} title={t("title")} lead={t("lead")} />
        <ol className="mt-14 grid border-t border-line md:grid-cols-2 lg:mt-20 lg:ml-[25%]">
          {services.map((service, i) => (
            <li key={service.id} className="border-b border-line md:odd:border-r md:odd:pr-8 md:even:pl-8">
              <Reveal delay={(i % 2) * 0.08}>
                <Link href={`/studio/services#${service.id}`} className="group block py-8">
                  <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="studio-display mt-3 flex items-start justify-between gap-4 text-3xl text-fg sm:text-[2.125rem]">
                    {service.title[locale]}
                    <ArrowUpRight
                      aria-hidden
                      className="mt-2 size-5 shrink-0 text-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg"
                    />
                  </h3>
                  <p className="mt-3 max-w-md text-[0.9375rem] leading-relaxed text-muted">{service.summary[locale]}</p>
                </Link>
              </Reveal>
            </li>
          ))}
        </ol>
        <div className="mt-12 lg:ml-[25%]">
          <StudioButtonLink href="/studio/services" variant="outline">
            {t("more")}
          </StudioButtonLink>
        </div>
      </StudioContainer>
    </section>
  );
}

/** A közös munka négy lépése, számozott editorial elrendezésben (árak és határidők nélkül). */
export async function Process({ index }: { index: number }) {
  const t = await getTranslations("studio.process");
  const steps = t.raw("steps") as { title: string; body: string }[];

  return (
    <section aria-labelledby="process-title" className="studio-dark py-20 lg:py-32">
      <StudioContainer>
        <StudioSectionHeading id="process-title" index={index} eyebrow={t("eyebrow")} title={t("title")} lead={t("lead")} />
        <ol className="mt-14 grid gap-px bg-line sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.title} className="bg-canvas">
              <Reveal delay={i * 0.08} className="flex h-full flex-col p-6 lg:p-8">
                <span className="studio-display text-6xl text-accent lg:text-7xl">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-10 text-xl font-medium text-fg">{step.title}</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">{step.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </StudioContainer>
    </section>
  );
}

/** Bemutatkozás a meglévő fejlesztői adatokból – új tapasztalat vagy személyes adat nélkül. */
export async function Team({ index }: { index: number }) {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("studio.team");
  const developers = getDevelopers();

  return (
    <section aria-labelledby="team-title" className="py-20 lg:py-32">
      <StudioContainer>
        <StudioSectionHeading id="team-title" index={index} eyebrow={t("eyebrow")} title={t("title")} lead={t("lead")} />
        <ul className="mt-14 grid gap-px bg-line sm:grid-cols-2 lg:mt-20 lg:ml-[25%]">
          {developers.map((developer, i) => (
            <li key={developer.id} className="bg-canvas">
              <Reveal delay={i * 0.08} className="flex h-full flex-col py-8 sm:px-8 sm:first:pl-0">
                <p className="studio-display text-4xl text-fg">{developer.name[locale]}</p>
                {developer.headline && <p className="studio-eyebrow mt-3">{developer.headline[locale]}</p>}
                {developer.summary && <p className="mt-5 text-[0.9375rem] leading-relaxed text-muted">{developer.summary[locale]}</p>}
                <Link href={`/developers/${developer.slug}`} className="mt-6 inline-flex items-center gap-1 text-sm text-fg">
                  <span className="studio-link">{t("profile", { name: developer.firstName })}</span>
                  <ArrowUpRight aria-hidden className="size-3.5" />
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </StudioContainer>
    </section>
  );
}

/** Nagy, sötét zárószakasz a kapcsolatfelvételhez. */
export async function ClosingCta() {
  const t = await getTranslations("studio.closing");
  return (
    <section aria-labelledby="closing-title" className="studio-dark">
      <StudioContainer className="py-24 lg:py-40">
        <p className="studio-eyebrow">{t("eyebrow")}</p>
        <Reveal>
          <h2 id="closing-title" className="studio-display mt-8 max-w-[14ch] text-[3.25rem] text-fg sm:text-7xl lg:text-[7.5rem]">
            {t("title")}
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <p className="studio-lead max-w-lg lg:col-span-6">{t("body")}</p>
          <div className="lg:col-span-4 lg:col-start-9 lg:self-end">
            <StudioButtonLink href="/studio/contact" className="border-fg">
              {t("cta")}
            </StudioButtonLink>
          </div>
        </div>
      </StudioContainer>
    </section>
  );
}
