import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { Instrument_Serif } from "next/font/google";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { studioConfig } from "@/config/studio";
import { StudioHeader } from "@/components/studio/layout/studio-header";
import { StudioFooter } from "@/components/studio/layout/studio-footer";
import type { Locale } from "@/types/content";
import "@/styles/studio.css";

// Editorial címsorbetű (magyar ékezetekhez latin-ext). Csak a Studio oldalain töltődik be.
const display = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin", "latin-ext"],
  variable: "--font-studio-display",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#f4f2ed",
  colorScheme: "light",
};

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "studio.meta" });
  return {
    title: {
      default: `${studioConfig.brand.fullName} – ${t("homeTitle")}`,
      template: `%s · ${studioConfig.brand.fullName}`,
    },
    description: t("homeDescription"),
    // Kikapcsolt indexelésnél minden Studio-oldal noindex.
    ...(studioConfig.indexable ? {} : { robots: { index: false, follow: false } }),
  };
}

/**
 * A Web Studio kerete: világos, editorial arculat, saját fejléc és lábléc.
 * Letiltott Studio esetén minden Studio-útvonal 404 – közvetlen URL-en sem érhető el.
 */
export default async function StudioLayout({ children, params }: { children: ReactNode; params: Promise<{ locale: string }> }) {
  if (!studioConfig.enabled) notFound();
  const { locale } = await params;
  setRequestLocale(locale as Locale);

  return (
    <div className={`studio-scope ${display.variable} flex min-h-dvh flex-col`}>
      <StudioHeader
        brandName={studioConfig.brand.name}
        brandSuffix={studioConfig.brand.suffix}
        showServices={studioConfig.servicesEnabled}
      />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>
      <StudioFooter />
    </div>
  );
}
