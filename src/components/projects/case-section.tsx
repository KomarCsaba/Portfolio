import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

/**
 * Esettanulmány-szakasz: bal oldalon a ragadós (sticky) cím,
 * jobb oldalon a tartalom. Mobilon egymás alá kerülnek.
 */
export function CaseSection({
  id,
  index,
  title,
  children,
  mono = false,
  className,
  wide,
}: {
  id: string;
  index: number;
  title: string;
  children: ReactNode;
  mono?: boolean;
  className?: string;
  /** Teljes szélességű tartalom a szakasz alján (pl. diagram). */
  wide?: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn("border-t border-line py-14 sm:py-20", className)}>
      <div className="grid gap-8 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-24">
            <p className="font-mono text-xs text-subtle">
              {mono ? "# " : ""}
              {String(index).padStart(2, "0")}
            </p>
            <h2 id={`${id}-title`} className={cn("mt-2 text-2xl font-semibold sm:text-3xl", mono && "font-mono tracking-tight")}>
              {title}
            </h2>
          </div>
        </div>
        <Reveal className="min-w-0 md:col-span-8">{children}</Reveal>
      </div>
      {wide && <Reveal className="mt-12">{wide}</Reveal>}
    </section>
  );
}
