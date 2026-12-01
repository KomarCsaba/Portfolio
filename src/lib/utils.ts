import { clsx, type ClassValue } from "clsx";
import type { Locale, Localized } from "@/types/content";

export function cn(...inputs: ClassValue[]): string {
  return clsx(inputs);
}

/** Lokalizált érték kiolvasása az aktuális nyelven. */
export function pick<T>(value: Localized<T>, locale: Locale): T {
  return value[locale];
}

export function formatMonthYear(isoDate: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === "hu" ? "hu-HU" : "en-GB", {
    year: "numeric",
    month: "long",
  }).format(new Date(isoDate));
}

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0]?.toUpperCase())
    .slice(0, 2)
    .join("");
}
