import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowRight, Mail } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/types/content";
import { siteConfig } from "@/config/site";
import { getDevelopers } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Avatar } from "@/components/ui/avatar";
import { Reveal } from "@/components/ui/reveal";
import { DeveloperLinks } from "@/components/developers/developer-links";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return buildMetadata({
    locale,
    path: "/contact",
    title: t("contactTitle"),
    description: t("contactDescription"),
  });
}

const topics = ["jobs", "business", "projects"] as const;

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("contactPage");
  const developers = getDevelopers();

  return (
    <Container className="pt-16 sm:pt-24">
      <SectionHeading as="h1" eyebrow={t("eyebrow")} title={t("title")} lead={t("lead")} />

      {siteConfig.contactEmail && (
        <a
          href={`mailto:${siteConfig.contactEmail}`}
          className="group mt-12 inline-flex items-center gap-3 text-2xl font-medium text-fg sm:text-4xl"
        >
          <Mail aria-hidden className="size-6 text-accent sm:size-8" />
          <span className="link-underline">{siteConfig.contactEmail}</span>
        </a>
      )}

      <div className="mt-20 grid gap-16 lg:grid-cols-12 lg:gap-10">
        <section aria-labelledby="topics-title" className="lg:col-span-6">
          <h2 id="topics-title" className="eyebrow mb-6">
            {t("topicsTitle")}
          </h2>
          <ol className="border-t border-line">
            {topics.map((key, i) => (
              <li key={key} className="flex gap-6 border-b border-line py-6">
                <span className="pt-1 font-mono text-xs text-subtle">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-lg font-medium">{t(`topics.${key}.title`)}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{t(`topics.${key}.body`)}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="reach-title" className="lg:col-span-5 lg:col-start-8">
          <h2 id="reach-title" className="eyebrow mb-6">
            {t("reachTitle")}
          </h2>
          <div className="space-y-4">
            {developers.map((d, i) => (
              <Reveal key={d.id} delay={i * 0.06}>
                <div className="rounded-lg border border-line bg-surface p-6">
                  <div className="flex items-center gap-4">
                    <Avatar name={d.name[locale]} src={d.avatar} size={48} />
                    <div>
                      <h3 className="font-medium">{d.name[locale]}</h3>
                      {d.headline && <p className="text-sm text-muted">{d.headline[locale]}</p>}
                    </div>
                  </div>
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-4">
                    <DeveloperLinks developer={d} />
                    <Link
                      href={`/developers/${d.slug}`}
                      className="group inline-flex items-center gap-2 text-sm font-medium text-fg"
                    >
                      {t("profile")}
                      <span className="sr-only">: {d.name[locale]}</span>
                      <ArrowRight aria-hidden className="size-4 text-accent transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      </div>
    </Container>
  );
}
