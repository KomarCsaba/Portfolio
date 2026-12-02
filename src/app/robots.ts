import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { studioConfig } from "@/config/studio";
import { routing } from "@/i18n/routing";

export default function robots(): MetadataRoute.Robots {
  return {
    // Elkészült, de még nem indexelhető Studio: a keresők ne járják be (a lapok noindexet is kapnak).
    rules: {
      userAgent: "*",
      allow: "/",
      ...(studioConfig.enabled && !studioConfig.indexable ? { disallow: routing.locales.map((l) => `/${l}/studio`) } : {}),
    },
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}
