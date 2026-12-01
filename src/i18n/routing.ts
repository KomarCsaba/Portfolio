import { defineRouting } from "next-intl/routing";
import { locales } from "@/types/content";

/**
 * Nyelvi útválasztás: minden oldal /hu/... és /en/... alatt érhető el.
 * A gyökér (/) a böngésző nyelve alapján irányít át.
 */
export const routing = defineRouting({
  locales,
  defaultLocale: "hu",
  localePrefix: "always",
});
