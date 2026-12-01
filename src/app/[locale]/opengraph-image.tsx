import { ImageResponse } from "next/og";
import { getTranslations } from "next-intl/server";
import { siteConfig } from "@/config/site";
import { hasLocale } from "next-intl";
import { routing } from "@/i18n/routing";

// Alapértelmezett Open Graph-kép nyelvenként (megosztáskor jelenik meg).
export const alt = siteConfig.shortName;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function OpengraphImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({
    locale: hasLocale(routing.locales, locale) ? locale : routing.defaultLocale,
    namespace: "hero",
  });

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#09090a",
          color: "#ededee",
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: "#a3a3ab" }}>{siteConfig.name}</div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 88, fontWeight: 600, letterSpacing: -3, lineHeight: 1.02 }}>
          <span>{t("titleLine1")}</span>
          <span style={{ color: "#8a8a93" }}>{t("titleLine2")}</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 26, color: "#a3a3ab" }}>
          <div style={{ width: 40, height: 2, background: "#e9a948" }} />
          <span>{siteConfig.shortName}</span>
        </div>
      </div>
    ),
    size,
  );
}
