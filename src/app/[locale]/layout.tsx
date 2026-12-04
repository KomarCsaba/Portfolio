import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { Geist, Geist_Mono } from "next/font/google";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { siteConfig } from "@/config/site";
import "@/styles/globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin", "latin-ext"], display: "swap" });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin", "latin-ext"], display: "swap" });

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: "#09090a",
  colorScheme: "dark",
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: hasLocale(routing.locales, locale) ? locale : routing.defaultLocale, namespace: "meta" });
  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: `${siteConfig.shortName} – ${t("homeTitle")}`,
      template: `%s · ${siteConfig.shortName}`,
    },
    description: t("homeDescription"),
    applicationName: siteConfig.shortName,
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "nav" });
  // A kliensoldalra csak az interaktív komponensek által használt szövegek kerülnek.
  const messages = await getMessages();
  const clientMessages = Object.fromEntries(
    (["nav", "projectsPage", "category", "status", "gallery", "studio"] as const).map((key) => [key, messages[key]]),
  );

  return (
    <html lang={locale} className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="min-h-dvh">
        {/* JavaScript nélkül a görgetésre megjelenő tartalom azonnal látható. */}
        <noscript>
          <style>{"[data-reveal]{opacity:1;transform:none}.studio-mask-in{clip-path:none}"}</style>
        </noscript>
        <a
          href="#main"
          className="sr-only z-50 rounded-md bg-fg px-4 py-2 text-sm text-canvas focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          {t("skip")}
        </a>
        {/* A fejlécet, a <main> elemet és a láblécet a felületenkénti layoutok adják:
            (engineering)/layout.tsx – fejlesztői portfólió, studio/layout.tsx – Web Studio. */}
        <NextIntlClientProvider messages={clientMessages}>{children}</NextIntlClientProvider>
        {/* Vercel Web Analytics (csak Vercelen gyűjt adatot, helyben nem küld semmit). */}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
