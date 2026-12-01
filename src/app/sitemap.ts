import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { getDevelopers, getProjects } from "@/lib/content";
import { absoluteUrl } from "@/lib/seo";

// Az oldaltérkép minden nyelvi változatot hreflang-alternatívákkal együtt tartalmaz.
export default function sitemap(): MetadataRoute.Sitemap {
  const paths: { path: string; lastModified?: string; priority: number }[] = [
    { path: "/", priority: 1 },
    { path: "/projects", priority: 0.9 },
    ...getProjects().map((p) => ({ path: `/projects/${p.slug}`, lastModified: p.updatedAt, priority: 0.8 })),
    { path: "/developers", priority: 0.7 },
    ...getDevelopers().map((d) => ({ path: `/developers/${d.slug}`, priority: 0.7 })),
    { path: "/contact", priority: 0.5 },
  ];

  return paths.flatMap(({ path, lastModified, priority }) =>
    routing.locales.map((locale) => ({
      url: absoluteUrl(locale, path),
      lastModified,
      priority,
      alternates: {
        languages: Object.fromEntries(routing.locales.map((l) => [l, absoluteUrl(l, path)])),
      },
    })),
  );
}
