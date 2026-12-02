import { getLocale, getTranslations } from "next-intl/server";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { studioConfig } from "@/config/studio";
import { getFeaturedStudioProjects } from "@/lib/studio";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import type { Locale } from "@/types/content";

/**
 * Két belépési irány a fejlesztői főoldalon: Engineering és Web Studio.
 * Nem választóképernyő – a főoldal továbbra is azonnal használható fejlesztői portfólió.
 * A Studio-kártya csak engedélyezett Studio esetén jelenik meg; kiemelt Studio-referenciák
 * később automatikusan megjelennek alatta (üres lista esetén semmi).
 */
export async function PathsSection() {
  if (!studioConfig.showOnEngineeringHome) return null;
  const t = await getTranslations("paths");
  const locale = (await getLocale()) as Locale;
  const featured = getFeaturedStudioProjects().slice(0, 3);

  return (
    <section aria-labelledby="paths-title" className="border-t border-line">
      <Container className="py-20 sm:py-24">
        <p className="eyebrow">{t("eyebrow")}</p>
        <h2 id="paths-title" className="mt-4 max-w-2xl text-3xl font-semibold sm:text-4xl">
          {t("title")}
        </h2>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          <Reveal>
            <Link
              href="/projects"
              className="group flex h-full flex-col rounded-lg border border-line bg-surface p-7 transition-colors hover:border-line-strong sm:p-9"
            >
              <span className="font-mono text-xs text-accent">01 · {t("engineering.label")}</span>
              <span className="mt-6 text-2xl font-semibold text-fg">{t("engineering.title")}</span>
              <span className="prose-body mt-3 text-base">{t("engineering.body")}</span>
              <span className="mt-auto inline-flex items-center gap-2 pt-10 text-sm font-medium text-fg">
                {t("engineering.cta")}
                <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          </Reveal>
          <Reveal delay={0.08}>
            {/* A Studio világos arculatának előhírnöke a sötét felületen. */}
            <Link
              href="/studio"
              className="group flex h-full flex-col rounded-lg border border-[#d7d4cc] bg-[#f4f2ed] p-7 text-[#171717] transition-colors hover:bg-[#ece9e2] sm:p-9"
            >
              <span className="font-mono text-xs text-[#6f5530]">02 · {t("studio.label")}</span>
              <span className="mt-6 text-2xl font-semibold">{t("studio.title")}</span>
              <span className="mt-3 text-base leading-[1.75] text-[#4f4f4a]">{t("studio.body")}</span>
              <span className="mt-auto inline-flex items-center gap-2 pt-10 text-sm font-medium">
                {t("studio.cta")}
                <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          </Reveal>
        </div>
        {featured.length > 0 && (
          <div className="mt-10">
            <p className="eyebrow mb-3">{t("featured")}</p>
            <ul className="border-t border-line">
              {featured.map((project) => (
                <li key={project.slug} className="border-b border-line">
                  <Link href={`/studio/work/${project.slug}`} className="group flex items-center justify-between gap-4 py-3.5">
                    <span className="font-medium text-fg transition-colors group-hover:text-accent">{project.title}</span>
                    <span className="flex items-center gap-2 font-mono text-xs text-subtle">
                      {project.industry[locale]}
                      <ArrowUpRight aria-hidden className="size-3.5" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </Container>
    </section>
  );
}
