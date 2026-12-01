import { useLocale, useTranslations } from "next-intl";
import { Download, Mail } from "lucide-react";
import type { Developer, Locale } from "@/types/content";
import { ExternalLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * A fejlesztő elérhetőségei. Csak a ténylegesen kitöltött mezők jelennek meg,
 * így nincs üres vagy működés nélküli link.
 */
export function DeveloperLinks({ developer, className }: { developer: Developer; className?: string }) {
  const t = useTranslations("links");
  const locale = useLocale() as Locale;
  const linkClass = "text-sm text-muted transition-colors hover:text-fg";

  // Önéletrajz: az aktuális nyelvű, ha van, különben a másik nyelvű változat.
  const resumeEntries = (Object.entries(developer.resume ?? {}) as [Locale, string][]).filter(([, path]) => path);
  resumeEntries.sort(([a], [b]) => (a === locale ? -1 : b === locale ? 1 : 0));

  const items = [
    developer.githubUrl && (
      <ExternalLink key="gh" href={developer.githubUrl} srHint={t("external")} className={linkClass}>
        {t("github")}
      </ExternalLink>
    ),
    developer.linkedinUrl && (
      <ExternalLink key="li" href={developer.linkedinUrl} srHint={t("external")} className={linkClass}>
        {t("linkedin")}
      </ExternalLink>
    ),
    developer.email && (
      <a key="mail" href={`mailto:${developer.email}`} className={cn(linkClass, "inline-flex items-center gap-1.5")}>
        <Mail aria-hidden className="size-4" />
        {t("email")}
      </a>
    ),
    ...resumeEntries.map(([lang, path]) => (
      <a
        key={`cv-${lang}`}
        href={path}
        download
        className={cn(linkClass, "inline-flex items-center gap-1.5")}
        hrefLang={lang}
      >
        <Download aria-hidden className="size-4" />
        {resumeEntries.length > 1 ? t("resumeLang", { lang: lang.toUpperCase() }) : t("resume")}
      </a>
    )),
  ].filter(Boolean);

  if (items.length === 0) return null;
  return (
    <ul className={cn("flex flex-wrap items-center gap-x-6 gap-y-2", className)}>
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}
