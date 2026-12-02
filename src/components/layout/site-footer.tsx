import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { siteConfig } from "@/config/site";
import { studioConfig } from "@/config/studio";
import { getDevelopers } from "@/lib/content";
import { Container } from "@/components/ui/container";
import { ExternalLink } from "@/components/ui/button";

export async function SiteFooter() {
  const t = await getTranslations("footer");
  const nav = await getTranslations("nav");
  const links = await getTranslations("links");
  const developers = getDevelopers().filter((d) => d.githubUrl);

  return (
    <footer className="mt-32 border-t border-line">
      <Container className="grid gap-12 py-14 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <p className="font-mono text-[0.9375rem] font-medium text-fg">{siteConfig.name}</p>
          <p className="mt-3 max-w-xs text-sm text-muted">{t("tagline")}</p>
        </div>
        <nav aria-label={t("navigation")}>
          <p className="eyebrow mb-4">{t("navigation")}</p>
          <ul className="space-y-2.5 text-sm">
            {(
              [
                ["/projects", "projects"],
                ...(studioConfig.showInNavigation ? ([["/studio", "studio"]] as const) : []),
                ["/developers", "developers"],
                ["/#about", "about"],
                ["/contact", "contact"],
              ] as const
            ).map(([href, key]) => (
              <li key={key}>
                <Link href={href} className="text-muted transition-colors hover:text-fg">
                  {nav(key)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        {developers.length > 0 && (
          <div>
            <p className="eyebrow mb-4">{t("elsewhere")}</p>
            <ul className="space-y-2.5 text-sm">
              {developers.map((d) => (
                <li key={d.id}>
                  <ExternalLink
                    href={d.githubUrl!}
                    srHint={links("external")}
                    className="text-muted transition-colors hover:text-fg"
                  >
                    {links("github")} · {d.firstName}
                  </ExternalLink>
                </li>
              ))}
            </ul>
          </div>
        )}
      </Container>
      <Container className="flex flex-col gap-2 border-t border-line py-6 text-xs text-subtle sm:flex-row sm:justify-between">
        <p>{t("rights", { year: new Date().getFullYear(), name: siteConfig.shortName })}</p>
      </Container>
    </footer>
  );
}
