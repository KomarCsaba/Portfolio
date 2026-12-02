import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import type { Locale } from "@/types/content";
import { getDeveloperBySlug, getDevelopers, getProjectsByDeveloper } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/container";
import { Avatar } from "@/components/ui/avatar";
import { TechList } from "@/components/ui/tech-list";
import { Reveal } from "@/components/ui/reveal";
import { DeveloperLinks } from "@/components/developers/developer-links";
import { ProjectMeta } from "@/components/projects/project-meta";

type Props = { params: Promise<{ locale: Locale; slug: string }> };

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => getDevelopers().map((d) => ({ locale, slug: d.slug })));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const developer = getDeveloperBySlug(slug);
  if (!developer) return {};
  const t = await getTranslations({ locale, namespace: "meta" });
  const name = developer.name[locale];
  return buildMetadata({
    locale,
    path: `/developers/${slug}`,
    title: developer.headline ? `${name} – ${developer.headline[locale]}` : name,
    description: developer.summary?.[locale] ?? t("developersDescription"),
  });
}

export default async function DeveloperPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const developer = getDeveloperBySlug(slug);
  if (!developer) notFound();

  const t = await getTranslations("profile");
  const tContact = await getTranslations("contactCta");
  const name = developer.name[locale];
  const projects = getProjectsByDeveloper(developer.id);
  const interests = developer.interests[locale];
  const techGroups = [
    { label: t("languages"), ids: developer.languages },
    { label: t("frameworks"), ids: developer.frameworks },
    { label: t("tools"), ids: developer.tools },
  ].filter((g) => g.ids.length > 0);

  // Csak a kitöltött szakaszok jelennek meg.
  const sections: { id: string; title: string; content: ReactNode }[] = [];
  const about = developer.bio?.[locale] ?? (developer.summary ? [developer.summary[locale]] : []);
  if (about.length > 0) {
    sections.push({
      id: "about",
      title: t("about"),
      content: (
        <div className="space-y-5">
          {about.map((p, i) => (
            <p key={i} className={i === 0 ? "text-xl leading-relaxed text-fg" : "prose-body"}>
              {p}
            </p>
          ))}
        </div>
      ),
    });
  }
  if (interests.length > 0) {
    sections.push({
      id: "interests",
      title: t("interests"),
      content: (
        <ul className="flex flex-wrap gap-2">
          {interests.map((i) => (
            <li key={i} className="rounded-md border border-line px-3 py-1.5 text-sm text-muted">
              {i}
            </li>
          ))}
        </ul>
      ),
    });
  }
  if (techGroups.length > 0) {
    sections.push({
      id: "skills",
      title: t("skills"),
      content: (
        <dl className="divide-y divide-line border-y border-line">
          {techGroups.map((g) => (
            <div key={g.label} className="grid gap-2 py-4 sm:grid-cols-[14rem_minmax(0,1fr)]">
              <dt className="eyebrow pt-0.5">{g.label}</dt>
              <dd>
                <TechList ids={g.ids} className="text-[0.875rem] text-fg" />
              </dd>
            </div>
          ))}
        </dl>
      ),
    });
  }
  if (developer.experience.length > 0) {
    sections.push({
      id: "experience",
      title: t("experience"),
      content: (
        <ol className="divide-y divide-line border-y border-line">
          {developer.experience.map((e) => (
            <li key={`${e.organization}-${e.period}`} className="grid gap-1 py-5 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-6">
              <span className="font-mono text-xs text-subtle sm:pt-1">{e.period}</span>
              <div>
                <p className="font-medium text-fg">{e.role[locale]}</p>
                <p className="text-sm text-muted">{e.organization}</p>
                {e.summary && <p className="mt-2 text-[0.9375rem] text-muted">{e.summary[locale]}</p>}
              </div>
            </li>
          ))}
        </ol>
      ),
    });
  }
  if (developer.education.length > 0) {
    sections.push({
      id: "education",
      title: t("education"),
      content: (
        <ol className="divide-y divide-line border-y border-line">
          {developer.education.map((e) => (
            <li key={`${e.institution}-${e.period}`} className="grid gap-1 py-5 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-6">
              <span className="font-mono text-xs text-subtle sm:pt-1">{e.period}</span>
              <div>
                <p className="font-medium text-fg">{e.program[locale]}</p>
                <p className="text-sm text-muted">{e.institution}</p>
              </div>
            </li>
          ))}
        </ol>
      ),
    });
  }
  if (projects.length > 0) {
    sections.push({
      id: "projects",
      title: t("projects"),
      content: (
        <ul className="divide-y divide-line border-y border-line">
          {projects.map((p) => {
            const role = p.contributors.find((c) => c.developerId === developer.id)?.role[locale];
            return (
              <li key={p.slug}>
                <Link href={`/projects/${p.slug}`} className="group block py-6">
                  <span className="flex items-center justify-between gap-4">
                    <span className="text-xl font-medium transition-colors group-hover:text-accent">{p.title}</span>
                    <ArrowRight aria-hidden className="size-4 shrink-0 text-subtle transition-transform group-hover:translate-x-1" />
                  </span>
                  <span className="mt-2 block text-[0.9375rem] text-muted">{p.shortDescription[locale]}</span>
                  <span className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
                    <ProjectMeta project={p} />
                    {role && (
                      <span className="font-mono text-[0.75rem] text-subtle">
                        {t("role")}: {role}
                      </span>
                    )}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      ),
    });
  }

  const sparse = about.length === 0 && techGroups.length === 0 && projects.length === 0;

  return (
    <Container className="pt-12 sm:pt-16">
      <Link href="/developers" className="group inline-flex items-center gap-2 text-sm text-muted hover:text-fg">
        <ArrowLeft aria-hidden className="size-4 transition-transform group-hover:-translate-x-0.5" />
        {t("back")}
      </Link>

      <header className="animate-rise mt-10 flex flex-col gap-8 border-b border-line pb-12 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end">
          <Avatar name={name} src={developer.avatar} size={112} />
          <div>
            <h1 className="text-5xl leading-none font-semibold tracking-[-0.035em] sm:text-6xl">{name}</h1>
            {developer.headline && <p className="mt-3 text-lg text-muted">{developer.headline[locale]}</p>}
          </div>
        </div>
        <DeveloperLinks developer={developer} className="sm:justify-end" />
      </header>

      {sparse && <p className="mt-12 max-w-xl border-l border-accent/60 pl-4 text-muted">{t("inProgress")}</p>}

      {sections.map((s) => (
        <section key={s.id} aria-labelledby={`${s.id}-title`} className="border-b border-line py-12 sm:py-16">
          <div className="grid gap-6 md:grid-cols-12 md:gap-10">
            <h2 id={`${s.id}-title`} className="eyebrow md:col-span-4 md:pt-1.5">
              {s.title}
            </h2>
            <Reveal className="min-w-0 md:col-span-8">{s.content}</Reveal>
          </div>
        </section>
      ))}

      <section aria-labelledby="profile-contact" className="py-12 sm:py-16">
        <div className="grid gap-6 md:grid-cols-12 md:gap-10">
          <h2 id="profile-contact" className="eyebrow md:col-span-4 md:pt-1.5">
            {t("contact")}
          </h2>
          <div className="md:col-span-8">
            <p className="prose-body max-w-lg">{tContact("lead")}</p>
            <Link href="/contact" className="group mt-6 inline-flex items-center gap-2 text-sm font-medium text-fg">
              {tContact("cta")}
              <ArrowRight aria-hidden className="size-4 text-accent transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </Container>
  );
}
