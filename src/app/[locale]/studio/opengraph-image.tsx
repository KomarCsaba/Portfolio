import { ImageResponse } from "next/og";
import { getTranslations } from "next-intl/server";
import { hasLocale } from "next-intl";
import { routing } from "@/i18n/routing";
import { studioConfig } from "@/config/studio";

// A Studio saját, világos megosztási képe (a fejlesztői portfólió sötét képe helyett).
export const alt = studioConfig.brand.fullName;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function StudioOpengraphImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({
    locale: hasLocale(routing.locales, locale) ? locale : routing.defaultLocale,
    namespace: "studio.hero",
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
          background: "#f4f2ed",
          color: "#171717",
        }}
      >
        <div style={{ display: "flex", fontSize: 28 }}>
          {studioConfig.brand.name}
          <span style={{ color: "#666660" }}>&nbsp;/ {studioConfig.brand.suffix}</span>
        </div>
        <div style={{ display: "flex", fontSize: 104, lineHeight: 1, letterSpacing: -3, maxWidth: 900, fontFamily: "serif" }}>
          {t("title")}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 26, color: "#666660" }}>
          <div style={{ width: 56, height: 56, background: "#947445" }} />
          <span>{t("eyebrow")}</span>
        </div>
      </div>
    ),
    size,
  );
}
