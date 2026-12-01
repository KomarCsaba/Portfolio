import { technologyLabel } from "@/config/technologies";
import { cn } from "@/lib/utils";

/** Technológiák tömör, pontokkal elválasztott felsorolása. */
export function TechList({ ids, className, limit }: { ids: string[]; className?: string; limit?: number }) {
  if (ids.length === 0) return null;
  const shown = limit ? ids.slice(0, limit) : ids;
  const rest = ids.length - shown.length;
  return (
    <ul className={cn("flex flex-wrap gap-x-3 gap-y-1 font-mono text-[0.8125rem] text-subtle", className)}>
      {shown.map((id, i) => (
        <li key={id} className="flex items-center gap-3">
          {i > 0 && <span aria-hidden className="size-[3px] rounded-full bg-line-strong" />}
          {technologyLabel(id)}
        </li>
      ))}
      {rest > 0 && (
        <li className="flex items-center gap-3">
          <span aria-hidden className="size-[3px] rounded-full bg-line-strong" />+{rest}
        </li>
      )}
    </ul>
  );
}
