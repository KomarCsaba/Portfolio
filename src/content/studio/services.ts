import type { StudioService } from "@/types/studio";

/**
 * A Web Studio szolgáltatásai. Az itt felsorolt sorrend a megjelenítés sorrendje.
 *
 * Szerkesztési szabályok: üzleti nyelven írjuk le, mit kap a megrendelő; ne szerepeljen
 * ár, garantált határidő vagy nem igazolható ígéret. A kapcsolódó referenciák
 * automatikusan jelennek meg a publikált Studio-projektek `services` mezője alapján.
 */
export const studioServices: StudioService[] = [
  {
    id: "business-websites",
    title: { hu: "Egyedi vállalati weboldalak", en: "Custom business websites" },
    summary: {
      hu: "A vállalkozás arculatára és céljaira szabott weboldal, sablonok helyett egyedi tervezéssel és fejlesztéssel.",
      en: "A website shaped around your brand and goals, designed and built from scratch rather than adapted from a template.",
    },
    businessNeeds: {
      hu: [
        "Hiteles, igényes első benyomás az új ügyfelek felé.",
        "Áttekinthető bemutatása a szolgáltatásoknak és termékeknek.",
        "Egyszerű kapcsolatfelvétel az érdeklődőknek.",
      ],
      en: [
        "A credible, polished first impression for new customers.",
        "A clear presentation of your services and products.",
        "An easy way for interested visitors to get in touch.",
      ],
    },
    capabilities: {
      hu: ["Többnyelvű tartalom", "Kapcsolatfelvételi és ajánlatkérő űrlapok", "Keresőoptimalizált szerkezet", "Mobilra optimalizált megjelenés"],
      en: ["Multilingual content", "Contact and quote request forms", "Search-friendly structure", "Mobile-first layouts"],
    },
  },
  {
    id: "web-design",
    title: { hu: "Webdesign és UX/UI", en: "Web design and UX/UI" },
    summary: {
      hu: "Felhasználói utak, oldalszerkezet és vizuális rendszer tervezése, hogy a látogató gyorsan megtalálja, amit keres.",
      en: "Designing user journeys, page structure and a visual system so visitors quickly find what they are looking for.",
    },
    businessNeeds: {
      hu: [
        "A látogatók nem találják a lényeges információkat.",
        "Az arculat és a weboldal megjelenése nincs összhangban.",
        "Egységes megjelenés minden oldalon és eszközön.",
      ],
      en: [
        "Visitors struggle to find the information that matters.",
        "The website does not match the brand identity.",
        "A consistent look across every page and device.",
      ],
    },
    capabilities: {
      hu: ["Oldaltérkép és tartalmi struktúra", "Tipográfia és színrendszer", "Komponensalapú designrendszer", "Akadálymentességi szempontok"],
      en: ["Site map and content structure", "Typography and colour system", "Component-based design system", "Accessibility considerations"],
    },
  },
  {
    id: "webshops",
    title: { hu: "Webshopfejlesztés", en: "Online store development" },
    summary: {
      hu: "Egyedi webáruház a katalógustól a fizetésig, a vállalkozás saját folyamataihoz igazítva.",
      en: "A custom online store from catalogue to checkout, fitted to your own business processes.",
    },
    businessNeeds: {
      hu: [
        "Termékek online értékesítése átlátható vásárlási folyamattal.",
        "A készlet, a rendelések és a fizetések összehangolt kezelése.",
        "Olyan egyedi szabályok, amelyekhez a kész webshopmotorok nehezen igazíthatók.",
      ],
      en: [
        "Selling products online with a clear checkout flow.",
        "Coordinated handling of stock, orders and payments.",
        "Custom business rules that off-the-shelf shop engines struggle to support.",
      ],
    },
    capabilities: {
      hu: ["Termékkatalógus szűrőkkel és változatokkal", "Kosár, pénztár és online fizetés", "Rendelés- és készletkezelő adminfelület", "Számlázási és fizetési szolgáltatók bekötése"],
      en: ["Product catalogue with filters and variants", "Cart, checkout and online payment", "Order and stock management admin", "Invoicing and payment provider integrations"],
    },
  },
  {
    id: "interactive",
    title: { hu: "Interaktív webes felületek", en: "Interactive web experiences" },
    summary: {
      hu: "Webes alkalmazások, kalkulátorok, foglalási és ügyfélfelületek, amelyek valódi munkát végeznek el a felhasználó helyett.",
      en: "Web applications, calculators, booking and customer portals that do real work for your users.",
    },
    businessNeeds: {
      hu: [
        "Kézi, ismétlődő ügyintézés kiváltása online folyamattal.",
        "Ügyfeleknek szóló, bejelentkezéssel elérhető felület.",
        "Adatok áttekinthető megjelenítése és kezelése.",
      ],
      en: [
        "Replacing manual, repetitive admin with an online process.",
        "A customer-facing area behind a login.",
        "Clear presentation and management of data.",
      ],
    },
    capabilities: {
      hu: ["Űrlapok és többlépéses folyamatok", "Felhasználói fiókok és jogosultságok", "Adminfelületek és kimutatások", "Integráció meglévő rendszerekkel"],
      en: ["Forms and multi-step flows", "User accounts and permissions", "Admin interfaces and dashboards", "Integration with existing systems"],
    },
  },
  {
    id: "redesign",
    title: { hu: "Meglévő weboldalak újratervezése", en: "Website redesigns" },
    summary: {
      hu: "Elavult megjelenésű vagy nehezen kezelhető weboldal megújítása, a meglévő tartalmak és értékek megtartásával.",
      en: "Renewing a dated or hard-to-manage website while keeping the content and value it already has.",
    },
    businessNeeds: {
      hu: [
        "A weboldal már nem tükrözi a vállalkozás mai színvonalát.",
        "Lassú betöltés vagy gyenge mobilos megjelenés.",
        "A tartalmak frissítése nehézkes.",
      ],
      en: [
        "The website no longer reflects how the business works today.",
        "Slow loading or a poor mobile experience.",
        "Updating content is cumbersome.",
      ],
    },
    capabilities: {
      hu: ["A meglévő weboldal és tartalmak áttekintése", "Új vizuális irány és szerkezet", "Teljesítmény- és akadálymentességi javítások", "Tartalmak átköltöztetése"],
      en: ["Review of the current site and content", "New visual direction and structure", "Performance and accessibility improvements", "Content migration"],
    },
  },
  {
    id: "maintenance",
    title: { hu: "Technikai karbantartás", en: "Technical maintenance" },
    summary: {
      hu: "Az elkészült weboldal biztonságos és naprakész működésének támogatása: frissítések, hibajavítások, kisebb fejlesztések.",
      en: "Keeping a finished website secure and up to date: updates, fixes and smaller improvements.",
    },
    businessNeeds: {
      hu: [
        "Naprakész, biztonságos szoftverkörnyezet.",
        "Gyors segítség hiba vagy változtatási igény esetén.",
        "Új funkciók fokozatos bevezetése.",
      ],
      en: [
        "A current, secure software stack.",
        "Prompt help when something breaks or needs to change.",
        "Adding new features step by step.",
      ],
    },
    capabilities: {
      hu: ["Függőségek és keretrendszerek frissítése", "Hibajavítás és hibakeresés", "Kisebb funkcionális bővítések", "Mentés és telepítés felülvizsgálata"],
      en: ["Dependency and framework updates", "Bug fixing and troubleshooting", "Smaller feature additions", "Backup and deployment reviews"],
    },
  },
];
