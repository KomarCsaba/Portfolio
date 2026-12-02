import type { Metadata } from "next";
import { Suspense } from "react";
import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import { studioConfig } from "@/config/studio";
import { buildStudioMetadata } from "@/lib/studio-seo";
import { getPublishedStudioProjects, getStudioServices } from "@/lib/studio";
import { StudioContactForm } from "@/components/studio/contact/studio-contact-form";
import { StudioContainer, StudioSectionHeading } from "@/components/studio/ui/primitives";
import { studioWebsiteTypes } from "@/types/studio";
import type { Locale } from "@/types/content";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "studio.meta" });
  return buildStudioMetadata({ locale, path: "/studio/contact", title: t("contactTitle"), description: t("contactDescription") });
}

/**
 * Üzleti kapcsolatfelvétel leendő webfejlesztési ügyfeleknek. Az elérhetőséget a központi
 * konfiguráció adja (studioConfig.contact); kitalált cím vagy működés nélküli küldés nincs.
 */
export default async function StudioContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("studio.contact");
  const tType = await getTranslations("studio.websiteType");
  const current = (await getLocale()) as Locale;

  return (
    <StudioContainer className="pt-14 pb-24 sm:pt-20 lg:pt-28 lg:pb-32">
      <StudioSectionHeading level={1} eyebrow={t("eyebrow")} title={t("title")} lead={t("lead")} />
      <div className="mt-16 lg:mt-24">
        {/* A keresési paraméterek (előválasztott referencia) csak kliensoldalon olvashatók. */}
        <Suspense>
          <StudioContactForm
            email={studioConfig.contact.email}
            formEndpoint={studioConfig.contact.formEndpoint}
            projects={getPublishedStudioProjects().map((p) => ({ slug: p.slug, title: p.title }))}
            services={getStudioServices().map((s) => ({ id: s.id, title: s.title[current] }))}
            websiteTypes={studioWebsiteTypes.map((id) => ({ id, label: tType(id) }))}
          />
        </Suspense>
      </div>
    </StudioContainer>
  );
}
