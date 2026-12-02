import type { ReactNode } from "react";
import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/types/content";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { studioConfig } from "@/config/studio";

/**
 * Az Engineering (fejlesztői portfólió) felület kerete: sötét, technikai fejléc és lábléc.
 * Route group, így az útvonalak változatlanok (/, /projects, /developers, /contact);
 * a Web Studio (/studio) saját, elkülönített kerettel rendelkezik.
 */
export default async function EngineeringLayout({ children, params }: { children: ReactNode; params: Promise<{ locale: string }> }) {
  // Minden layoutban be kell állítani a nyelvet, különben a next-intl a kérésfejlécekből
  // olvasna, és az oldalak dinamikussá (nem statikusan generálttá) válnának.
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  return (
    <>
      <SiteHeader showStudio={studioConfig.showInNavigation} />
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
