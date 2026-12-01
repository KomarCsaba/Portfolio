import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/types/content";
import { principles } from "@/content/principles";
import { getProjectBySlug } from "@/lib/content";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

/**
 * Mérnöki szemlélet: számozott, kétoszlopos lista (nem kártyarács).
 * Minden alapelv mellett a konkrét projektbeli megoldás szerepel.
 */
export async function Principles() {
  const t = await getTranslations("principles");
  const locale = (await getLocale()) as Locale;

  return (
    <section id="about" aria-labelledby="about-title" className="border-y border-line bg-surface/40 py-24 sm:py-32">
      <Container>
        <SectionHeading id="about-title" eyebrow={t("eyebrow")} title={t("title")} lead={t("lead")} />
        <ol className="mt-16 grid gap-x-16 md:grid-cols-2">
          {principles.map((p, i) => {
            const project = getProjectBySlug(p.evidence.projectSlug);
            return (
              <li key={p.id} className="border-t border-line py-8">
                <Reveal delay={(i % 2) * 0.06}>
                  <div className="flex gap-6">
                    <span className="pt-1 font-mono text-xs text-subtle">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <h3 className="text-xl font-medium">{p.title[locale]}</h3>
                      <p className="mt-2 text-muted">{p.body[locale]}</p>
                      <p className="mt-5 border-l border-accent/60 pl-4 text-sm text-muted">
                        <span className="sr-only">{t("evidence")}: </span>
                        {project && (
                          <Link
                            href={`/projects/${project.slug}`}
                            className="mr-2 font-mono text-[0.75rem] text-fg uppercase tracking-[0.06em] hover:text-accent"
                          >
                            {project.title}
                          </Link>
                        )}
                        {p.evidence.text[locale]}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
