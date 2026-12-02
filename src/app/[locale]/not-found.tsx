import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/container";
import { LinkButton } from "@/components/ui/button";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { studioConfig } from "@/config/studio";

/**
 * Lokalizált 404 a nyelvi szinten (ismeretlen útvonal, nem létező projekt, letiltott Studio).
 * A nyelvi layout nem ad keretet, ezért a fejlesztői portfólió fejlécét és láblécét itt
 * rendereljük; a Studio saját 404-oldala a studio/not-found.tsx.
 */
export default function NotFound() {
  const t = useTranslations("notFound");
  return (
    <>
      <SiteHeader showStudio={studioConfig.showInNavigation} />
      <main id="main" tabIndex={-1} className="outline-none">
        <Container className="flex min-h-[60vh] flex-col justify-center py-24">
          <p className="eyebrow mb-4">{t("eyebrow")}</p>
          <h1 className="text-4xl font-semibold sm:text-6xl">{t("title")}</h1>
          <p className="prose-body mt-5 max-w-md">{t("body")}</p>
          <div className="mt-10">
            <LinkButton href="/" variant="secondary">
              {t("home")}
            </LinkButton>
          </div>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
