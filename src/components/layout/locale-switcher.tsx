"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";

/**
 * Nyelvváltó. Az aktuális oldal útvonalát megtartva vált nyelvet,
 * így például /hu/projects/stockflow → /en/projects/stockflow.
 */
export function LocaleSwitcher({ className }: { className?: string }) {
  return (
    <Suspense fallback={<LocaleLinks className={className} query="" />}>
      <LocaleLinksWithQuery className={className} />
    </Suspense>
  );
}

function LocaleLinksWithQuery({ className }: { className?: string }) {
  const query = useSearchParams().toString();
  return <LocaleLinks className={className} query={query} />;
}

function LocaleLinks({ className, query }: { className?: string; query: string }) {
  const locale = useLocale();
  const pathname = usePathname();
  const t = useTranslations("nav");


  return (
    <div role="group" aria-label={t("language")} className={cn("flex items-center font-mono text-xs", className)}>
      {routing.locales.map((l, i) => {
        const active = l === locale;
        return (
          <span key={l} className="flex items-center">
            {i > 0 && (
              <span aria-hidden className="px-1.5 text-line-strong">
                /
              </span>
            )}
            <Link
              href={query ? `${pathname}?${query}` : pathname}
              locale={l}
              lang={l}
              hrefLang={l}
              aria-current={active ? "true" : undefined}
              className={cn(
                "rounded-sm px-1 py-1 uppercase transition-colors",
                active ? "text-fg" : "text-subtle hover:text-fg",
              )}
            >
              {l}
              {/* A hozzáférhető név a látható „HU”/„EN” felirattal kezdődik (WCAG 2.5.3). */}
              {!active && (
                <span className="sr-only" lang={locale}>
                  {" – "}
                  {t("switchTo")}
                </span>
              )}
            </Link>
          </span>
        );
      })}
    </div>
  );
}
