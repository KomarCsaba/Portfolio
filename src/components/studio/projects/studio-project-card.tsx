import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types/content";
import type { StudioProject } from "@/types/studio";

/**
 * Referenciakártya. A fő vizuális elem a valódi weboldal-képernyőkép (coverImage); a kártya
 * a részletes referenciaoldalra visz, az élő weboldal linkje külön (nem egymásba ágyazott) link.
 *
 * Méretek: „feature” – teljes szélességű blokk, „large”/„small” – aszimmetrikus rács elemei.
 */
export async function StudioProjectCard({
  project,
  size = "small",
  priority = false,
  headingLevel = 3,
}: {
  project: StudioProject;
  size?: "feature" | "large" | "small";
  priority?: boolean;
  headingLevel?: 2 | 3;
}) {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("studio");
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const href = `/studio/work/${project.slug}`;
  const sizes =
    size === "feature"
      ? "(min-width: 1320px) 1224px, 100vw"
      : size === "large"
        ? "(min-width: 1024px) 58vw, 100vw"
        : "(min-width: 1024px) 40vw, 100vw";

  return (
    <article className="group">
      <Reveal>
        <Link href={href} className="block overflow-hidden bg-surface" tabIndex={-1} aria-hidden>
          <div className="studio-mask-in">
            <Image
              src={project.coverImage.src}
              width={project.coverImage.width}
              height={project.coverImage.height}
              alt=""
              sizes={sizes}
              loading={priority ? "eager" : undefined}
              fetchPriority={priority ? "high" : undefined}
              className={cn(
                "h-auto w-full transition-transform duration-[1.2s] ease-[var(--ease-out-soft)] group-hover:scale-[1.025]",
                size === "feature" ? "aspect-[16/9] object-cover object-top" : "aspect-[4/3] object-cover object-top",
              )}
            />
          </div>
        </Link>
      </Reveal>
      <div className={cn("mt-5 grid gap-3", size === "feature" && "lg:grid-cols-12 lg:gap-10")}>
        <div className={cn(size === "feature" && "lg:col-span-5")}>
          <p className="studio-eyebrow">
            {project.industry[locale]} · {t(`websiteType.${project.websiteType}`)}
          </p>
          <Heading className={cn("studio-display mt-3 text-fg", size === "feature" ? "text-5xl lg:text-6xl" : "text-4xl")}>
            <Link href={href} className="studio-link">
              {project.title}
            </Link>
          </Heading>
        </div>
        <div className={cn(size === "feature" && "lg:col-span-6 lg:col-start-7 lg:pt-8")}>
          <p className="text-[0.9375rem] leading-relaxed text-muted">{project.shortDescription[locale]}</p>
          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
            <span className="text-muted">{t(`kind.${project.projectKind}`)}</span>
            {project.liveUrl && (
              <a
                href={project.liveUrl.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-fg"
              >
                <span className="studio-link">{t("work.live")}</span>
                <span className="sr-only"> – {project.title}</span>
                <ArrowUpRight aria-hidden className="size-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

/**
 * Referencialista aszimmetrikus rácsban: az első elem teljes szélességű, a továbbiak
 * felváltva 7/5 és 5/7 oszlopos párokban. 1, 2, 5 vagy több elemmel is kiegyensúlyozott.
 */
export function StudioProjectGrid({ children }: { children: React.ReactNode[] }) {
  const [first, ...rest] = children;
  const pairs: React.ReactNode[][] = [];
  for (let i = 0; i < rest.length; i += 2) pairs.push(rest.slice(i, i + 2));
  return (
    <div className="space-y-20 lg:space-y-28">
      {first && <div>{first}</div>}
      {pairs.map((pair, i) => (
        <div key={i} className="grid gap-20 lg:grid-cols-12 lg:gap-10">
          {pair.map((item, j) => {
            const wide = (i + j) % 2 === 0;
            return (
              <div
                key={j}
                className={cn(
                  pair.length === 1 ? "lg:col-span-8" : wide ? "lg:col-span-7" : "lg:col-span-5 lg:mt-32",
                )}
              >
                {item}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
