import { cn } from "@/lib/utils";

/**
 * Valódi terminálkimenet statikus megjelenítése (gépelési animáció nélkül).
 * `maxLines` esetén a kimenet eleje látszik, alul elhalványítva.
 */
export function TerminalPanel({
  command,
  output,
  maxLines,
  className,
  label,
  title = "terminal",
}: {
  command: string;
  output: string;
  maxLines?: number;
  className?: string;
  label?: string;
  title?: string;
}) {
  const lines = output.split("\n");
  const truncated = maxLines !== undefined && lines.length > maxLines;
  const shown = truncated ? lines.slice(0, maxLines).join("\n") : output;

  return (
    <figure
      className={cn("relative min-w-0 overflow-hidden rounded-lg border border-line bg-[#0b0b0c] font-mono", className)}
      aria-label={label}
    >
      <div className="flex items-center gap-3 border-b border-line px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden>
          <span className="size-2 rounded-full bg-white/10" />
          <span className="size-2 rounded-full bg-white/10" />
          <span className="size-2 rounded-full bg-white/10" />
        </span>
        <span className="truncate text-[0.75rem] text-subtle">{title}</span>
      </div>
      <pre
        tabIndex={truncated ? undefined : 0}
        className={cn(
          truncated ? "overflow-hidden" : "overflow-x-auto",
          "p-4 text-[0.75rem] leading-[1.6] text-muted sm:p-5 sm:text-[0.8125rem]",
        )}
      >
        <code>
          <span className="text-subtle select-none">$ </span>
          <span className="text-fg">{command}</span>
          {"\n\n"}
          {shown}
        </code>
      </pre>
      {truncated && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0b0b0c] to-transparent"
        />
      )}
    </figure>
  );
}
