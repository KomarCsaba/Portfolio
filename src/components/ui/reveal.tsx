"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Finom belépési animáció görgetéskor. Könnyűsúlyú megoldás (IntersectionObserver
 * + CSS-átmenet), hogy a tartalmi oldalakra ne kelljen animációs könyvtárat
 * betölteni. Csak az opacity és a transform változik, így nincs layout shift;
 * a csökkentett mozgás beállítását a globals.css kezeli.
 */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          el.dataset.visible = "";
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} data-reveal="" className={className} style={delay ? { transitionDelay: `${delay}s` } : undefined}>
      {children}
    </div>
  );
}
