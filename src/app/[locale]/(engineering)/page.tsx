import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/types/content";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { Hero } from "@/components/sections/hero";
import { PathsSection } from "@/components/sections/paths-section";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { Principles } from "@/components/sections/principles";
import { DevelopersSection } from "@/components/sections/developers-section";
import { ContactCta } from "@/components/sections/contact-cta";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return buildMetadata({
    locale,
    path: "/",
    absoluteTitle: `${siteConfig.shortName} – ${t("homeTitle")}`,
    description: t("homeDescription"),
  });
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Hero />
      <PathsSection />
      <FeaturedProjects />
      <Principles />
      <DevelopersSection />
      <ContactCta />
    </>
  );
}
