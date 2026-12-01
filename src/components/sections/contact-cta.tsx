import { getTranslations } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { LinkButton } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

export async function ContactCta() {
  const t = await getTranslations("contactCta");
  return (
    <section aria-labelledby="cta-title" className="pt-8">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-lg border border-line bg-surface px-6 py-16 sm:px-14 sm:py-20">
            <div aria-hidden className="texture-dots absolute inset-y-0 right-0 w-1/2 opacity-60 [mask-image:linear-gradient(to_left,black,transparent)]" />
            <div className="relative grid gap-10 md:grid-cols-12 md:items-end">
              <div className="md:col-span-8">
                <p className="eyebrow mb-4">{t("eyebrow")}</p>
                <h2 id="cta-title" className="text-4xl font-semibold sm:text-5xl">
                  {t("title")}
                </h2>
                <p className="prose-body mt-5 max-w-lg">{t("lead")}</p>
              </div>
              <div className="md:col-span-4 md:text-right">
                <LinkButton href="/contact">
                  {t("cta")}
                  <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
                </LinkButton>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
