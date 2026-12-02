import { useTranslations } from "next-intl";
import { StudioButtonLink, StudioContainer } from "@/components/studio/ui/primitives";

/** A Studio 404-oldala: nem létező, vázlat vagy archivált referencia, ismeretlen útvonal. */
export default function StudioNotFound() {
  const t = useTranslations("studio.notFound");
  return (
    <StudioContainer className="flex min-h-[60vh] flex-col justify-center py-24">
      <p className="studio-eyebrow">{t("eyebrow")}</p>
      <h1 className="studio-display mt-6 max-w-[16ch] text-5xl text-fg sm:text-7xl">{t("title")}</h1>
      <p className="studio-lead mt-6 max-w-md">{t("body")}</p>
      <div className="mt-10">
        <StudioButtonLink href="/studio" variant="outline">
          {t("back")}
        </StudioButtonLink>
      </div>
    </StudioContainer>
  );
}
