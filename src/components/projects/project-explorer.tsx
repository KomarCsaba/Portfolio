"use client";

import { useId, useMemo, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { AnimatePresence, m } from "motion/react";
import { ArrowRight, Search, X } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { DeveloperId, ProjectCategory, ProjectImage, ProjectStatus } from "@/types/content";
import { cn } from "@/lib/utils";
import { MotionProvider } from "@/components/layout/motion-provider";

/** A kliensoldali listához szükséges, már lokalizált projektadatok. */
export interface ExplorerProject {
  slug: string;
  title: string;
  summary: string;
  category: ProjectCategory[];
  technologies: { id: string; label: string }[];
  status: ProjectStatus;
  featured: boolean;
  developers: { id: DeveloperId; name: string }[];
  cover?: Pick<ProjectImage, "src" | "width" | "height"> & { alt: string };
  terminalPreview?: string;
}

type FilterKey = "category" | "technology" | "developer" | "status";
type Filters = Record<FilterKey, string | null>;

const emptyFilters: Filters = { category: null, technology: null, developer: null, status: null };

export function ProjectExplorer({ projects }: { projects: ExplorerProject[] }) {
  const t = useTranslations("projectsPage");
  const tc = useTranslations("category");
  const ts = useTranslations("status");
  const searchId = useId();
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState<Filters>(emptyFilters);

  // Csak a ténylegesen előforduló értékek kerülnek a szűrők közé,
  // és egy szűrőcsoport csak akkor látszik, ha legalább két választás van.
  const groups = useMemo(() => {
    const uniq = <T,>(items: T[], key: (x: T) => string) => [...new Map(items.map((x) => [key(x), x])).values()];
    return [
      {
        key: "category" as const,
        label: t("category"),
        options: uniq(projects.flatMap((p) => p.category), (c) => c).map((c) => ({ value: c, label: tc(c) })),
      },
      {
        key: "technology" as const,
        label: t("technology"),
        options: uniq(projects.flatMap((p) => p.technologies), (x) => x.id)
          .map((x) => ({ value: x.id, label: x.label }))
          .sort((a, b) => a.label.localeCompare(b.label)),
      },
      {
        key: "developer" as const,
        label: t("developer"),
        options: uniq(projects.flatMap((p) => p.developers), (d) => d.id).map((d) => ({ value: d.id, label: d.name })),
      },
      {
        key: "status" as const,
        label: t("status"),
        options: uniq(projects.map((p) => p.status), (s) => s).map((s) => ({ value: s, label: ts(s) })),
      },
    ].filter((g) => g.options.length > 1);
  }, [projects, t, tc, ts]);

  const results = useMemo(() => {
    const q = query.trim().toLocaleLowerCase();
    return projects.filter(
      (p) =>
        (!q || p.title.toLocaleLowerCase().includes(q)) &&
        (!filters.category || p.category.includes(filters.category as ProjectCategory)) &&
        (!filters.technology || p.technologies.some((x) => x.id === filters.technology)) &&
        (!filters.developer || p.developers.some((d) => d.id === filters.developer)) &&
        (!filters.status || p.status === filters.status),
    );
  }, [projects, query, filters]);

  const active = query !== "" || Object.values(filters).some(Boolean);

  return (
    <MotionProvider>
      <div className="flex flex-col gap-6 border-y border-line py-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-xs">
            <label htmlFor={searchId} className="sr-only">
              {t("searchLabel")}
            </label>
            <Search aria-hidden className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-subtle" />
            <input
              id={searchId}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("searchPlaceholder")}
              autoComplete="off"
              className="h-10 w-full rounded-md border border-line bg-surface pr-3 pl-9 text-sm text-fg placeholder:text-subtle transition-colors hover:border-line-strong focus:border-line-strong focus:outline-none focus-visible:outline-2 focus-visible:outline-accent"
            />
          </div>
          <div className="flex items-center gap-5">
            <p role="status" aria-live="polite" className="font-mono text-xs text-subtle">
              {t("results", { count: results.length })}
            </p>
            {active && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setFilters(emptyFilters);
                }}
                className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-fg"
              >
                <X aria-hidden className="size-3.5" />
                {t("clear")}
              </button>
            )}
          </div>
        </div>

        {groups.length > 0 && (
          <div className="grid gap-4">
            {groups.map((group) => (
              <div
                key={group.key}
                role="group"
                aria-labelledby={`${searchId}-${group.key}`}
                className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-6"
              >
                <span id={`${searchId}-${group.key}`} className="eyebrow w-28 shrink-0 sm:pt-1.5">
                  {group.label}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {[{ value: null as string | null, label: t("all") }, ...group.options].map((option) => {
                    const selected = filters[group.key] === option.value;
                    return (
                      <button
                        key={option.value ?? "all"}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setFilters((f) => ({ ...f, [group.key]: option.value }))}
                        className={cn(
                          "h-8 rounded-md border px-3 text-[0.8125rem] transition-colors",
                          selected
                            ? "border-fg/70 bg-fg text-canvas"
                            : "border-line text-muted hover:border-line-strong hover:text-fg",
                        )}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <ul className="relative mt-4">
        <AnimatePresence initial={false} mode="popLayout">
          {results.map((project, i) => (
            <m.li
              key={project.slug}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="border-b border-line"
            >
              <ProjectRow project={project} priority={i === 0} />
            </m.li>
          ))}
        </AnimatePresence>
      </ul>

      {results.length === 0 && <p className="py-20 text-center text-muted">{t("empty")}</p>}
    </MotionProvider>
  );
}

function ProjectRow({ project, priority }: { project: ExplorerProject; priority?: boolean }) {
  const t = useTranslations("projectsPage");
  const tc = useTranslations("category");
  const ts = useTranslations("status");

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group grid gap-6 py-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-10"
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-md border border-line bg-surface">
        {project.cover ? (
          <Image
            src={project.cover.src}
            alt={project.cover.alt}
            fill
            sizes="(min-width: 768px) 460px, 100vw"
            loading={priority ? "eager" : undefined}
            fetchPriority={priority ? "high" : undefined}
            className="object-cover object-top transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.03]"
          />
        ) : project.terminalPreview ? (
          <pre
            aria-hidden
            className="h-full overflow-hidden bg-[#0b0b0c] p-4 font-mono text-[0.75rem] leading-[1.55] text-muted"
          >
            {project.terminalPreview}
          </pre>
        ) : (
          <div className="texture-dots flex h-full items-end justify-between p-5">
            <span className="text-2xl font-semibold text-fg/90">{project.title}</span>
            <span className="font-mono text-[0.75rem] uppercase tracking-[0.08em] text-subtle">
              {t("noScreenshot")}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-col">
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="text-2xl font-semibold transition-colors group-hover:text-accent">{project.title}</h2>
          {project.featured && (
            <span className="rounded-sm bg-accent-soft px-2 py-0.5 font-mono text-[0.75rem] text-accent uppercase tracking-[0.06em]">
              {t("featured")}
            </span>
          )}
        </div>
        <p className="mt-3 max-w-xl text-muted">{project.summary}</p>
        <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 text-sm sm:grid-cols-3">
          <div>
            <dt className="eyebrow">{t("category")}</dt>
            <dd className="mt-1 text-fg">{project.category.map((c) => tc(c)).join(", ")}</dd>
          </div>
          <div>
            <dt className="eyebrow">{t("status")}</dt>
            <dd className="mt-1 text-fg">{ts(project.status)}</dd>
          </div>
          {project.developers.length > 0 && (
            <div>
              <dt className="eyebrow">{t("developer")}</dt>
              <dd className="mt-1 text-fg">{project.developers.map((d) => d.name).join(", ")}</dd>
            </div>
          )}
        </dl>
        {project.technologies.length > 0 && (
          <p className="mt-6 font-mono text-[0.8125rem] text-subtle">
            {project.technologies.map((x) => x.label).join(" · ")}
          </p>
        )}
        <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-medium text-fg">
          <ArrowRight aria-hidden className="size-4 text-accent transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
