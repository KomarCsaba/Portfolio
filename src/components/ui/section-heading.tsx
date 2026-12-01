import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Szakaszcím: mono felirat (eyebrow), nagy címsor és opcionális bevezető. */
export function SectionHeading({
  eyebrow,
  title,
  lead,
  id,
  as: Tag = "h2",
  className,
  aside,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  id?: string;
  as?: "h1" | "h2";
  className?: string;
  aside?: ReactNode;
}) {
  return (
    <div className={cn("flex flex-col gap-6 md:flex-row md:items-end md:justify-between", className)}>
      <div className="max-w-2xl">
        {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
        <Tag
          id={id}
          className={cn(
            "font-semibold text-fg",
            Tag === "h1" ? "text-[2.5rem] leading-[1.05] sm:text-6xl" : "text-3xl leading-[1.1] sm:text-[2.75rem]",
          )}
        >
          {title}
        </Tag>
        {lead && <p className="prose-body mt-5 max-w-xl">{lead}</p>}
      </div>
      {aside && <div className="shrink-0">{aside}</div>}
    </div>
  );
}
