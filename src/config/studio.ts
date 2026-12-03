import { siteConfig } from "@/config/site";

/**
 * A Web Studio központi publikálási és márkabeállításai.
 *
 * Minden kapcsoló alapértéke itt módosítható; a környezeti változók (build időben)
 * felülírják, így például egy előnézeti deploy elrejtheti a Studiót kódmódosítás
 * nélkül. A változás új builddel és deployjal lép életbe.
 *
 *   STUDIO_ENABLED=false        a Studio útvonalai 404-et adnak, a linkek eltűnnek
 *   STUDIO_SHOW_IN_NAV=false    a Studio elkészült, de a fő navigációban nem jelenik meg
 *   STUDIO_SHOW_ON_HOME=false   a fejlesztői főoldal Studio-belépője rejtve marad
 *   STUDIO_INDEXABLE=false      noindex, és a Studio kimarad a sitemapből
 *   STUDIO_CONTACT_EMAIL        üzleti e-mail-cím(ek), vesszővel elválasztva (alapból mindkét fejlesztő címe)
 *   STUDIO_FORM_ENDPOINT        űrlapkezelő szolgáltatás HTTPS-végpontja (opcionális)
 *   GMAIL_USER, GMAIL_APP_PASSWORD   megadásukkal az űrlap a saját /api/studio-brief végponton
 *                               keresztül, Gmail SMTP-vel küld (lásd: src/app/api/studio-brief/route.ts)
 *   STUDIO_MAIL_TO              a küldött űrlapok címzettjei (alapból mindkét fejlesztő)
 *
 * A fejlesztői (Engineering) portfólió működése nem függ ezektől a beállításoktól.
 */
function flag(name: string, fallback: boolean): boolean {
  const value = process.env[name];
  if (value === undefined || value === "") return fallback;
  return value === "1" || value.toLowerCase() === "true";
}

function optional(name: string): string | undefined {
  const value = process.env[name]?.trim();
  return value ? value : undefined;
}

const enabled = flag("STUDIO_ENABLED", true);

/** A Studio-megkeresések címzettjei: mindkét fejlesztő (a mailto-levél mindkettőjüknek szól). */
const defaultStudioRecipients = ["komar.csaba05@gmail.com", "herr.milan.boldi@gmail.com"];

/** Az űrlapról küldött levelek címzettjei. */
export const studioMailRecipients = (optional("STUDIO_MAIL_TO")?.split(",") ?? defaultStudioRecipients)
  .map((address) => address.trim())
  .filter(Boolean);

export const studioConfig = {
  /** A márkanév két része: „csaba+milán / studio”. Végleges névnél csak ezt kell átírni. */
  brand: {
    name: siteConfig.name,
    suffix: "studio",
    /** Teljes megnevezés szöveges környezetben (címek, Open Graph). */
    fullName: `${siteConfig.name} / studio`,
  },
  /** A Studio egésze (útvonalak, linkek, sitemap). */
  enabled,
  /** Link a fejlesztői portfólió fő navigációjában. */
  showInNavigation: enabled && flag("STUDIO_SHOW_IN_NAV", true),
  /** Belépő szakasz a fejlesztői főoldalon. */
  showOnEngineeringHome: enabled && flag("STUDIO_SHOW_ON_HOME", true),
  /** Keresőmotoros indexelés és sitemap. */
  indexable: enabled && flag("STUDIO_INDEXABLE", true),
  /** A szolgáltatási oldal és a szolgáltatásbemutató. */
  servicesEnabled: enabled && flag("STUDIO_SERVICES_ENABLED", true),
  contact: {
    /**
     * Üzleti e-mail-cím. Amíg nincs megadva, a kapcsolat oldal nem kínál küldést,
     * csak a projektleírás helyi összeállítását és másolását.
     */
    email: optional("STUDIO_CONTACT_EMAIL") ?? siteConfig.contactEmail ?? defaultStudioRecipients.join(","),
    /**
     * Űrlapkezelő szolgáltatás végpontja (pl. saját API vagy külső űrlapkezelő).
     * Megadásakor az űrlap ide küldi az adatokat – csak az adatkezelés tisztázása után állítsd be.
     * Ha a Gmail-küldés be van állítva (GMAIL_USER + GMAIL_APP_PASSWORD), a saját /api/studio-brief végpont az alap.
     */
    formEndpoint:
      optional("STUDIO_FORM_ENDPOINT") ??
      (optional("GMAIL_USER") && optional("GMAIL_APP_PASSWORD") ? "/api/studio-brief" : undefined),
  },
} as const;
