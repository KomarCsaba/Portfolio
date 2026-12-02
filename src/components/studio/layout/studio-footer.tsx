import { getTranslations } from "next-intl/server";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { studioConfig } from "@/config/studio";
import { StudioContainer } from "@/components/studio/ui/primitives";

/** A Studio lábléce: márka, Studio-navigáció és átjárás a fejlesztői portfólióhoz. */
export async function StudioFooter() {
  const t = await getTranslations("studio.footer");
  const nav = await getTranslations("studio.nav");
  const links = [
    ["/studio", "home"],
    ["/studio/work", "work"],
    ...(studioConfig.servicesEnabled ? ([["/studio/services", "services"]] as const) : []),
    ["/studio/contact", "contact"],
  ] as const;

  return (
    <footer className="border-t border-line">
      <StudioContainer className="grid gap-12 py-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-mono text-[0.9375rem] font-medium text-fg">
            {studioConfig.brand.name}
            <span className="text-muted"> / {studioConfig.brand.suffix}</span>
          </p>
          <p className="mt-4 max-w-sm text-[0.9375rem] leading-relaxed text-muted">{t("tagline")}</p>
        </div>
        <nav aria-label={t("navigation")} className="lg:col-span-3 lg:col-start-7">
          <p className="studio-eyebrow mb-5">{t("navigation")}</p>
          <ul className="space-y-3 text-[0.9375rem]">
            {links.map(([href, key]) => (
              <li key={key}>
                <Link href={href} className="studio-link text-fg">
                  {nav(key)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="lg:col-span-3">
          <p className="studio-eyebrow mb-5">{nav("engineering")}</p>
          <p className="text-[0.9375rem] leading-relaxed text-muted">{t("engineering")}</p>
          <Link href="/" className="group mt-4 inline-flex items-center gap-1 text-[0.9375rem] text-fg">
            <span className="studio-link">{nav("engineering")}</span>
            <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </StudioContainer>
      <StudioContainer className="border-t border-line py-6 text-xs text-muted">
        <p>{t("rights", { year: new Date().getFullYear(), name: studioConfig.brand.fullName })}</p>
      </StudioContainer>
    </footer>
  );
}
