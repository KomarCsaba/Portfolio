import { useTranslations } from "next-intl";
import type { Project } from "@/types/content";
import { getDeveloperById } from "@/lib/content";
import { StatusBadge } from "@/components/ui/status-badge";
import { cn } from "@/lib/utils";

/** A projektekhez rendelt fejlesztők keresztneve, a tartalomfájl sorrendjében. */
export function contributorNames(project: Project): string[] {
  return project.contributors
    .map((c) => getDeveloperById(c.developerId)?.firstName)
    .filter((n): n is string => Boolean(n));
}

/** Kategória · állapot · fejlesztők egy sorban. */
export function ProjectMeta({ project, className }: { project: Project; className?: string }) {
  const tc = useTranslations("category");
  const names = contributorNames(project);
  return (
    <div className={cn("flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[0.75rem] text-subtle", className)}>
      <span>{tc(project.category[0])}</span>
      <span aria-hidden className="h-3 w-px bg-line-strong" />
      <StatusBadge status={project.status} />
      {names.length > 0 && (
        <>
          <span aria-hidden className="h-3 w-px bg-line-strong" />
          <span>{names.join(" & ")}</span>
        </>
      )}
    </div>
  );
}
