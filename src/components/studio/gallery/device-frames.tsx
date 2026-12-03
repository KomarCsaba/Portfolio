import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Visszafogott böngészőkeret: vékony felső sáv három ponttal és opcionális címmel.
 * Szándékosan nem utánoz konkrét böngészőt – a figyelem a weboldalon marad.
 */
export function BrowserFrame({ children, label, className }: { children: ReactNode; label?: string; className?: string }) {
  return (
    <div className={cn("overflow-hidden border border-line bg-canvas", className)}>
      <div className="flex h-8 items-center gap-1.5 border-b border-line bg-surface px-3" aria-hidden>
        <span className="size-2 rounded-full bg-line-strong" />
        <span className="size-2 rounded-full bg-line-strong" />
        <span className="size-2 rounded-full bg-line-strong" />
        {/* Díszítő címsáv: CSS-tartalomként jelenik meg, így nem kerül a kattintható keret hozzáférhető nevébe. */}
        {label && <span data-label={label} className="ml-3 truncate font-mono text-[0.6875rem] text-muted before:content-[attr(data-label)]" />}
      </div>
      {children}
    </div>
  );
}

/** Visszafogott telefonkeret: lekerekített, vékony szegély, kijelzőarányú tartalom. */
export function PhoneFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-[1.75rem] border border-line-strong bg-canvas p-1.5", className)}>
      <div className="overflow-hidden rounded-[1.375rem] border border-line">{children}</div>
    </div>
  );
}
