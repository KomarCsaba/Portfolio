import type { ComponentProps, ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

/** A Studio szélesebb, editorial rácsa (1320 px). */
export function StudioContainer({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12", className)}>{children}</div>;
}

type Variant = "solid" | "outline";

/** Belső link Studio-gombként (szögletes, finom átmenettel). */
export function StudioButtonLink({
  variant = "solid",
  className,
  children,
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant }) {
  return (
    <Link data-variant={variant} className={cn("studio-button group", className)} {...props}>
      {children}
      <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
    </Link>
  );
}

/** Külső link Studio-gombként: új lapon nyílik, a képernyőolvasók számára jelezve. */
export function StudioExternalButton({
  href,
  children,
  srHint,
  variant = "solid",
  className,
}: {
  href: string;
  children: ReactNode;
  srHint: string;
  variant?: Variant;
  className?: string;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" data-variant={variant} className={cn("studio-button group", className)}>
      {children}
      <span className="sr-only"> {srHint}</span>
      <ArrowUpRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </a>
  );
}

/**
 * Számozott szakaszfejléc: „01 — Szolgáltatások”, alatta nagy editorial címsor.
 * Aszimmetrikus elrendezés: asztali nézetben a jelölő a bal, a cím a jobb oszlopban.
 */
export function StudioSectionHeading({
  index,
  eyebrow,
  title,
  lead,
  id,
  className,
  level = 2,
}: {
  index?: number;
  eyebrow: string;
  title: string;
  lead?: string;
  id?: string;
  className?: string;
  level?: 1 | 2;
}) {
  const Heading = level === 1 ? "h1" : "h2";
  return (
    <div className={cn("grid gap-6 border-t border-line pt-6 lg:grid-cols-12 lg:gap-10", className)}>
      <p className="studio-eyebrow lg:col-span-3">
        {index !== undefined && <span className="mr-3 text-fg">{String(index).padStart(2, "0")}</span>}
        {eyebrow}
      </p>
      <div className="lg:col-span-9">
        <Heading id={id} className="studio-display text-[2.5rem] text-fg sm:text-6xl lg:text-7xl">
          {title}
        </Heading>
        {lead && <p className="studio-lead mt-6 max-w-2xl">{lead}</p>}
      </div>
    </div>
  );
}
