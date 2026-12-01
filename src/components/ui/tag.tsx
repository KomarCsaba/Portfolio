import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Tag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-sm border border-line px-2 py-0.5 font-mono text-[0.75rem] leading-5 text-muted",
        className,
      )}
    >
      {children}
    </span>
  );
}
