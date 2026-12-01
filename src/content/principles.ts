import type { Localized } from "@/types/content";

/**
 * A főoldal „Mérnöki szemlélet” szakasza. Minden alapelvhez egy konkrét,
 * a forráskódban ellenőrizhető megoldás tartozik, projekt-hivatkozással.
 */
export interface Principle {
  id: string;
  title: Localized;
  body: Localized;
  evidence: { projectSlug: string; text: Localized };
}

export const principles: Principle[] = [
  {
    id: "architecture",
    title: { hu: "Karbantartható architektúra", en: "Maintainable architecture" },
    body: {
      hu: "Rétegek egyértelmű felelősséggel, hogy egy új funkció mindig ugyanazt az utat járja be.",
      en: "Layers with clear responsibilities, so every new feature follows the same path.",
    },
    evidence: {
      projectSlug: "stockflow",
      text: {
        hu: "Controller → Service → Repository; az üzleti logika a webes rétegtől függetlenül tesztelhető.",
        en: "Controller → Service → Repository; business logic is testable independently of the web layer.",
      },
    },
  },
  {
    id: "business-logic",
    title: { hu: "Megbízható üzleti logika", en: "Reliable business logic" },
    body: {
      hu: "Az üzleti szabályok explicit állapotokban és átmenetekben élnek, nem szétszórt feltételekben.",
      en: "Business rules live in explicit states and transitions, not scattered conditionals.",
    },
    evidence: {
      projectSlug: "stockflow",
      text: {
        hu: "Rendelési állapotgép; nem engedett átmenetre 409 invalid_transition a válasz.",
        en: "An order state machine; disallowed transitions return 409 invalid_transition.",
      },
    },
  },
  {
    id: "consistency",
    title: { hu: "Adatkonzisztencia", en: "Data consistency" },
    body: {
      hu: "A legfontosabb invariánsokat az adatbázis is őrzi, nem csak az alkalmazás.",
      en: "The key invariants are guarded by the database too, not only the application.",
    },
    evidence: {
      projectSlug: "stockflow",
      text: {
        hu: "CHECK-feltétel a túlfoglalás ellen, triggerrel védett, csak bővíthető készletnapló, SELECT … FOR UPDATE zárolási sorrend.",
        en: "A CHECK constraint against over-reservation, a trigger-protected append-only journal, and a fixed SELECT … FOR UPDATE lock order.",
      },
    },
  },
  {
    id: "testing",
    title: { hu: "Automatizált tesztelés", en: "Automated testing" },
    body: {
      hu: "A kritikus esetekre – párhuzamosság, határértékek, hibás bemenet – célzott tesztek futnak minden változtatásnál.",
      en: "Targeted tests for the critical cases – concurrency, boundaries, malformed input – run on every change.",
    },
    evidence: {
      projectSlug: "logscope",
      text: {
        hu: "120 000 bejegyzéses skálázási teszt, rotáció, csonkolás és UTC-dátumhatárok; GitHub Actions minden pushnál.",
        en: "A 120,000-entry scale test, rotation, truncation and UTC date boundaries; GitHub Actions on every push.",
      },
    },
  },
  {
    id: "performance",
    title: { hu: "Teljesítmény", en: "Performance" },
    body: {
      hu: "Mérünk, mielőtt optimalizálunk, és a mérés módszerét is leírjuk, hogy megismételhető legyen.",
      en: "We measure before optimising, and document the method so the measurement can be repeated.",
    },
    evidence: {
      projectSlug: "logscope",
      text: {
        hu: "Streamelt feldolgozás SQLite-aggregációval és reprodukálható benchmark-szkript dokumentált eredménnyel.",
        en: "Streaming processing with SQLite aggregation and a reproducible benchmark script with documented results.",
      },
    },
  },
  {
    id: "ux",
    title: { hu: "Felhasználóközpontú megjelenés", en: "User-centred interfaces" },
    body: {
      hu: "A felület a munkafolyamatot követi: a felhasználó azt látja, amit éppen megtehet.",
      en: "The interface follows the workflow: users see what they can actually do next.",
    },
    evidence: {
      projectSlug: "stockflow",
      text: {
        hu: "A rendelés részleteinél az API a megengedett műveleteket is visszaadja; a CSV magyar Excelben is helyesen nyílik.",
        en: "The order detail API returns the allowed actions; CSV exports open correctly in Hungarian Excel.",
      },
    },
  },
];
