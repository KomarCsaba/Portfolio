import { getTranslations } from "next-intl/server";
import { studioConfig } from "@/config/studio";
import { StudioButtonLink, StudioContainer } from "@/components/studio/ui/primitives";
import { HeroGeometry } from "@/components/studio/ui/hero-geometry";

/**
 * A Studio nyitószakasza: tipográfia-központú, referenciaképek nélkül is teljes értékű.
 * A címsor sorai maszkolt, csak transformot használó CSS-animációval lépnek be (LCP-barát,
 * JavaScript nélkül is látható). A „Munkáink” gomb csak publikált referenciák esetén jelenik meg.
 */
export async function StudioHero({ hasWork }: { hasWork: boolean }) {
  const t = await getTranslations("studio.hero");
  const facts = t.raw("facts") as string[];
  // A címsor két sorra bomlik a vessző/szóköz mentén a kiegyensúlyozott tördeléshez.
  const words = t("title").split(" ");
  const half = Math.ceil(words.length / 2);
  const lines = [words.slice(0, half).join(" "), words.slice(half).join(" ")];

  return (
    <section aria-labelledby="studio-hero-title" className="relative overflow-hidden">
      <HeroGeometry className="pointer-events-none absolute top-0 right-0 hidden h-full w-[46%] lg:block" />
      <StudioContainer className="relative pt-14 pb-20 sm:pt-20 lg:pt-28 lg:pb-32">
        <p className="studio-eyebrow animate-enter">
          {studioConfig.brand.fullName} — {t("eyebrow")}
        </p>
        <h1
          id="studio-hero-title"
          className="studio-display mt-8 max-w-[11ch] text-[3.5rem] text-fg sm:text-[5.5rem] lg:mt-12 lg:text-[8.5rem]"
        >
          {lines.map((line, i) => (
            <span key={i} className="block overflow-hidden pb-[0.08em]">
              {/* A szóköz a felolvasott címhez kell (a sorok blokkszintű elemek). */}
              {i > 0 && " "}
              <span className="studio-line-in block" style={{ animationDelay: `${80 + i * 110}ms` }}>
                {i === 1 ? <em className="italic">{line}</em> : line}
              </span>
            </span>
          ))}
        </h1>

        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12">
          <div className="animate-enter [animation-delay:320ms] lg:col-span-6">
            <p className="studio-lead max-w-xl">{t("lead")}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <StudioButtonLink href="/studio/contact">{t("contactCta")}</StudioButtonLink>
              {hasWork ? (
                <StudioButtonLink href="/studio/work" variant="outline">
                  {t("workCta")}
                </StudioButtonLink>
              ) : studioConfig.servicesEnabled ? (
                <StudioButtonLink href="/studio/services" variant="outline">
                  {t("servicesCta")}
                </StudioButtonLink>
              ) : null}
            </div>
          </div>
          <ul className="animate-enter relative self-end border-t border-line bg-canvas [animation-delay:420ms] lg:col-span-4 lg:col-start-9">
            {facts.map((fact, i) => (
              <li key={fact} className="flex items-baseline gap-4 border-b border-line py-3.5 text-[0.9375rem] text-fg">
                <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
                {fact}
              </li>
            ))}
          </ul>
        </div>
      </StudioContainer>
    </section>
  );
}
