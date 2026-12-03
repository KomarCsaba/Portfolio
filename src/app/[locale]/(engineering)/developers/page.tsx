import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/types/content";
import { getDevelopers } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { DeveloperIntro } from "@/components/developers/developer-intro";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return buildMetadata({
    locale,
    path: "/developers",
    title: t("developersTitle"),
    description: t("developersDescription"),
  });
}

export default async function DevelopersPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("developersPage");
  const developers = getDevelopers();

  return (
    <Container className="pt-16 sm:pt-24">
      <SectionHeading as="h1" eyebrow={t("eyebrow")} title={t("title")} lead={t("lead")} />
      <div className="mt-16 grid gap-16 md:grid-cols-2 md:gap-12">
        {developers.map((developer, i) => (
          <Reveal key={developer.id} delay={i * 0.08} className="h-full">
            <DeveloperIntro developer={developer} index={i} headingLevel={2} />
          </Reveal>
        ))}
      </div>
    </Container>
  );
}
