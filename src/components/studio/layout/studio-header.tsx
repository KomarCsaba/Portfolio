"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { LocaleSwitcher } from "@/components/layout/locale-switcher";
import { cn } from "@/lib/utils";

const items = [
  { href: "/studio", key: "home" },
  { href: "/studio/work", key: "work" },
  { href: "/studio/services", key: "services" },
  { href: "/studio/contact", key: "contact" },
] as const;

/**
 * A Studio saját, egyszerűbb fejléce. A „Fejlesztői portfólió” link mindig elérhető,
 * így a látogató bármikor visszatérhet az Engineering felületre.
 */
export function StudioHeader({
  brandName,
  brandSuffix,
  showServices = true,
}: {
  brandName: string;
  brandSuffix: string;
  showServices?: boolean;
}) {
  const t = useTranslations("studio.nav");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const navItems = items.filter((item) => item.key !== "services" || showServices);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Útvonalváltáskor a mobilmenü bezárul.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open]);

  const isActive = (href: string) => (href === "/studio" ? pathname === href : pathname === href || pathname.startsWith(`${href}/`));

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 border-b transition-[background-color,border-color] duration-300",
          open || scrolled ? "border-line bg-canvas/95 backdrop-blur-md" : "border-transparent bg-canvas/0",
        )}
      >
        <div className="mx-auto flex h-16 w-full max-w-[1320px] items-center justify-between gap-6 px-5 sm:px-8 lg:h-20">
          <Link
            href="/studio"
            className="font-mono text-[0.9375rem] font-medium tracking-tight text-fg"
            aria-label={`${brandName} / ${brandSuffix} – ${t("brandHome")}`}
          >
            {brandName}
            <span className="text-muted"> / {brandSuffix}</span>
          </Link>

          <nav aria-label={t("primary")} className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {navItems.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.key}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "relative py-2 text-[0.9375rem] transition-colors",
                        active ? "text-fg" : "text-muted hover:text-fg",
                      )}
                    >
                      {t(item.key)}
                      {active && <span aria-hidden className="absolute inset-x-0 -bottom-0.5 h-px bg-fg" />}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-5">
            <Link
              href="/"
              className="group hidden items-center gap-1 text-[0.875rem] text-muted transition-colors hover:text-fg lg:inline-flex"
            >
              {t("engineering")}
              <ArrowUpRight aria-hidden className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <LocaleSwitcher />
            <button
              ref={toggleRef}
              type="button"
              className="-mr-2 inline-flex size-11 items-center justify-center text-fg lg:hidden"
              aria-expanded={open}
              aria-controls="studio-mobile-nav"
              aria-label={open ? t("closeMenu") : t("openMenu")}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
            </button>
          </div>
        </div>
      </header>

      {open && (
        <nav
          id="studio-mobile-nav"
          aria-label={t("primary")}
          className="fixed inset-x-0 top-16 bottom-0 z-40 animate-[fade_0.2s_ease-out] overflow-y-auto border-t border-line bg-canvas lg:hidden"
        >
          <ul className="flex flex-col px-5 pt-4 sm:px-8">
            {navItems.map((item, i) => (
              <li key={item.key} className="animate-enter border-b border-line" style={{ animationDelay: `${40 * i}ms` }}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="flex items-baseline justify-between py-5"
                >
                  <span className="studio-display text-[2.5rem] text-fg">{t(item.key)}</span>
                  <span className="font-mono text-xs text-muted">0{i + 1}</span>
                </Link>
              </li>
            ))}
            <li className="animate-enter pt-8" style={{ animationDelay: `${40 * navItems.length}ms` }}>
              <Link href="/" onClick={() => setOpen(false)} className="inline-flex items-center gap-1.5 text-base text-muted">
                {t("engineering")}
                <ArrowUpRight aria-hidden className="size-4" />
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </>
  );
}
