import type { Project } from "@/types/content";

/**
 * Műszakiworld – forrás: https://github.com/Herrmylan/webshop (README, docs/, migrációk,
 * tesztek, commitelőzmények). A képernyőképek egy helyi, Docker Compose-zal futtatott
 * fejlesztői környezetről készültek, a backend demótermékeivel és egy mintarendeléssel
 * (2026. 12. 02.).
 *
 * Tesztszámok helyi futtatásból (2026. 12. 02.): 903 backendteszt (mvnw clean test,
 * PostgreSQL 18), 15 Playwright e2e forgatókönyv a Docker-környezet ellen.
 * A SimplePay- és a Számlázz.hu-integráció valódi szolgáltatói fiókkal még nincs kipróbálva –
 * ezt a szöveg kifejezetten jelzi, és a projekt állapota „fejlesztés alatt”.
 */
const muszakiworld: Project = {
  id: "muszakiworld",
  slug: "muszakiworld",
  title: "Műszakiworld",
  shortDescription: {
    hu: "Egyedi e-commerce platform a Műszakiworld számára: Spring Boot backend, Next.js webáruház, vendégvásárlás, SimplePay-fizetés és Számlázz.hu-számlázás. Élesítés előtt.",
    en: "A custom e-commerce platform for Műszakiworld: Spring Boot backend, Next.js storefront, guest checkout, SimplePay payments and Számlázz.hu invoicing. Pre-launch.",
  },
  description: {
    hu: "A Műszakiworld (muszakiworld.hu) műszaki termékeket értékesítő vállalkozás; a webáruháza kész webshopmotor helyett saját architektúrára épül. A Spring Boot backend kezeli a katalógust (kategóriafüggő specifikációkkal és változatokkal), a készletfoglalást, a rendelések életciklusát, a SimplePay-fizetést és a Számlázz.hu-számlázást; a Next.js frontend a vásárlói felületet – regisztráció nélküli vásárlással és rendeléskövetéssel – és az adminfelületet (termékek, CSV-import, rendeléskezelés) adja. A rendszer technikailag élesítésre előkészített: fejlesztői, teszt- és éles Docker-környezet, HTTPS, automatikus mentés, végponttól végpontig tartó tesztek. Az éles indulás előtt a fizetési és számlázási szolgáltató valódi fiókkal való kipróbálása és az ügyfél üzleti döntései vannak hátra.",
    en: "Műszakiworld (muszakiworld.hu) is a business selling technical products; its online store is built on its own architecture rather than an off-the-shelf shop engine. The Spring Boot backend handles the catalogue (with category-specific specifications and variants), stock reservation, the order lifecycle, SimplePay payments and Számlázz.hu invoicing; the Next.js frontend provides the storefront – with checkout without registration and order tracking – and the admin interface (products, CSV import, order management). The system is technically prepared for launch: development, test and production Docker environments, HTTPS, automatic backups and end-to-end tests. Before going live, the payment and invoicing providers still have to be tried with real accounts, and the client's business decisions are pending.",
  },
  category: ["e-commerce", "full-stack", "backend"],
  technologies: [
    "java",
    "spring-boot",
    "spring-security",
    "postgresql",
    "flyway",
    "sql",
    "nextjs",
    "typescript",
    "react",
    "tailwind",
    "junit",
    "playwright",
    "docker",
    "github-actions",
  ],
  status: "in-development",
  featured: true,
  order: 3,
  contributors: [
    {
      developerId: "milan",
      role: { hu: "Backend-fejlesztő", en: "Backend developer" },
      contributions: {
        hu: [
          "A Spring Boot backend rétegzett architektúrája, REST API-ja és Flyway-migrációi.",
          "Termékek rendezése, szűrése, lapozása és keresése; készlet-, kategória- és változatkezelés.",
          "Biztonságos képfeltöltés és -tárolás tranzakcióbiztos törléssel.",
          "Regisztráció, belépés, JWT-alapú szerepkör- és adminkezelés.",
          "Kosár- és rendeléskezelés pesszimista zárolással, SimplePay-fizetés.",
          "Egység- és integrációs tesztek, köztük párhuzamossági tesztek.",
        ],
        en: [
          "The layered architecture, REST API and Flyway migrations of the Spring Boot backend.",
          "Product sorting, filtering, paging and search; stock, category and variant management.",
          "Secure image upload and storage with transaction-safe deletion.",
          "Registration, login, JWT-based roles and admin management.",
          "Cart and order handling with pessimistic locking, SimplePay payments.",
          "Unit and integration tests, including concurrency tests.",
        ],
      },
    },
    {
      developerId: "csaba",
      role: { hu: "Frontend-fejlesztő", en: "Frontend developer" },
      contributions: {
        hu: [
          "A Next.js vásárlói felület: katalógus, termékoldal, kosár és pénztár.",
          "Termékkezelő adminfelület.",
          "A frontend bekötése a backend API-ba, a katalógus betöltésének optimalizálása.",
          "SimplePay mint fizetési mód a pénztárban.",
          "Docker Compose környezet és GitHub Actions CI.",
        ],
        en: [
          "The Next.js storefront: catalogue, product page, cart and checkout.",
          "Product management admin interface.",
          "Connecting the frontend to the backend API and optimising catalogue loading.",
          "SimplePay as the checkout payment method.",
          "Docker Compose environment and GitHub Actions CI.",
        ],
      },
    },
  ],
  githubUrl: "https://github.com/Herrmylan/webshop",
  coverImage: {
    src: "/projects/muszakiworld/catalog.png",
    width: 1440,
    height: 900,
    alt: {
      hu: "A Műszakiworld termékkatalógusa kategóriafüggő szűrőkkel és a backendből érkező termékekkel",
      en: "The Műszakiworld product catalogue with category-specific filters and products served by the backend",
    },
  },
  screenshots: [
    {
      src: "/projects/muszakiworld/catalog.png",
      width: 1440,
      height: 900,
      alt: { hu: "Termékkatalógus szűrőkkel", en: "Product catalogue with filters" },
      caption: {
        hu: "Katalógus – a keresés, a szűrés (márka, ár, készlet, kategóriafüggő specifikációk) és a lapozás a szerveren fut; a listaár a legolcsóbb elérhető változaté.",
        en: "Catalogue – search, filtering (brand, price, stock, category-specific specifications) and paging run on the server; the listed price is that of the cheapest available variant.",
      },
    },
    {
      src: "/projects/muszakiworld/product.png",
      width: 1440,
      height: 900,
      alt: { hu: "Termékoldal változatválasztással", en: "Product page with variant selection" },
      caption: {
        hu: "Termékoldal – változatonkénti cikkszám, ár és szabad (foglalásokkal csökkentett) készlet.",
        en: "Product page – per-variant SKU, price and available stock (net of reservations).",
      },
    },
    {
      src: "/projects/muszakiworld/checkout.png",
      width: 1440,
      height: 900,
      alt: { hu: "Pénztár szállítási és fizetési móddal", en: "Checkout with shipping and payment method" },
      caption: {
        hu: "Pénztár – vendégként is; saját kiszállítás 48 órás vállalással, bankkártya (SimplePay) vagy utánvét. Az árakat és a végösszeget a backend számolja.",
        en: "Checkout – also as a guest; own delivery with a 48-hour promise, card (SimplePay) or cash on delivery. Prices and the total are calculated by the backend.",
      },
    },
    {
      src: "/projects/muszakiworld/tracking.png",
      width: 1440,
      height: 900,
      alt: { hu: "Rendeléskövető oldal", en: "Order tracking page" },
      caption: {
        hu: "Rendeléskövetés – a vásárló egy nem kitalálható linken látja az állapotot és a vállalt kiszállítási határidőt, fizethet vagy lemondhatja a fizetetlen rendelést.",
        en: "Order tracking – via an unguessable link the customer sees the status and the promised delivery deadline, and can pay for or cancel an unpaid order.",
      },
    },
    {
      src: "/projects/muszakiworld/admin-orders.png",
      width: 1440,
      height: 900,
      alt: { hu: "Admin rendeléskezelés rendelésrészletekkel", en: "Admin order management with order details" },
      caption: {
        hu: "Admin rendeléskezelés – keresés, szűrés, rendelésrészletek fizetésekkel, számlákkal és audit naplóval. Fejlesztői környezet, demóadatokkal.",
        en: "Admin order management – search, filters and order details with payments, invoices and an audit log. Development environment with demo data.",
      },
    },
  ],
  problem: {
    hu: "Egy webáruháznál a készlet, a rendelés, a fizetés és a számlázás állapota szorosan összefügg: ha két vásárló egyszerre veszi meg az utolsó darabot, egy elhagyott fizetés tartósan leköti a készletet, egy fizetési visszajelzés kétszer érkezik vagy egy számlázási hívás bizonytalanul ér véget, az valódi pénzügyi és logisztikai hibát okoz. Kész webshopmotorral ezek a szabályok nehezen igazíthatók az üzlet saját folyamataihoz.",
    en: "In an online store, stock, orders, payments and invoicing are tightly linked: if two customers buy the last item at the same time, an abandoned payment holds stock indefinitely, a payment notification arrives twice or an invoicing call ends with an uncertain outcome, it causes real financial and logistics errors. With an off-the-shelf shop engine these rules are hard to fit to the business's own processes.",
  },
  solution: {
    hu: "Saját, rétegzett Spring Boot backend: a rendelés lejáró készletfoglalással indul, amely sikeres fizetéskor végleges levonássá válik, lejáratkor felszabadul; a fizetési értesítések aláírását a szerver ellenőrzi, és csak előre haladó, idempotens állapotváltást engednek; a számlázás outbox-mintával, egyeztetéssel fut, így kettős számla nem keletkezhet. A sémát verziózott Flyway-migrációk kezelik, a Next.js frontend szerveroldali proxyn keresztül éri el az API-t.",
    en: "A custom, layered Spring Boot backend: an order starts with an expiring stock reservation that becomes a final deduction on successful payment and is released on expiry; payment notifications have their signatures verified by the server and only allow forward, idempotent state transitions; invoicing runs through an outbox with reconciliation, so no duplicate invoice can be created. The schema is managed with versioned Flyway migrations, and the Next.js frontend reaches the API through a server-side proxy.",
  },
  architecture: {
    summary: {
      hu: "A böngésző csak a Next.js-sel beszél; az /api/backend/* kéréseket a Next.js továbbítja a Spring Boot API-nak. A backend Controller → Service → Repository rétegekre bomlik, a hitelesítés állapotmentes, JWT-alapú. Élesben egy Caddy reverse proxy zárja le a HTTPS-t; az adatbázis és a backend kívülről nem érhető el.",
      en: "The browser only talks to Next.js; /api/backend/* requests are proxied to the Spring Boot API. The backend is split into Controller → Service → Repository layers, and authentication is stateless and JWT-based. In production a Caddy reverse proxy terminates HTTPS; the database and the backend are not reachable from outside.",
    },
    diagram: {
      nodes: [
        { id: "browser", label: "Browser", detail: { hu: "Vásárlói és adminfelület", en: "Storefront and admin" } },
        { id: "next", label: "Next.js", detail: { hu: "UI, /api/backend proxy", en: "UI, /api/backend proxy" } },
        {
          id: "api",
          label: "Spring Boot API",
          detail: { hu: "Controller → Service → Repository", en: "Controller → Service → Repository" },
          emphasis: true,
        },
        { id: "db", label: "PostgreSQL", detail: { hu: "Flyway-migrációk", en: "Flyway migrations" } },
      ],
      edgeLabels: ["HTTPS", "/api/backend/*", "JPA"],
    },
    points: {
      hu: [
        "Spring Security, állapotmentes JWT (HS256); a szerepkör mindig az adatbázisból jön, a tokenverzió szerepkör-változáskor, letiltáskor és jelszócserekor érvényteleníti a régi tokeneket.",
        "Kérésszám-korlátozás a bejelentkezésen, a regisztráción, a pénztáron és a rendeléskövetésen; a JWT-kulcsot és az éles konfigurációt az alkalmazás induláskor ellenőrzi.",
        "SimplePay: az indítás nem tart nyitott tranzakciót a szolgáltatói hívás alatt; az IPN aláírás-ellenőrzött, zárolt és idempotens.",
        "Számlázz.hu: a számlafeladat a fizetéssel egy tranzakcióban jön létre (outbox), egy háttérfolyamat állítja ki újrapróbálással; bizonytalan kimenetnél egyeztetés, nem vak újrakiállítás.",
        "Vendégrendelések nem kitalálható, 256 bites követési tokennel; az adatbázisban csak a kivonata van.",
      ],
      en: [
        "Spring Security with stateless JWTs (HS256); the role always comes from the database, and a token version invalidates old tokens on role change, deactivation and password change.",
        "Rate limiting on login, registration, checkout and order tracking; the JWT key and the production configuration are validated at startup.",
        "SimplePay: payment start keeps no transaction open during the provider call; the IPN is signature-checked, locked and idempotent.",
        "Számlázz.hu: the invoice task is created in the same transaction as the payment (outbox) and issued by a background worker with retries; an uncertain outcome triggers reconciliation, never a blind re-issue.",
        "Guest orders use an unguessable 256-bit tracking token; only its hash is stored in the database.",
      ],
    },
  },
  database: {
    summary: {
      hu: "PostgreSQL 18; a sémát tizenkét verziózott Flyway-migráció építi fel, a JPA csak validál. Egy automatikus teszt minden futáskor üres adatbázisra futtatja az összes migrációt.",
      en: "PostgreSQL 18; the schema is built by twelve versioned Flyway migrations, and JPA only validates it. An automated test runs every migration against an empty database on each run.",
    },
    tables: [
      { name: "products · product_variants", purpose: { hu: "Termékek, változatok, készlet és foglalt mennyiség", en: "Products, variants, stock and reserved quantity" } },
      { name: "categories · attribute_definitions · product_attribute_values", purpose: { hu: "Kategóriahierarchia és kategóriafüggő specifikációk", en: "Category hierarchy and category-specific specifications" } },
      { name: "orders · order_items", purpose: { hu: "Rendelések állapottal, készletállapottal, követési tokennel és kiszállítási határidővel", en: "Orders with status, stock state, tracking token and delivery deadline" } },
      { name: "payments · invoices", purpose: { hu: "Fizetések és számlák (outbox, egyeztetés)", en: "Payments and invoices (outbox, reconciliation)" } },
      { name: "audit_events · product_imports", purpose: { hu: "Audit napló és CSV-importnapló", en: "Audit log and CSV import log" } },
      { name: "users · carts · shippings", purpose: { hu: "Felhasználók, kosarak, szállítási módok vállalással", en: "Users, carts, shipping methods with delivery promise" } },
    ],
    constraints: {
      hu: [
        "A foglalt mennyiség 0 és a fizikai készlet között marad (CHECK), termékeken és változatokon is.",
        "Egy rendelési tétel pontosan egy termékre vagy változatra mutat (CHECK).",
        "Egy fizetéshez legfeljebb egy számla; egyedi kereskedői tranzakció-azonosító és követésitoken-kivonat.",
        "Állapotok, szállítási módok és lemondási okok CHECK-feltétellel korlátozva.",
      ],
      en: [
        "The reserved quantity stays between 0 and the physical stock (CHECK), on products and variants alike.",
        "An order line references exactly one product or variant (CHECK).",
        "At most one invoice per payment; unique merchant transaction id and tracking token hash.",
        "Statuses, shipping methods and cancellation reasons restricted with CHECK constraints.",
      ],
    },
  },
  features: [
    {
      title: { hu: "Katalógus és szűrés", en: "Catalogue and filtering" },
      description: {
        hu: "Szerveroldali keresés, szűrés (kategória alkategóriákkal, márka, ár, készlet, specifikációk), rendezés és lapozás; egy termék csak akkor felel meg, ha ugyanaz a változata teljesíti az ár- és a készletfeltételt.",
        en: "Server-side search, filtering (category with subcategories, brand, price, stock, specifications), sorting and paging; a product only matches if the same variant meets both the price and the stock condition.",
      },
    },
    {
      title: { hu: "Kategóriafüggő specifikációk", en: "Category-specific specifications" },
      description: {
        hu: "Szöveges, szám és igen/nem típusú tulajdonságok az adminból, forráskód-módosítás nélkül; a gyerekkategóriák öröklik a szülők specifikációit.",
        en: "Text, number and yes/no attributes defined in the admin without code changes; child categories inherit their parents' specifications.",
      },
    },
    {
      title: { hu: "Készletfoglalás", en: "Stock reservation" },
      description: {
        hu: "Rendeléskor lejáró foglalás, sikeres fizetéskor végleges levonás, lejáratkor vagy lemondáskor felszabadítás – determinisztikus zárolási sorrendben, párhuzamos rendeléseknél is konzisztensen.",
        en: "An expiring reservation at order time, a final deduction on successful payment, and release on expiry or cancellation – in a deterministic locking order, consistent under concurrent orders.",
      },
    },
    {
      title: { hu: "Vendégvásárlás és rendeléskövetés", en: "Guest checkout and order tracking" },
      description: {
        hu: "Regisztráció nélküli rendelés, fizetés bankkártyával vagy utánvéttel, rendeléskövető link a vállalt kiszállítási határidővel.",
        en: "Ordering without registration, card or cash-on-delivery payment, and an order tracking link with the promised delivery deadline.",
      },
    },
    {
      title: { hu: "SimplePay és Számlázz.hu", en: "SimplePay and Számlázz.hu" },
      description: {
        hu: "Aláírás-ellenőrzött, idempotens fizetési értesítések; automatikus számlakiállítás outbox-mintával, újrapróbálással és egyeztetéssel. Valódi szolgáltatói fiókkal még nem kipróbálva.",
        en: "Signature-checked, idempotent payment notifications; automatic invoicing through an outbox with retries and reconciliation. Not yet tried with real provider accounts.",
      },
    },
    {
      title: { hu: "CSV-import és -export", en: "CSV import and export" },
      description: {
        hu: "Előnézet, soronkénti hibák, kifejezett frissítési mód; ár és készlet csak kérésre íródik felül. Excel-barát, képletinjekció ellen védett export.",
        en: "Preview, per-row errors and an explicit update mode; prices and stock are only overwritten on request. Excel-friendly export protected against formula injection.",
      },
    },
    {
      title: { hu: "Admin rendeléskezelés", en: "Admin order management" },
      description: {
        hu: "Keresés és szűrés (állapot, készletállapot, ellenőrzendő, lejárt határidő), rendelésrészletek fizetésekkel, számlákkal és audit naplóval, üzemeltetési összesítő.",
        en: "Search and filters (status, stock state, needs review, overdue), order details with payments, invoices and an audit log, and an operations summary.",
      },
    },
    {
      title: { hu: "Üzemeltetés", en: "Operations" },
      description: {
        hu: "Fejlesztői környezet egy paranccsal; külön teszt- és éles Docker-környezet HTTPS-sel, healthcheckekkel, strukturált naplózással és automatikus, visszaállítással kipróbált mentéssel.",
        en: "A one-command development environment; separate test and production Docker environments with HTTPS, health checks, structured logging and automatic backups with a tested restore.",
      },
    },
  ],
  technicalChallenges: [
    {
      title: { hu: "Az utolsó darab két vásárlónál", en: "The last item, two buyers" },
      problem: {
        hu: "Ha két rendelés egyszerre próbálja lefoglalni ugyanannak a terméknek az utolsó darabját, naiv megvalósításnál a készlet negatívba mehet, vagy holtpont alakulhat ki.",
        en: "If two orders try to reserve the last unit of the same product at the same time, a naive implementation can drive stock negative or deadlock.",
      },
      solution: {
        hu: "A foglalás egy tranzakcióban, PESSIMISTIC_WRITE zárral, rögzített sorrendben (rendelés → termékek → változatok, azonosító szerint) olvassa a sorokat; ha bármelyik tételből nincs elég, semmi nem foglalódik. Párhuzamossági tesztek valódi PostgreSQL-en ellenőrzik.",
        en: "The reservation reads rows in one transaction with PESSIMISTIC_WRITE locks in a fixed order (order → products → variants, by id); if any line is short, nothing is reserved. Concurrency tests on a real PostgreSQL database verify it.",
      },
    },
    {
      title: { hu: "Elhagyott és késő fizetések", en: "Abandoned and late payments" },
      problem: {
        hu: "Ha a vásárló nem fizet, a foglalás nem kötheti le örökre a készletet; ha a sikeres fizetés a foglalás lejárta után érkezik, nem szabad vakon levonni egy már felszabadított készletet.",
        en: "If the customer never pays, the reservation must not hold stock forever; if a successful payment arrives after the reservation has expired, stock that was already released must not be deducted blindly.",
      },
      solution: {
        hu: "Egy háttérfolyamat rendelésenként külön tranzakcióban szabadítja fel a lejárt foglalásokat; a késve vagy kétszer érkező sikeres fizetés a rendelést kézi ellenőrzésre jelöli (visszatérítés vagy kézi teljesítés), és ez az admin összesítőben is megjelenik.",
        en: "A background job releases expired reservations, one transaction per order; a late or duplicate successful payment flags the order for manual review (refund or manual fulfilment), which also shows up in the admin summary.",
      },
    },
    {
      title: { hu: "Nincs kettős számla", en: "No duplicate invoices" },
      problem: {
        hu: "Ha a számlázási hívás időtúllépéssel ér véget, nem tudni, elkészült-e a számla; egy egyszerű újrapróbálás kettős számlát okozhat.",
        en: "If an invoicing call times out, it is unknown whether the invoice was created; a plain retry could produce a duplicate invoice.",
      },
      solution: {
        hu: "Minden számla egyedi külső azonosítót kap; bizonytalan kimenet után a rendszer előbb lekérdezi a szolgáltatótól, és csak egyértelmű „nem létezik” válasz után próbálja újra, egyébként ellenőrzendőként az adminhoz kerül.",
        en: "Every invoice gets a unique external id; after an uncertain outcome the system first queries the provider and only retries on a clear “does not exist” answer, otherwise it is handed to the admin for review.",
      },
    },
    {
      title: { hu: "Megbízható fizetési visszajelzés", en: "Trustworthy payment callbacks" },
      problem: {
        hu: "A SimplePay visszahívási végpontjai nyilvánosak, így bárki küldhetne hamis „sikeres fizetés” üzenetet, a valódi értesítés pedig többször vagy más sorrendben is megérkezhet.",
        en: "The SimplePay callback endpoints are public, so anyone could send a forged “payment succeeded” message, and real notifications may arrive more than once or out of order.",
      },
      solution: {
        hu: "A backend minden hívás aláírását és kereskedőjét ellenőrzi, a rendelést és a fizetést zárolja, és csak előre haladó állapotváltást enged – a második azonos értesítés hatástalan.",
        en: "The backend verifies the signature and merchant of every call, locks the order and the payment, and only allows forward state transitions – a second identical notification has no effect.",
      },
    },
  ],
  testing: {
    summary: {
      hu: "903 automatizált backendteszt (JUnit, Spring Boot Test) valódi PostgreSQL-en, és 15 Playwright végponttól végpontig tartó forgatókönyv a teljes Docker-környezet ellen, SimplePay-utánzattal. A CI minden pushnál lefuttatja a backendteszteket, a frontend lintjét, típusellenőrzését és buildjét, majd az e2e teszteket.",
      en: "903 automated backend tests (JUnit, Spring Boot Test) on a real PostgreSQL database, and 15 Playwright end-to-end scenarios against the full Docker environment with a SimplePay simulator. CI runs the backend tests, the frontend lint, type check and build, then the e2e tests on every push.",
    },
    items: {
      hu: [
        "Párhuzamossági tesztek valódi adatbázison: két rendelés ugyanarra a készletre, fizetés és lejárat versenye, kettős és késő IPN.",
        "Számlázás bizonytalan kimenettel és ismételt hívással; jogosulatlan rendelés- és számlahozzáférés; adminjog visszavonása.",
        "Flyway-migrációk üres adatbázisra futtatva és Hibernate-tel validálva.",
        "E2E: keresés, szűrés, változatválasztás, regisztráció, vendégvásárlás bankkártyával és utánvéttel, admin termékszerkesztés, CSV-import, állapotváltás, mobilnézet, backendhiba-állapot.",
      ],
      en: [
        "Concurrency tests on a real database: two orders for the same stock, payment versus expiry races, duplicate and late IPNs.",
        "Invoicing with uncertain outcomes and repeated calls; unauthorised order and invoice access; revocation of admin rights.",
        "Flyway migrations run against an empty database and validated with Hibernate.",
        "E2E: search, filtering, variant selection, registration, guest checkout with card and cash on delivery, admin product editing, CSV import, status changes, mobile view and the backend error state.",
      ],
    },
  },
  createdAt: "2026-11-08",
  updatedAt: "2026-12-02",
};

export default muszakiworld;
