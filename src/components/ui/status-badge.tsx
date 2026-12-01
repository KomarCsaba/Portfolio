import { useTranslations } from "next-intl";
import type { ProjectStatus } from "@/types/content";
import { cn } from "@/lib/utils";

const dot: Record<ProjectStatus, string> = {
  completed: "bg-ok",
  maintained: "bg-ok",
  "in-development": "bg-accent",
  archived: "bg-subtle",
};

export function StatusBadge({ status, className }: { status: ProjectStatus; className?: string }) {
  const t = useTranslations("status");
  return (
    <span className={cn("inline-flex items-center gap-2 font-mono text-[0.75rem] text-muted", className)}>
      <span aria-hidden className={cn("size-1.5 rounded-full", dot[status])} />
      {t(status)}
    </span>
  );
}
