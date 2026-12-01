import type { Project } from "@/types/content";

/**
 * Műszakiworld – forrás: https://github.com/Herrmylan/webshop (README, migrációk,
 * tesztek, commitelőzmények). A képernyőképek a Docker Compose-zal futtatott
 * fejlesztői környezetről készültek, a backend demóadataival.
 *
 * A számlázz.hu-integráció még fejlesztés alatt áll, ezért nem szerepel az
 * elkészült funkciók között. A 792-es tesztszám helyi futtatásból származik
 * (2026. 12. 01., mvnw test, PostgreSQL 18).
 */
const muszakiworld: Project = {
  id: "muszakiworld",
  slug: "muszakiworld",
  title: "Műszakiworld",
  shortDescription: {
    hu: "Egyedi e-commerce platform a Műszakiworld számára: Spring Boot backend, Next.js webáruház, SimplePay-fizetés. Fejlesztés alatt.",
    en: "A custom e-commerce platform for Műszakiworld: Spring Boot backend, Next.js storefront and SimplePay payments. Currently in development.",
  },
  description: {
    hu: "A Műszakiworld (muszakiworld.hu) műszaki termékeket értékesítő vállalkozás; a webáruháza kész webshopmotor helyett saját architektúrára épül. A Spring Boot backend kezeli a termékkatalógust, a változatokat és a készletet, a kosarat és a rendeléseket, a felhasználókat és a jogosultságokat, valamint a SimplePay-fizetést; a Next.js frontend a vásárlói felületet és az adminfelületet adja. A teljes környezet egyetlen Docker Compose paranccsal indul. A számlázás (számlázz.hu) fejlesztése folyamatban van.",
    en: "Műszakiworld (muszakiworld.hu) is a business selling technical products; its online store is built on its own architecture rather than an off-the-shelf shop engine. The Spring Boot backend handles the product catalogue, variants and stock, carts and orders, users and permissions, and SimplePay payments; the Next.js frontend provides the storefront and the admin interface. The whole environment starts with a single Docker Compose command. Invoicing (számlázz.hu) is still in progress.",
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
      hu: "A Műszakiworld termékkatalógusa szűrőkkel, rendezéssel és a backendből érkező termékekkel",
      en: "The Műszakiworld product catalogue with filters, sorting and products served by the backend",
    },
  },
  screenshots: [
    {
      src: "/projects/muszakiworld/catalog.png",
      width: 1440,
      height: 900,
      alt: { hu: "Termékkatalógus szűrőkkel", en: "Product catalogue with filters" },
      caption: {
        hu: "Katalógus – a keresést, a márka- és készletszűrést és a rendezést a backend végzi.",
        en: "Catalogue – search, brand and stock filters and sorting are handled by the backend.",
      },
    },
    {
      src: "/projects/muszakiworld/product.png",
      width: 1440,
      height: 900,
      alt: { hu: "Termékoldal változatválasztással", en: "Product page with variant selection" },
      caption: {
        hu: "Termékoldal – változat, cikkszám, készletinformáció és kosárba helyezés.",
        en: "Product page – variant, SKU, stock information and add to cart.",
      },
    },
    {
      src: "/projects/muszakiworld/cart.png",
      width: 1440,
      height: 900,
      alt: { hu: "Kosár összesítővel", en: "Cart with order summary" },
      caption: {
        hu: "Kosár – mennyiségmódosítás és összesítés a pénztár előtt. Fejlesztői környezet, demóadatokkal.",
        en: "Cart – quantity changes and summary before checkout. Development environment with demo data.",
      },
    },
  ],
  problem: {
    hu: "Egy webáruháznál a készlet, a rendelés és a fizetés állapota szorosan összefügg: ha két vásárló egyszerre veszi meg az utolsó darabot, vagy egy fizetés visszaigazolása hamisítható, az valódi pénzügyi és logisztikai hibát okoz. Kész webshopmotorral ezek a szabályok nehezen igazíthatók az üzlet saját folyamataihoz.",
    en: "In an online store, stock, orders and payment state are tightly linked: if two customers buy the last item at the same time, or a payment confirmation can be forged, it causes real financial and logistics errors. With an off-the-shelf shop engine these rules are hard to fit to the business's own processes.",
  },
  solution: {
    hu: "Saját, rétegzett Spring Boot backend, amelyben a rendelés létrehozása egyetlen tranzakcióban, zárolt készletsorokon fut, a fizetési visszahívások aláírását a szerver ellenőrzi, az adatbázis-sémát pedig verziózott Flyway-migrációk kezelik. A Next.js frontend egy szerveroldali proxyn keresztül éri el az API-t.",
    en: "A custom, layered Spring Boot backend in which order creation runs in a single transaction on locked stock rows, payment callbacks have their signatures verified by the server, and the database schema is managed with versioned Flyway migrations. The Next.js frontend reaches the API through a server-side proxy.",
  },
  architecture: {
    summary: {
      hu: "A böngésző csak a Next.js-sel beszél; az /api/backend/* kéréseket a Next.js továbbítja a Spring Boot API-nak. A backend Controller → Service → Repository rétegekre bomlik, a hitelesítés állapotmentes, JWT-alapú.",
      en: "The browser only talks to Next.js; /api/backend/* requests are proxied to the Spring Boot API. The backend is split into Controller → Service → Repository layers, and authentication is stateless and JWT-based.",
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
        "Spring Security, állapotmentes munkamenet; a JWT-t HS256-tal írja alá és ellenőrzi a szerver, a role claim adja a jogosultságot.",
        "Nyilvános termék- és kategórialekérdezések; a kosár és a felhasználói műveletek hitelesítést, a módosítások admin szerepkört igényelnek.",
        "SimplePay-integráció: a Return és Callback hívások hitelességét a backend aláírás-ellenőrzéssel vizsgálja.",
        "A titkok kizárólag környezeti változókból vagy verziókezelésen kívüli .env fájlból jönnek.",
      ],
      en: [
        "Spring Security with stateless sessions; JWTs are signed and verified with HS256, and the role claim determines permissions.",
        "Public product and category queries; the cart and user operations require authentication, and changes require the admin role.",
        "SimplePay integration: the backend verifies the authenticity of Return and Callback calls with signature checks.",
        "Secrets come only from environment variables or an untracked .env file.",
      ],
    },
  },
  database: {
    summary: {
      hu: "PostgreSQL 18, a sémát hét verziózott Flyway-migráció építi fel; a JPA a sémát csak validálja, nem módosítja.",
      en: "PostgreSQL 18; the schema is built by seven versioned Flyway migrations, and JPA only validates the schema, never changes it.",
    },
    tables: [
      { name: "products · product_variants", purpose: { hu: "Termékek, változatok, készlet", en: "Products, variants, stock" } },
      { name: "categories · product_images", purpose: { hu: "Kategóriák és termékképek metaadatai", en: "Categories and product image metadata" } },
      { name: "carts · cart_items", purpose: { hu: "Felhasználónként egy kosár, egyedi tételekkel", en: "One cart per user, with unique items" } },
      { name: "orders · order_items", purpose: { hu: "Rendelések állapottal és tételekkel", en: "Orders with status and line items" } },
      { name: "payments", purpose: { hu: "Fizetések egyedi kereskedői tranzakció-azonosítóval", en: "Payments with a unique merchant transaction id" } },
      { name: "invoices", purpose: { hu: "Számlák feldolgozási állapottal (fejlesztés alatt)", en: "Invoices with processing state (in development)" } },
      { name: "users · shippings", purpose: { hu: "Felhasználók, szerepkörök, szállítási módok", en: "Users, roles, shipping methods" } },
    ],
    constraints: {
      hu: [
        "Kosáronként egy tétel termékenként és változatonként (UNIQUE (cart_id, product_id), UNIQUE (cart_id, variant_id)).",
        "Felhasználónként legfeljebb egy kosár (UNIQUE (user_id)).",
        "Állapotok és szállítási módok CHECK-feltétellel korlátozva.",
        "Egyedi kereskedői tranzakció-azonosító a fizetéseknél.",
      ],
      en: [
        "One cart item per product and variant (UNIQUE (cart_id, product_id), UNIQUE (cart_id, variant_id)).",
        "At most one cart per user (UNIQUE (user_id)).",
        "Statuses and shipping methods restricted with CHECK constraints.",
        "A unique merchant transaction id for payments.",
      ],
    },
  },
  features: [
    {
      title: { hu: "Termékkatalógus", en: "Product catalogue" },
      description: {
        hu: "Rendezés, szűrés, lapozás és névkeresés a backendben, dinamikus lekérdezési feltételekkel (JPA Specification).",
        en: "Sorting, filtering, paging and name search in the backend, with dynamic query criteria (JPA Specification).",
      },
    },
    {
      title: { hu: "Változatok és készlet", en: "Variants and stock" },
      description: {
        hu: "Termékenként több változat saját cikkszámmal, árral és készlettel; készletlekérdezés és -módosítás.",
        en: "Multiple variants per product with their own SKU, price and stock; stock queries and updates.",
      },
    },
    {
      title: { hu: "Kosár és rendelés", en: "Cart and orders" },
      description: {
        hu: "Kosárkezelés, rendelés létrehozása zárolt készlettel, lemondás a készlet visszaállításával, admin rendeléskezelés.",
        en: "Cart handling, order creation on locked stock, cancellation with stock restoration, and admin order management.",
      },
    },
    {
      title: { hu: "SimplePay-fizetés", en: "SimplePay payments" },
      description: {
        hu: "Fizetés indítása, visszatérés és callback aláírás-ellenőrzéssel, fizetési lejárattal.",
        en: "Payment start, return and callback with signature verification and payment expiry.",
      },
    },
    {
      title: { hu: "Biztonságos képfeltöltés", en: "Secure image upload" },
      description: {
        hu: "Méret-, MIME-, kiterjesztés- és tényleges fájlaláírás-ellenőrzés, útvonal-ellenőrzés és tranzakcióbiztos törlés.",
        en: "Size, MIME type, extension and real file signature checks, path validation and transaction-safe deletion.",
      },
    },
    {
      title: { hu: "Felhasználók és jogosultságok", en: "Users and permissions" },
      description: {
        hu: "Regisztráció, belépés, JWT-alapú szerepkörök, admin felhasználókezelés.",
        en: "Registration, login, JWT-based roles and admin user management.",
      },
    },
    {
      title: { hu: "Egy paranccsal indítható környezet", en: "One-command environment" },
      description: {
        hu: "A docker compose up --build elindítja a PostgreSQL-t, a backendet és a frontendet; a titkok helyi .env fájlból jönnek.",
        en: "docker compose up --build starts PostgreSQL, the backend and the frontend; secrets come from a local .env file.",
      },
    },
  ],
  technicalChallenges: [
    {
      title: { hu: "Az utolsó darab két vásárlónál", en: "The last item, two buyers" },
      problem: {
        hu: "Ha két rendelés egyszerre próbálja csökkenteni ugyanannak a terméknek a készletét, naiv megvalósításnál a készlet negatívba mehet, vagy holtpont alakulhat ki.",
        en: "If two orders try to decrease the stock of the same product at the same time, a naive implementation can drive stock negative or deadlock.",
      },
      solution: {
        hu: "A rendelés egy tranzakcióban, PESSIMISTIC_WRITE zárral olvassa a termék- és változatsorokat, és a zárolás előtt az azonosítókat rendezi, így a sorrend minden tranzakcióban azonos, holtpont nem alakulhat ki.",
        en: "Order creation reads product and variant rows with PESSIMISTIC_WRITE locks in one transaction, sorting the ids before locking so every transaction locks in the same order and deadlocks cannot occur.",
      },
    },
    {
      title: { hu: "Fájl és adatbázis együtt", en: "Files and database together" },
      problem: {
        hu: "A képek a fájlrendszerben, a metaadataik az adatbázisban vannak; ha a törlés egyik fele sikertelen, a kettő elcsúszik.",
        en: "Images live on the file system, their metadata in the database; if one half of a deletion fails, the two drift apart.",
      },
      solution: {
        hu: "Törléskor a fájl előbb egyedi előtaggal karanténba kerül, és csak sikeres tranzakció után törlődik véglegesen; hibánál visszaállítható.",
        en: "On deletion the file is first quarantined under a unique prefix and only removed after the transaction commits; on failure it can be restored.",
      },
    },
    {
      title: { hu: "Megbízható fizetési visszajelzés", en: "Trustworthy payment callbacks" },
      problem: {
        hu: "A SimplePay Return és Callback végpontjai nyilvánosak, így bárki küldhetne hamis „sikeres fizetés” üzenetet.",
        en: "The SimplePay Return and Callback endpoints are public, so anyone could send a forged “payment succeeded” message.",
      },
      solution: {
        hu: "A backend minden ilyen hívás aláírását a kereskedői titkos kulccsal ellenőrzi, és a fizetés állapotát zárolt sorban, állapotátmenet-ellenőrzéssel frissíti.",
        en: "The backend verifies the signature of every such call with the merchant secret key and updates payment state on a locked row with state-transition checks.",
      },
    },
  ],
  testing: {
    summary: {
      hu: "792 automatizált teszt (JUnit, Spring Boot Test), valódi PostgreSQL-adatbázison futó integrációs tesztekkel. A CI minden pushnál lefuttatja őket, a frontend lintjével, buildjével és egy Docker Compose füstteszttel együtt.",
      en: "792 automated tests (JUnit, Spring Boot Test), with integration tests running against a real PostgreSQL database. CI runs them on every push, together with the frontend lint and build and a Docker Compose smoke test.",
    },
    items: {
      hu: [
        "Controller-, service-, repository- és validátortesztek minden funkcionális területre.",
        "Párhuzamossági integrációs tesztek a kosárra és a számlafeldolgozásra.",
        "SimplePay-aláírás és -fizetési folyamat tesztelése.",
        "Képfeltöltés, -tárolás és tranzakcióbiztos törlés tesztjei.",
      ],
      en: [
        "Controller, service, repository and validator tests for every functional area.",
        "Concurrency integration tests for the cart and invoice processing.",
        "Tests for the SimplePay signature and payment flow.",
        "Tests for image upload, storage and transaction-safe deletion.",
      ],
    },
  },
  createdAt: "2026-11-08",
  updatedAt: "2026-12-01",
};

export default muszakiworld;
