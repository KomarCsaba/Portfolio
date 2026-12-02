import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { studioConfig } from "@/config/studio";
import { buildStudioMetadata } from "@/lib/studio-seo";
import { getFeaturedStudioProjects, getPublishedStudioProjects, getStudioServices } from "@/lib/studio";
import { StudioHero } from "@/components/studio/sections/studio-hero";
import { ClosingCta, Process, SelectedWork, ServicesOverview, Team } from "@/components/studio/sections/home-sections";
import type { Locale } from "@/types/content";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "studio.meta" });
  return buildStudioMetadata({
    locale,
    path: "/studio",
    absoluteTitle: `${studioConfig.brand.fullName} – ${t("homeTitle")}`,
    description: t("homeDescription"),
  });
}

/**
 * A Web Studio főoldala – önálló belépési pont, közvetlenül küldhető leendő ügyfeleknek.
 * A szakaszok számozása a ténylegesen megjelenő szakaszokhoz igazodik (rejtett „Válogatott
 * munkáink” esetén nincs kihagyott szám).
 */
export default async function StudioHomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const hasWork = getPublishedStudioProjects().length > 0;
  const hasFeatured = getFeaturedStudioProjects().length > 0;
  const hasServices = getStudioServices().length > 0;

  let index = 0;
  const workIndex = hasFeatured ? ++index : 0;
  const servicesIndex = hasServices ? ++index : 0;
  const processIndex = ++index;
  const teamIndex = ++index;

  return (
    <>
      <StudioHero hasWork={hasWork} />
      <SelectedWork index={workIndex} />
      <ServicesOverview index={servicesIndex} />
      <Process index={processIndex} />
      <Team index={teamIndex} />
      <ClosingCta />
    </>
  );
}
