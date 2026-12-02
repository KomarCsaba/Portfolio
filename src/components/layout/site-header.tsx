"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Menu, X } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { LocaleSwitcher } from "./locale-switcher";

const allNavItems = [
  { href: "/projects", key: "projects" },
  { href: "/studio", key: "studio" },
  { href: "/developers", key: "developers" },
  { href: "/#about", key: "about" },
  { href: "/contact", key: "contact" },
] as const;

/**
 * A fejlesztői portfólió fejléce. A Web Studio linkje csak akkor jelenik meg, ha a
 * szerveroldali konfiguráció engedi (showStudio) – a studioConfig kliensen nem olvasható.
 */
export function SiteHeader({ showStudio = false }: { showStudio?: boolean }) {
  const navItems = allNavItems.filter((item) => item.key !== "studio" || showStudio);
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Görgetéskor finom alsó keret jelenik meg a fejlécen.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Útvonalváltáskor a mobilmenü bezárul. (Renderelés közbeni állapotigazítás.)
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  // Nyitott mobilmenünél: Escape bezár, a háttér nem görgethető.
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

  const isActive = (href: string) => !href.includes("#") && (pathname === href || pathname.startsWith(`${href}/`));

  return (
    <>
    <header
      className={cn(
        "sticky top-0 z-40 border-b transition-[background-color,border-color] duration-300",
        open ? "border-line bg-canvas" : scrolled ? "border-line bg-canvas/90 backdrop-blur-md" : "border-transparent bg-canvas/0",
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-[1200px] items-center justify-between px-5 sm:px-8">
        <Link href="/" className="font-mono text-[0.9375rem] font-medium tracking-tight text-fg" aria-label={`${siteConfig.shortName} – ${t("home")}`}>
          {siteConfig.name}
        </Link>

        <nav aria-label={t("primary")} className="hidden md:block">
          <ul className="flex items-center gap-8">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative py-2 text-sm transition-colors",
                      active ? "text-fg" : "text-muted hover:text-fg",
                    )}
                  >
                    {t(item.key)}
                    {active && <span aria-hidden className="absolute inset-x-0 -bottom-[17px] h-px bg-accent" />}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-4">
          <LocaleSwitcher />
          <button
            ref={toggleRef}
            type="button"
            className="-mr-2 inline-flex size-10 items-center justify-center rounded-md text-fg md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? t("closeMenu") : t("openMenu")}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </div>
      </div>
    </header>

      {/* A mobilmenü a fejlécen kívül van: a backdrop-filter a fixed elemek pozicionálását a fejléchez kötné. */}
      {open && (
          <nav
            id="mobile-nav"
            aria-label={t("primary")}
            className="fixed inset-x-0 top-16 bottom-0 z-40 animate-[fade_0.2s_ease-out] overflow-y-auto border-t border-line bg-canvas md:hidden"
          >
            <ul className="flex flex-col px-5 pt-6">
              {navItems.map((item, i) => (
                <li
                  key={item.key}
                  className="animate-enter border-b border-line"
                  style={{ animationDelay: `${40 * i}ms` }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className="flex items-center justify-between py-5 text-2xl font-medium tracking-tight text-fg"
                  >
                    {t(item.key)}
                    <span className="font-mono text-xs text-subtle">0{i + 1}</span>
                  </Link>
                </li>
              ))}
            </ul>
        </nav>
      )}
    </>
  );
}
