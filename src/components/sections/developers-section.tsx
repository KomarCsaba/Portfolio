import { getTranslations } from "next-intl/server";
import { getDevelopers } from "@/lib/content";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { DeveloperIntro } from "@/components/developers/developer-intro";

export async function DevelopersSection() {
  const t = await getTranslations("developersSection");
  const developers = getDevelopers();

  return (
    <section aria-labelledby="team-title" className="py-24 sm:py-32">
      <Container>
        <SectionHeading id="team-title" eyebrow={t("eyebrow")} title={t("title")} lead={t("lead")} />
        <div className="mt-16 grid gap-16 md:grid-cols-2 md:gap-12">
          {developers.map((developer, i) => (
            <Reveal key={developer.id} delay={i * 0.08} className="h-full">
              <DeveloperIntro developer={developer} index={i} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
