import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { routing } from "@/i18n/routing";
import type { Locale } from "@/types/content";

/** Teljes, nyelvi előtaggal ellátott URL egy belső útvonalhoz. */
export function absoluteUrl(locale: Locale, path: string): string {
  const clean = path === "/" ? "" : path;
  return `${siteConfig.url}/${locale}${clean}`;
}

/**
 * Oldalankénti metaadatok: egyedi title és description, canonical URL,
 * hreflang-alternatívák és Open Graph-adatok.
 */
export function buildMetadata({
  locale,
  path,
  title,
  absoluteTitle,
  description,
  images,
  siteName = siteConfig.shortName,
  noIndex = false,
}: {
  locale: Locale;
  path: string;
  title?: string;
  /** Sablon nélküli, teljes cím (pl. a kezdőlapon). */
  absoluteTitle?: string;
  description: string;
  images?: { url: string; width: number; height: number; alt: string }[];
  /** Felületenkénti márkanév (a Web Studio saját nevet használ). */
  siteName?: string;
  /** Keresőmotoros indexelés tiltása (pl. kikapcsolt Studio-indexelés). */
  noIndex?: boolean;
}): Metadata {
  const languages: Record<string, string> = {};
  for (const l of routing.locales) languages[l] = absoluteUrl(l, path);
  languages["x-default"] = absoluteUrl(routing.defaultLocale, path);

  const fullTitle = absoluteTitle ?? (title ? `${title} · ${siteName}` : siteName);

  return {
    // A title kulcs csak megadott érték esetén szerepel, különben felülírná a layout alapértelmezését.
    ...(absoluteTitle ? { title: { absolute: absoluteTitle } } : title ? { title } : {}),
    description,
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
    alternates: {
      canonical: absoluteUrl(locale, path),
      languages,
    },
    openGraph: {
      type: "website",
      siteName,
      locale: locale === "hu" ? "hu_HU" : "en_GB",
      alternateLocale: locale === "hu" ? ["en_GB"] : ["hu_HU"],
      url: absoluteUrl(locale, path),
      title: fullTitle,
      description,
      ...(images ? { images } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}
