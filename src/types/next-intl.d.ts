import type messages from "@/messages/hu.json";
import type { routing } from "@/i18n/routing";

// Típusbiztos fordítási kulcsok: elírt vagy hiányzó kulcs fordítási hibát ad.
declare module "next-intl" {
  interface AppConfig {
    Locale: (typeof routing.locales)[number];
    Messages: typeof messages;
  }
}
