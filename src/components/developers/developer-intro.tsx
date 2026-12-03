import { useLocale, useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { Developer, Locale } from "@/types/content";
import { developerTechnologies, getProjectsByDeveloper } from "@/lib/content";
import { Avatar } from "@/components/ui/avatar";
import { TechList } from "@/components/ui/tech-list";
import { DeveloperLinks } from "./developer-links";

/** Fejlesztő bemutatása a főoldalon és a /developers oldalon. */
export function DeveloperIntro({
  developer,
  index,
  headingLevel = 3,
}: {
  developer: Developer;
  index: number;
  /** A név címsorszintje: szakaszon belül h3, a /developers oldalon közvetlenül a h1 alatt h2. */
  headingLevel?: 2 | 3;
}) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const t = useTranslations("developersSection");
  const locale = useLocale() as Locale;
  const projects = getProjectsByDeveloper(developer.id);
  const tech = developerTechnologies(developer);

  return (
    <article className="flex h-full flex-col border-t border-line pt-8">
      <div className="flex items-start justify-between gap-6">
        <Avatar name={developer.name[locale]} src={developer.avatar} size={72} />
        <span className="font-mono text-xs text-subtle">{String(index + 1).padStart(2, "0")}</span>
      </div>
      <Heading className="mt-8 text-3xl font-semibold">{developer.name[locale]}</Heading>
      {developer.headline && <p className="mt-1 text-muted">{developer.headline[locale]}</p>}
      {developer.summary && <p className="prose-body mt-6 max-w-md">{developer.summary[locale]}</p>}
      {tech.length > 0 && <TechList ids={tech} className="mt-6" />}

      <div className="mt-auto pt-10">
        <p className="font-mono text-[0.75rem] text-subtle">{t("projectsCount", { count: projects.length })}</p>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-line pt-5">
          <DeveloperLinks developer={developer} />
          <Link
            href={`/developers/${developer.slug}`}
            className="group inline-flex items-center gap-2 text-sm font-medium text-fg"
          >
            {t("viewProfile")}
            <span className="sr-only">: {developer.name[locale]}</span>
            <ArrowRight aria-hidden className="size-4 text-accent transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  );
}
