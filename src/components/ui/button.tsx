import type { ComponentProps, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";

const base =
  "group inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-[background-color,border-color,color] duration-200";

const variants: Record<Variant, string> = {
  primary: "h-11 px-5 bg-fg text-canvas hover:bg-white",
  secondary: "h-11 px-5 border border-line-strong text-fg hover:border-white/40 hover:bg-white/[0.03]",
  ghost: "h-9 px-0 text-muted hover:text-fg",
};

export function buttonClasses(variant: Variant = "primary", className?: string) {
  return cn(base, variants[variant], className);
}

/** Belső, nyelvérzékeny link gombként. */
export function LinkButton({
  variant = "primary",
  className,
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant }) {
  return <Link className={buttonClasses(variant, className)} {...props} />;
}

/** Külső link: új lapon nyílik, ezt a képernyőolvasók számára is jelezzük. */
export function ExternalLink({
  href,
  children,
  className,
  variant,
  srHint,
  showIcon = true,
  download,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  variant?: Variant;
  srHint?: string;
  showIcon?: boolean;
  download?: boolean;
}) {
  return (
    <a
      href={href}
      target={download ? undefined : "_blank"}
      rel={download ? undefined : "noopener noreferrer"}
      download={download || undefined}
      className={variant ? buttonClasses(variant, className) : cn("group inline-flex items-center gap-1.5", className)}
    >
      {children}
      {srHint && <span className="sr-only"> {srHint}</span>}
      {showIcon && (
        <ArrowUpRight
          aria-hidden
          className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      )}
    </a>
  );
}
