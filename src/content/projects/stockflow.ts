import type { Project } from "@/types/content";

/**
 * StockFlow – forrás: https://github.com/KomarCsaba/StockFlow (README, migrációk, tesztek).
 * Minden állítás a repositoryban dokumentált, ellenőrizhető megoldásra épül.
 */
const stockflow: Project = {
  id: "stockflow",
  slug: "stockflow",
  title: "StockFlow",
  shortDescription: {
    hu: "Webalapú készlet- és rendeléskezelő ERP kis- és középvállalkozásoknak, PostgreSQL-tranzakciókra épülő Perl backenddel.",
    en: "A web-based inventory and order management ERP for small and mid-sized businesses, with a Perl backend built on PostgreSQL transactions.",
  },
  description: {
    hu: "A StockFlow belső vállalatirányítási felület: termékek, több raktár készlete, vevői rendelések és üzleti partnerek központi kezelése. A teljes üzleti logika Perlben, PostgreSQL-tranzakciókra építve készült; a Next.js kizárólag a felhasználói felületért felel. A projekt fókusza az, hogy a készletadatok párhuzamos műveletek mellett is mindig konzisztensek maradjanak.",
    en: "StockFlow is an internal operations tool for managing products, stock across multiple warehouses, customer orders and business partners. All business logic lives in Perl on top of PostgreSQL transactions; Next.js is responsible for the user interface only. The focus of the project is keeping inventory data consistent, even under concurrent operations.",
  },
  category: ["full-stack", "business", "backend"],
  technologies: [
    "perl",
    "mojolicious",
    "postgresql",
    "sql",
    "nextjs",
    "typescript",
    "tailwind",
    "docker",
    "playwright",
    "test2",
    "github-actions",
  ],
  status: "completed",
  featured: true,
  order: 1,
  contributors: [
    {
      developerId: "csaba",
      role: { hu: "Fejlesztő", en: "Developer" },
    },
  ],
  githubUrl: "https://github.com/KomarCsaba/StockFlow",
  coverImage: {
    src: "/projects/stockflow/dashboard.png",
    width: 1440,
    height: 900,
    alt: {
      hu: "A StockFlow dashboardja: bevétel, készletérték, nyitott rendelések, napi bevételi grafikon és alacsony készletű termékek listája",
      en: "StockFlow dashboard showing revenue, stock value, open orders, a daily revenue chart and a list of low-stock products",
    },
  },
  screenshots: [
    {
      src: "/projects/stockflow/dashboard.png",
      width: 1440,
      height: 900,
      alt: {
        hu: "Dashboard KPI-okkal, napi bevétellel és alacsony készlettel",
        en: "Dashboard with KPIs, daily revenue and low stock",
      },
      caption: {
        hu: "Dashboard – KPI-ok, napi bevétel 7/30/90 napra, alacsony készlet és rendszerállapot.",
        en: "Dashboard – KPIs, daily revenue for 7/30/90 days, low stock and system health.",
      },
    },
    {
      src: "/projects/stockflow/orders.png",
      width: 1440,
      height: 900,
      alt: { hu: "Rendelések listája állapotszűrőkkel", en: "Order list with status filters" },
      caption: {
        hu: "Rendelések – keresés, állapot- és raktárszűrés, állapotonkénti darabszám.",
        en: "Orders – search, status and warehouse filters, counts per status.",
      },
    },
    {
      src: "/projects/stockflow/order-detail.png",
      width: 1440,
      height: 900,
      alt: {
        hu: "Teljesített rendelés részletei tételekkel és előzményekkel",
        en: "Fulfilled order detail with line items and history",
      },
      caption: {
        hu: "Rendelés részletei – tételek, foglalások, állapotelőzmények és a megengedett műveletek.",
        en: "Order detail – line items, reservations, state history and the allowed actions.",
      },
    },
    {
      src: "/projects/stockflow/warehouses.png",
      width: 1440,
      height: 900,
      alt: { hu: "Raktárak készlet- és értékösszesítővel", en: "Warehouses with stock and value totals" },
      caption: {
        hu: "Raktárak – fizikai, foglalt és szabad készlet raktáranként.",
        en: "Warehouses – on-hand, reserved and available stock per warehouse.",
      },
    },
    {
      src: "/projects/stockflow/reports.png",
      width: 1440,
      height: 900,
      alt: { hu: "Értékesítési és készletkimutatások", en: "Sales and inventory reports" },
      caption: {
        hu: "Kimutatások – időszakos értékesítés, összevetés az előző időszakkal, CSV-export.",
        en: "Reports – sales by period, comparison with the previous period, CSV export.",
      },
    },
  ],
  problem: {
    hu: "Egy kis- vagy középvállalkozás készlete több raktárban, több munkatárs kezében mozog egyszerre. Ha két rendelés ugyanazt a szabad készletet foglalja le, ha egy hibás bevételezést utólag átírnak, vagy ha egy rendelést kétszer teljesítenek, a nyilvántartás csendben eltér a valóságtól – és ez csak a leltárnál derül ki.",
    en: "In a small or mid-sized business, stock moves across several warehouses and through several people at once. If two orders reserve the same available stock, if a wrong goods receipt is silently edited, or if an order is fulfilled twice, the records quietly drift from reality – and nobody notices until the next stocktake.",
  },
  solution: {
    hu: "A StockFlow a szabályokat két szinten is kikényszeríti. A Perl service-réteg minden írást egy tranzakcióban, determinisztikus zárolási sorrendben végez, az adatbázis pedig CHECK-feltételekkel, triggerekkel és részleges egyedi indexekkel maga is őrzi a legfontosabb invariánsokat. A készletnapló csak bővíthető, a rendelések állapotgépen haladnak végig, és minden módosítás auditnaplóba kerül.",
    en: "StockFlow enforces its rules on two levels. The Perl service layer performs every write inside one transaction with a deterministic lock order, while the database itself guards the key invariants with CHECK constraints, triggers and partial unique indexes. The stock journal is append-only, orders move through an explicit state machine, and every change is written to an audit log.",
  },
  architecture: {
    summary: {
      hu: "A böngésző csak a Next.js-sel beszél; az /api/* kéréseket a Next.js továbbítja a Mojolicious API-nak, így a session cookie first-party marad. Az API rétegzett: a Controller fogadja a kérést, a Service tartalmazza az üzleti szabályokat, a Repository paraméterezett SQL-t futtat ORM nélkül.",
      en: "The browser only talks to Next.js; /api/* requests are proxied to the Mojolicious API, which keeps the session cookie first-party. The API is layered: the Controller handles HTTP, the Service holds the business rules, and the Repository runs parameterised SQL without an ORM.",
    },
    diagram: {
      nodes: [
        { id: "browser", label: "Browser", detail: { hu: "Felhasználói felület", en: "User interface" } },
        { id: "next", label: "Next.js", detail: { hu: "UI, /api proxy", en: "UI, /api proxy" } },
        {
          id: "api",
          label: "Mojolicious API",
          detail: { hu: "Controller → Service → Repository", en: "Controller → Service → Repository" },
          emphasis: true,
        },
        { id: "db", label: "PostgreSQL", detail: { hu: "Tranzakciók, invariánsok", en: "Transactions, invariants" } },
      ],
      edgeLabels: ["HTTPS", "/api/*", "SQL"],
    },
    points: {
      hu: [
        "Session: aláírt, HttpOnly, SameSite=Lax cookie, Argon2id jelszó-hash, visszavonható sessionök a users.session_version oszlopon keresztül.",
        "CSRF: minden állapotmódosító kérés sessionhöz kötött tokent küld X-CSRF-Token fejlécben; belépéskor a token rotálódik.",
        "Jogosultság: viewer < staff < admin szerepkörök; az útvonalak minimális szerepkörét a backend rögzíti, a frontend csak a felületet igazítja.",
        "Egységes hibaformátum minden API-válaszban, üzleti hibakódokkal (pl. 409 invalid_transition, 422 validation_failed).",
      ],
      en: [
        "Sessions: signed, HttpOnly, SameSite=Lax cookie, Argon2id password hashing, and revocable sessions through users.session_version.",
        "CSRF: every state-changing request sends a session-bound token in the X-CSRF-Token header; the token rotates on login.",
        "Authorisation: viewer < staff < admin roles; minimum roles per route are defined in the backend, the frontend only adapts the UI.",
        "A single error format for every API response, with business error codes such as 409 invalid_transition and 422 validation_failed.",
      ],
    },
  },
  database: {
    summary: {
      hu: "A séma sima SQL-migrációkból épül fel; minden migráció saját tranzakcióban fut, advisory lock védi a párhuzamos futtatástól. A pénzösszegek NUMERIC(14,2) típusúak, és a JSON-ban stringként utaznak, így soha nem mennek át lebegőpontos kerekítésen.",
      en: "The schema is built from plain SQL migrations; each migration runs in its own transaction, protected by an advisory lock against concurrent runs. Money is stored as NUMERIC(14,2) and travels as strings in JSON, so it never goes through floating-point rounding.",
    },
    tables: [
      { name: "stock_balances", purpose: { hu: "Fizikai és foglalt készlet termékenként és raktáranként", en: "On-hand and reserved stock per product and warehouse" } },
      { name: "stock_movements", purpose: { hu: "Fizikai készletmozgások, módosíthatatlan napló", en: "Physical stock movements, an immutable journal" } },
      { name: "stock_reservations", purpose: { hu: "Rendelésekhez tartozó készletfoglalások", en: "Stock reservations linked to orders" } },
      { name: "sales_orders", purpose: { hu: "Vevői rendelések állapotgéppel", en: "Customer orders with a state machine" } },
      { name: "sales_order_items", purpose: { hu: "Rendelési tételek, generált sorösszeggel", en: "Order lines with a generated line total" } },
      { name: "audit_events", purpose: { hu: "Felhasználói és üzleti események naplója", en: "Log of user and business events" } },
      { name: "products · partners · warehouses", purpose: { hu: "Törzsadatok archiválással", en: "Master data with archiving" } },
      { name: "users", purpose: { hu: "Felhasználók, szerepkörök, session-verzió", en: "Users, roles and session version" } },
    ],
    constraints: {
      hu: [
        "CHECK (quantity_reserved <= quantity_on_hand): nem lehet túlfoglalni, és a készlet nem mehet negatívba.",
        "A stock_movements táblán UPDATE és DELETE triggerrel tiltva; hibát külön, az eredetire hivatkozó korrekciós mozgás javít.",
        "A mozgás előjele a típushoz kötött; az áthelyezés két lába közös transfer_group azonosítót kap.",
        "Rendelési tételenként legfeljebb egy aktív foglalás (részleges egyedi index).",
        "A tételsor összege generált oszlop (quantity * unit_price).",
      ],
      en: [
        "CHECK (quantity_reserved <= quantity_on_hand): stock cannot be over-reserved or go negative.",
        "UPDATE and DELETE on stock_movements are blocked by a trigger; mistakes are fixed by a separate correction movement that references the original.",
        "The sign of a movement is tied to its type; both legs of a transfer share a transfer_group id.",
        "At most one active reservation per order line (partial unique index).",
        "The line total is a generated column (quantity * unit_price).",
      ],
    },
  },
  features: [
    {
      title: { hu: "Termék- és partnerkezelés", en: "Products and partners" },
      description: {
        hu: "Kereshető, szűrhető, rendezhető törzsadatok archiválással. Hivatkozott termék cikkszáma rögzül, magyar adószám-formátum ellenőrzése a partnereknél.",
        en: "Searchable, filterable, sortable master data with archiving. Once referenced, a product's SKU is locked; partners get Hungarian tax-number validation.",
      },
    },
    {
      title: { hu: "Többraktáras készletkezelés", en: "Multi-warehouse inventory" },
      description: {
        hu: "Bevételezés több tétellel, raktárközi áthelyezés kizárólag szabad készletből, mozgásnapló és korrekciós tételek.",
        en: "Multi-line goods receipts, inter-warehouse transfers from available stock only, a movement journal and correction entries.",
      },
    },
    {
      title: { hu: "Rendelési állapotgép és készletfoglalás", en: "Order state machine and reservations" },
      description: {
        hu: "Piszkozat → visszaigazolt → teljesítés alatt → teljesített. Visszaigazoláskor minden tétel lefoglalódik – egyben vagy egyáltalán nem.",
        en: "Draft → confirmed → in fulfilment → fulfilled. On confirmation every line is reserved – all at once or not at all.",
      },
    },
    {
      title: { hu: "Jogosultságkezelés és audit", en: "Roles and auditing" },
      description: {
        hu: "Három szerepkör backendoldali ellenőrzéssel, visszavonható sessionök, és auditnapló a régi és az új értékkel.",
        en: "Three roles enforced on the backend, revocable sessions, and an audit log with old and new values.",
      },
    },
    {
      title: { hu: "Dashboard és kimutatások", en: "Dashboard and reports" },
      description: {
        hu: "KPI-ok, napi bevétel budapesti naptári napokra bontva, összevetés az előző időszakkal, készletérték raktáranként és kategóriánként.",
        en: "KPIs, daily revenue bucketed by Budapest calendar days, comparison with the previous period, stock value by warehouse and category.",
      },
    },
    {
      title: { hu: "CSV-export", en: "CSV export" },
      description: {
        hu: "BOM-os, pontosvesszővel tagolt UTF-8, amely magyar Excelben is jól nyílik, képletinjekció elleni védelemmel.",
        en: "Semicolon-separated UTF-8 with BOM that opens cleanly in Hungarian Excel, with protection against formula injection.",
      },
    },
    {
      title: { hu: "Egy paranccsal indítható környezet", en: "One-command environment" },
      description: {
        hu: "A docker compose up --build elindítja a PostgreSQL-t, a Perl API-t és a Next.js felületet, lefuttatja a migrációkat, és üres adatbázisba demóadatot tölt.",
        en: "docker compose up --build starts PostgreSQL, the Perl API and the Next.js UI, runs migrations and seeds demo data into an empty database.",
      },
    },
  ],
  technicalChallenges: [
    {
      title: { hu: "Két rendelés, ugyanaz a készlet", en: "Two orders, the same stock" },
      problem: {
        hu: "Ha két munkatárs egyszerre igazol vissza két rendelést, amelyek együtt több készletet kérnek, mint amennyi szabad, naiv megvalósításnál mindkettő sikerülhet.",
        en: "If two people confirm two orders at the same time that together need more stock than is available, a naive implementation lets both succeed.",
      },
      solution: {
        hu: "Minden művelet ugyanabban a sorrendben zárol: előbb a rendelés sorát, majd az érintett készletsorokat (termék, raktár) sorrendben, SELECT … FOR UPDATE-tel. Így a második tranzakció megvárja az elsőt, és insufficient_stock hibát kap, holtpont pedig nem alakulhat ki.",
        en: "Every operation locks in the same order: first the order row, then the affected stock rows sorted by (product, warehouse), using SELECT … FOR UPDATE. The second transaction waits for the first and receives insufficient_stock, and deadlocks cannot occur.",
      },
    },
    {
      title: { hu: "Javítható, de nem átírható napló", en: "A journal you can correct but not rewrite" },
      problem: {
        hu: "A hibás bevételezést javítani kell, de a készletnapló utólagos módosítása eltüntetné a nyomot, és megbontaná a naplóösszeg és a fizikai készlet egyezését.",
        en: "A wrong goods receipt must be fixable, but editing the journal afterwards would erase the trail and break the match between the journal sum and physical stock.",
      },
      solution: {
        hu: "A stock_movements táblát adatbázis-trigger védi a módosítástól és törléstől. A javítás egy új, az eredetire hivatkozó korrekciós mozgás, amely nem lehet nagyobb a még korrigálható mennyiségnél.",
        en: "A database trigger protects stock_movements from updates and deletes. A fix is a new correction movement that references the original and cannot exceed the quantity still correctable.",
      },
    },
    {
      title: { hu: "Pénz lebegőpontos hiba nélkül", en: "Money without floating-point errors" },
      problem: {
        hu: "A bevételi kimutatások és rendelési végösszegek nem térhetnek el fillérekkel attól függően, hol és milyen sorrendben adódnak össze.",
        en: "Revenue reports and order totals must not drift by fractions depending on where and in what order they are summed.",
      },
      solution: {
        hu: "Az összegeket mindenhol az adatbázis NUMERIC típusa vagy Math::BigFloat számolja, a JSON-ban stringként utaznak, a rendelés végösszegét pedig az adatbázis számolja a tételekből.",
        en: "Totals are calculated with PostgreSQL NUMERIC or Math::BigFloat everywhere, travel as strings in JSON, and order totals are computed by the database from the line items.",
      },
    },
    {
      title: { hu: "Biztonságos CSV egy táblázatkezelőben", en: "Safe CSV inside a spreadsheet" },
      problem: {
        hu: "Egy termék- vagy partnernév, amely =, +, - vagy @ karakterrel kezdődik, megnyitáskor képletként futhat le a táblázatkezelőben.",
        en: "A product or partner name starting with =, +, - or @ can be executed as a formula when the file is opened in a spreadsheet.",
      },
      solution: {
        hu: "Típusos oszlopok (a szám oszlop csak tiszta decimális számot fogad), minden szöveges cella idézőjelben, és aposztróf az érintett cellák elé – a teljes szélességű és vezérlőkarakteres változatokat is beleértve.",
        en: "Typed columns (numeric columns accept clean decimals only), every text cell quoted, and an apostrophe prefix on affected cells – including full-width and control-character variants.",
      },
    },
  ],
  testing: {
    summary: {
      hu: "A backendtesztek valódi PostgreSQL-adatbázison futnak (Test2 + Test::Mojo), a Playwright pedig a teljes láncot teszteli böngészőből. A CI minden pull requestnél négy jobot futtat.",
      en: "Backend tests run against a real PostgreSQL database (Test2 + Test::Mojo), and Playwright exercises the full stack from the browser. CI runs four jobs on every pull request.",
    },
    items: {
      hu: [
        "Valódi párhuzamossági tesztek külön folyamatokban: két visszaigazolás 7–7 darabra 10 szabadból, kétszeri egyidejű teljesítés, egyidejű teljesítés és visszavonás. A FOR UPDATE zárolás kivételével ezek elbuknak.",
        "Raktárközi áthelyezés párhuzamosan: két folyamat egyszerre próbál 7–7 darabot áthelyezni 10 szabadból; pontosan az egyik sikerül.",
        "Végponttól végpontig: belépés és jogosultságok, termékek, a rendelés teljes életútja, áthelyezés, kimutatások és CSV-letöltés, felhasználókezelés.",
        "CI: backendtesztek PostgreSQL service konténerrel, frontend lint és build, Playwright a teljes stacken, Docker Compose füstteszt.",
        "A determinisztikus seed commit előtt ellenőrzi, hogy a készletnapló összege egyezik a fizikai készlettel, a foglalt mennyiség pedig az aktív foglalásokkal.",
      ],
      en: [
        "Real concurrency tests in separate processes: two confirmations of 7 units each from 10 available, double simultaneous fulfilment, and simultaneous fulfilment and cancellation. Remove the FOR UPDATE lock and they fail.",
        "Concurrent transfers: two processes try to move 7 units each from 10 available; exactly one succeeds.",
        "End-to-end: login and roles, products, the full order lifecycle, transfers, reports and CSV downloads, user management.",
        "CI: backend tests with a PostgreSQL service container, frontend lint and build, Playwright on the full stack, and a Docker Compose smoke test.",
        "The deterministic seed verifies before committing that the journal sum matches physical stock and reserved quantities match active reservations.",
      ],
    },
  },
  createdAt: "2026-12-01",
  updatedAt: "2026-12-01",
};

export default stockflow;
