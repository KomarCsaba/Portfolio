import Image from "next/image";
import type { Locale, Project } from "@/types/content";
import { cn } from "@/lib/utils";
import { TerminalPanel } from "./terminal-panel";

/**
 * Projekt-előnézet. Sorrend: borítókép → valódi terminálkimenet → tipográfiai
 * helyőrző (amíg nincs nyilvános képernyőkép).
 */
export function ProjectMedia({
  project,
  locale,
  priority = false,
  sizes = "(min-width: 1200px) 1100px, 100vw",
  className,
  terminalLines = 22,
  placeholderLabel,
}: {
  project: Project;
  locale: Locale;
  priority?: boolean;
  sizes?: string;
  className?: string;
  terminalLines?: number;
  placeholderLabel?: string;
}) {
  if (project.coverImage) {
    const img = project.coverImage;
    return (
      <div className={cn("overflow-hidden rounded-lg border border-line bg-surface", className)}>
        <Image
          src={img.src}
          width={img.width}
          height={img.height}
          alt={img.alt[locale]}
          sizes={sizes}
          loading={priority ? "eager" : undefined}
          fetchPriority={priority ? "high" : undefined}
          className="h-auto w-full transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.015]"
        />
      </div>
    );
  }

  if (project.terminalSample) {
    return (
      <TerminalPanel
        command={project.terminalSample.command}
        output={project.terminalSample.output}
        maxLines={terminalLines}
        label={project.terminalSample.caption[locale]}
        title={project.slug}
        className={className}
      />
    );
  }

  return (
    <div
      className={cn(
        "texture-dots relative flex aspect-[16/10] items-end overflow-hidden rounded-lg border border-line bg-surface p-6 sm:p-8",
        className,
      )}
    >
      <span
        aria-hidden
        className="absolute top-6 right-6 font-mono text-[0.75rem] uppercase tracking-[0.08em] text-subtle sm:top-8 sm:right-8"
      >
        {placeholderLabel}
      </span>
      <span className="text-4xl font-semibold tracking-tight text-fg/90 sm:text-6xl">{project.title}</span>
    </div>
  );
}
