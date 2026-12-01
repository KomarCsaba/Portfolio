import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/container";
import { LinkButton } from "@/components/ui/button";

export default function NotFound() {
  const t = useTranslations("notFound");
  return (
    <Container className="flex min-h-[60vh] flex-col justify-center py-24">
      <p className="eyebrow mb-4">{t("eyebrow")}</p>
      <h1 className="text-4xl font-semibold sm:text-6xl">{t("title")}</h1>
      <p className="prose-body mt-5 max-w-md">{t("body")}</p>
      <div className="mt-10">
        <LinkButton href="/" variant="secondary">
          {t("home")}
        </LinkButton>
      </div>
    </Container>
  );
}
