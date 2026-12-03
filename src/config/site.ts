/**
 * Központi webhely-konfiguráció.
 *
 * A márkanév (wordmark) és a nyilvános URL kizárólag innen módosítandó:
 * minden komponens, metaadat és Open Graph-kép ezt használja.
 */
export const siteConfig = {
  /** Ideiglenes szöveges wordmark. Végleges márkanévnél csak ezt kell átírni. */
  name: "csaba+milán",
  /** Rövid név a böngészőfülhöz és az Open Graph képhez. */
  shortName: "Csaba & Milán",
  /**
   * A webhely nyilvános címe (canonical, hreflang, sitemap).
   * Vercelen a NEXT_PUBLIC_SITE_URL környezeti változóval állítható; ha hiányzik,
   * a Vercel által adott production-domain az alapértelmezés (élesben soha nem localhost).
   */
  url: resolveSiteUrl(),
  /**
   * Közös kapcsolati e-mail-cím. Amíg nincs megadva, a kapcsolat oldal
   * csak a fejlesztők saját elérhetőségeit mutatja.
   */
  contactEmail: undefined as string | undefined,
} as const;

function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  const vercel = process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL;
  const url = explicit || (vercel ? `https://${vercel}` : "http://localhost:3000");
  return url.replace(/\/$/, "");
}
