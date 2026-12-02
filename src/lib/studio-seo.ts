import type { Metadata } from "next";
import { studioConfig } from "@/config/studio";
import { buildMetadata } from "@/lib/seo";

/**
 * Studio-oldalak metaadatai: a közös SEO-architektúrát (canonical, hreflang, Open Graph)
 * használja a Studio márkanevével; kikapcsolt indexelésnél noindex.
 */
export function buildStudioMetadata(args: Omit<Parameters<typeof buildMetadata>[0], "siteName" | "noIndex">): Metadata {
  return buildMetadata({ ...args, siteName: studioConfig.brand.fullName, noIndex: !studioConfig.indexable });
}
