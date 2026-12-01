import { getTranslations } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { getProjects } from "@/lib/content";
import { Container } from "@/components/ui/container";
import { LinkButton } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/status-badge";

/**
 * Tipográfia-központú nyitószakasz. A belépő animáció tiszta CSS, így a
 * tartalom JavaScript nélkül is azonnal megjelenik (LCP-barát).
 */
export async function Hero() {
  const t = await getTranslations("hero");
  const tc = await getTranslations("category");
  const projects = getProjects();

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div aria-hidden className="texture-grid pointer-events-none absolute inset-0 -top-16" />
      <Container className="relative pt-20 pb-24 sm:pt-28 sm:pb-32">
        <p className="eyebrow animate-enter">{t("eyebrow")}</p>
        <h1
          id="hero-title"
          className="mt-6 max-w-5xl text-[2.75rem] leading-[1.02] font-semibold tracking-[-0.04em] sm:text-7xl lg:text-[5.5rem]"
        >
          <span className="block animate-rise">{t("titleLine1")}</span>
          <span className="block animate-rise text-subtle [animation-delay:80ms]">{t("titleLine2")}</span>
        </h1>

        <div className="mt-12 grid gap-14 lg:mt-16 lg:grid-cols-12 lg:gap-10">
          <div className="animate-enter [animation-delay:220ms] lg:col-span-6">
            <p className="prose-body max-w-lg text-lg">{t("lead")}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <LinkButton href="/projects">
                {t("primaryCta")}
                <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
              </LinkButton>
              <LinkButton href="/developers" variant="secondary">
                {t("secondaryCta")}
              </LinkButton>
            </div>
          </div>

          <nav aria-label={t("indexLabel")} className="animate-enter [animation-delay:300ms] lg:col-span-5 lg:col-start-8">
            <p className="eyebrow mb-3">{t("indexLabel")}</p>
            <ol className="border-t border-line">
              {projects.map((project, i) => (
                <li key={project.slug} className="border-b border-line">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="group grid grid-cols-[2rem_minmax(0,1fr)_auto] items-center gap-3 py-3.5"
                  >
                    <span className="font-mono text-xs text-subtle">{String(i + 1).padStart(2, "0")}</span>
                    <span className="min-w-0">
                      <span className="block truncate font-medium text-fg transition-colors group-hover:text-accent">
                        {project.title}
                      </span>
                      <span className="block truncate font-mono text-[0.75rem] text-subtle">
                        {project.category.map((c) => tc(c)).join(" · ")}
                      </span>
                    </span>
                    <StatusBadge status={project.status} />
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </Container>
    </section>
  );
}
