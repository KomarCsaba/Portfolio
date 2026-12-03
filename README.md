# Csaba & Milán – közös fejlesztői portfólió

Két szoftverfejlesztő, Csaba és Milán közös portfólióoldala. Célja, hogy a közös és
egyéni projekteket esettanulmányként mutassa be munkáltatóknak, technikai
interjúztatóknak és üzleti ügyfeleknek – magyarul és angolul.

Az oldal tartalma strukturált, típusbiztos TypeScript-fájlokból épül fel: új projekt
vagy fejlesztői adat felvételéhez nem kell komponenst módosítani.

Az oldal két, egymástól részben elkülönülő felületből áll, egy Next.js-alkalmazásban és
egy domainen:

| Felület | Útvonalak | Célközönség |
| --- | --- | --- |
| **Engineering** – fejlesztői portfólió | `/`, `/projects`, `/developers`, `/contact` | munkáltatók, technikai interjúztatók |
| **Web Studio** – webdesign és weboldalak | `/studio`, `/studio/work`, `/studio/services`, `/studio/contact` | vállalkozások, potenciális ügyfelek |

A Web Studio leírása: [Web Studio](#web-studio).

## Technológiai stack

| Terület | Eszköz |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19 |
| Nyelv | TypeScript, `strict` mód |
| Stílus | Tailwind CSS 4 (tokenek a `src/styles/globals.css` fájlban) |
| Animáció | Motion (`motion/react`, `LazyMotion`) |
| Ikonok | Lucide |
| Többnyelvűség | next-intl 4 (`/hu/...` és `/en/...` útvonalak) |
| Tartalom | TypeScript-adatfájlok a `src/content` mappában |
| Tesztelés | Playwright, axe-core |
| CI | GitHub Actions |

Nincs adatbázis vagy autentikáció; az oldalak build időben statikusan generálódnak.
Az egyetlen szerveroldali végpont a Studio-kapcsolatűrlap küldése (`/api/studio-brief`),
amely csak beállított Gmail-hozzáféréssel kapcsol be.

## Helyi indítás

Előfeltétel: Node.js 22 (vagy újabb).

```bash
npm install
npm run dev          # http://localhost:3000 → átirányít /hu vagy /en alá
```

További parancsok:

```bash
npm run typecheck    # TypeScript-ellenőrzés
npm run lint         # ESLint
npm run build        # production build
npm run start        # a lefordított oldal kiszolgálása
npm run check        # typecheck + lint + build egyben
```

A `dev`, `build` és `typecheck` előtt automatikusan lefut a `npm run content`, amely
újragenerálja a tartalomindexet (lásd lent).

## Projektstruktúra

```
src/
├── app/
│   ├── [locale]/                 # minden oldal nyelvi előtaggal
│   │   ├── layout.tsx            # html/body, ugrólink, fordítások (mindkét felület)
│   │   ├── (engineering)/        # route group: a fejlesztői portfólió saját layouttal
│   │   │   ├── page.tsx          # főoldal
│   │   │   ├── projects/         # projektlista és [slug] esettanulmány
│   │   │   ├── developers/       # fejlesztők és [slug] profil
│   │   │   └── contact/
│   │   ├── studio/               # Web Studio saját layouttal (lásd lent)
│   │   ├── opengraph-image.tsx   # generált Open Graph-kép
│   │   └── not-found.tsx         # lokalizált 404
│   ├── sitemap.ts, robots.ts
├── components/
│   ├── layout/                   # fejléc, lábléc, nyelvváltó, Motion provider
│   ├── sections/                 # a főoldal szakaszai
│   ├── projects/                 # kártyák, szűrő, galéria, diagram, terminál
│   ├── developers/
│   ├── studio/                   # a Web Studio komponensei
│   └── ui/                       # gombok, címkék, alap építőelemek
├── content/
│   ├── projects/                 # egy fájl = egy projekt
│   ├── developers/               # egy fájl = egy fejlesztő
│   ├── studio/                   # Studio-referenciák és szolgáltatások
│   └── principles.ts             # a „Mérnöki szemlélet” szakasz
├── config/
│   ├── site.ts                   # márkanév, URL, közös e-mail
│   ├── studio.ts                 # Web Studio publikálási és márkabeállításai
│   └── technologies.ts           # technológia-regiszter
├── i18n/                         # next-intl útválasztás és betöltés
├── lib/                          # tartalom-hozzáférés, SEO, segédfüggvények
├── messages/                     # hu.json, en.json – felületi szövegek
├── styles/globals.css            # designrendszer
├── types/                        # tartalmi típusok
└── proxy.ts                      # nyelvi átirányítás (Next.js 16 „proxy”)
public/
├── projects/<slug>/              # képernyőképek
├── studio/projects/<slug>/       # Studio-referenciák képei
├── developers/                   # profilképek
└── resumes/                      # önéletrajzok (PDF)
e2e/                              # Playwright-tesztek (fixtures/studio: tesztadatok)
docs/screenshots/                 # képernyőképek a dokumentációhoz
scripts/generate-content-index.mjs
scripts/build-variant.mjs         # tesztelési buildváltozatok
```

## Új projekt hozzáadása

1. Hozz létre egy fájlt: `src/content/projects/<slug>.ts`. A legegyszerűbb, ha egy
   meglévőt (pl. `muszakiworld.ts`) másolsz le.
2. Töltsd ki a `Project` típus mezőit (`src/types/content.ts`). A szöveges mezők
   `{ hu: "...", en: "..." }` alakúak – a hiányzó fordítás típushibát ad.
3. A technológiákat azonosítóval add meg (`"postgresql"`, `"nextjs"` …). Új
   technológiát a `src/config/technologies.ts` fájlba vegyél fel.
4. A `contributors` listában pontosan azokat a fejlesztőket add meg, akik dolgoztak
   a projekten. Ez alapján jelenik meg a projekt a profiloldalakon. A
   `contributions` lista az egyéni hozzájárulásokat sorolja fel; ha üres, a szakasz
   nem jelenik meg.
5. Futtasd a `npm run dev` parancsot – a projekt automatikusan megjelenik a
   listában, a profilokon, a sitemapben, és saját oldalt kap (`/hu/projects/<slug>`).

Az opcionális mezők (`problem`, `architecture`, `database`, `testing`, `metrics`,
`screenshots`, `githubUrl`, `demoUrl` …) üresen hagyva egyszerűen kimaradnak az
oldalról. A `featured: true` projektek a főoldalon kiemelten szerepelnek; az `order`
mező a sorrendet adja.

**Tartalmi szabály:** mérési eredményt, tesztszámot, ügyfelet vagy hozzájárulást
csak forrással alátámasztva írj be. Fejlesztés alatt álló funkciót ne szerepeltess
elkészültként.

A build induláskor ellenőrzi a tartalmat (egyedi slugok, létező fejlesztő- és
technológia-azonosítók, diagramadatok), és hibás adatnál érthető üzenettel leáll.

### Architektúradiagram

Az `architecture.diagram` csomópontok egyszerű listája; a weboldal saját SVG-t rajzol
belőle (asztali nézetben vízszintesen, mobilon függőlegesen). Az `edgeLabels` tömb a
csomópontok közötti nyilak felirata (`nodes.length - 1` elem, `null` = nincs felirat).
Az `emphasis: true` csomópont kiemelőszínt kap.

## Képernyőképek hozzáadása

1. Másold a képeket ide: `public/projects/<slug>/` (PNG vagy JPG, lehetőleg
   1440 × 900 vagy hasonló arány). Optimalizálásról a Next.js gondoskodik (AVIF/WebP).
2. Vedd fel őket a projekt `screenshots` tömbjébe `src`, `width`, `height`, kétnyelvű
   `alt` és opcionális `caption` mezővel. A `coverImage` a nagy előnézet.
3. CLI-projektnél a `terminalSample` mezőbe valódi, a programból kimásolt kimenet
   kerülhet – ez jelenik meg előnézetként.

## Fejlesztői profilok szerkesztése

A profilok a `src/content/developers/<slug>.ts` fájlokban vannak (`Developer` típus).

- `headline`, `summary`, `bio`: ha `null`, nem jelennek meg.
- `languages`, `frameworks`, `tools`: technológia-azonosítók.
- `education`, `experience`: üres tömbnél a szakasz nem látszik.
- `githubUrl`, `linkedinUrl`, `email`: csak a kitöltött link jelenik meg.
- `avatar`: pl. `"/developers/csaba.jpg"` (a fájl a `public/developers` mappába kerül);
  hiányában monogram látszik.
- `resume`: pl. `{ hu: "/resumes/csaba-hu.pdf", en: "/resumes/csaba-en.pdf" }`;
  a letöltőgomb csak megadott fájlnál jelenik meg.

Új fejlesztőhöz hozz létre új fájlt, és bővítsd a `DeveloperId` típust a
`src/types/content.ts` fájlban.

## Fordítások kezelése

- A felületi szövegek a `src/messages/hu.json` és `src/messages/en.json` fájlokban
  vannak, azonos kulcsszerkezettel. A kulcsok típusosak (`src/types/next-intl.d.ts`):
  elírt kulcs fordítási hibát okoz.
- A projekt- és profiltartalom a tartalomfájlokban, mezőnként kétnyelvűen él.
- Az útvonalak mindkét nyelven azonosak (`/hu/projects`, `/en/projects`); a
  nyelvváltó az aktuális oldalon marad.
- Minden oldal kap canonical URL-t, `hreflang` alternatívákat (`hu`, `en`,
  `x-default`) és nyelvhelyes Open Graph-adatokat.

## A márkanév módosítása

A wordmark és a márkanév egyetlen helyen, a `src/config/site.ts` fájlban van
(`name` – a fejlécben megjelenő wordmark, `shortName` – címekben és metaadatokban).
Itt adható meg a közös kapcsolati e-mail-cím is (`contactEmail`).

## Web Studio

A Web Studio (`csaba+milán / studio`) a portfólió üzleti felülete: egyedi weboldalakat,
webdesignt és webáruházakat mutat be vállalkozásoknak. Ugyanabban az alkalmazásban fut,
mint a fejlesztői portfólió, de saját layouttal, navigációval, színvilággal és
tipográfiával.

> **Referenciák:** jelenleg öt publikált koncepcióprojekt van: a
> [NOVAMED Clinic](https://novamed-clinic-xi.vercel.app/hu) (`src/content/studio/projects/novamed-clinic.ts`),
> az [AUREL Estates](https://aurelestates.vercel.app/hu) (`src/content/studio/projects/aurel-estates.ts`),
> a [FORGE Engineering](https://forge-engineering-seven.vercel.app/hu) (`src/content/studio/projects/forge-engineering.ts`),
> a [NOIR](https://noir-lyart-seven.vercel.app/hu/) (`src/content/studio/projects/noir.ts`)
> és az [APEX Combat Club](https://apexcombatclub.vercel.app/) (`src/content/studio/projects/apex-combat-club.ts`). Az oldal referenciák
> nélkül is teljes értékű: üres katalógusnál a „Munkáink” oldal kulturált üres állapotot
> mutat, a kiemelt munkák szakasz pedig nem jelenik meg (ezt külön buildváltozat teszteli).

| Asztali nézet | Mobilnézet |
| --- | --- |
| ![Studio főoldal](docs/screenshots/studio-home-desktop.png) | ![Studio főoldal mobilon](docs/screenshots/studio-home-mobile.png) |
| ![Szolgáltatások](docs/screenshots/studio-services-desktop.png) | ![Üres referenciakatalógus mobilon (üres állapot)](docs/screenshots/studio-work-empty-mobile.png) |
| ![Referenciaoldal: NOVAMED Clinic](docs/screenshots/studio-reference-desktop.png) | ![Referenciaoldal mobilon](docs/screenshots/studio-reference-mobile.png) |
| ![Kapcsolatfelvétel](docs/screenshots/studio-contact-desktop.png) | |

A fejlesztői főoldal „Két irány” szakasza mindkét felületre visz (kötelező
választóképernyő nélkül):

![A két felület belépői a fejlesztői főoldalon](docs/screenshots/engineering-home-paths-desktop.png)

### Útvonalak

| Útvonal | Tartalom |
| --- | --- |
| `/{hu,en}/studio` | főoldal: hero, kiemelt munkák (ha van), szolgáltatások, folyamat, csapat, záró CTA |
| `/{hu,en}/studio/work` | referenciakatalógus; legalább 4 referenciától iparág- és típusszűrő |
| `/{hu,en}/studio/work/[slug]` | referenciaoldal (csak `published` referenciákhoz generálódik) |
| `/{hu,en}/studio/services` | szolgáltatások, kapcsolódó publikált referenciákkal |
| `/{hu,en}/studio/contact` | üzleti kapcsolatfelvétel, `?project=<slug>` / `?service=<id>` előválasztással |

Ismeretlen Studio-útvonal és nem publikált referencia Studio-arculatú 404-et ad.

### Felépítés

- `src/app/[locale]/studio/layout.tsx` – Studio layout: display betűtípus (Instrument
  Serif, `latin-ext`), `.studio-scope` wrapper, Studio fejléc/lábléc, kikapcsolt Studio
  esetén 404.
- `src/components/studio/` – `layout/` (fejléc mobilmenüvel, lábléc), `ui/` (konténer,
  gombok, számozott szakaszcím, hero-geometria), `sections/` (főoldali szakaszok),
  `projects/` (kártyák, szűrő, paletta- és tipográfia-bemutató), `gallery/`
  (böngésző- és telefonkeret, lightbox), `contact/` (űrlap).
- `src/lib/studio.ts` – adat-hozzáférés (csak publikált referenciák), validáció
  buildkor; `src/lib/studio-validation.ts` – a validációs szabályok;
  `src/lib/studio-seo.ts` – Studio-metaadatok.
- `src/content/studio/services.ts` – a szolgáltatások; `src/content/studio/projects/` – a
  referenciák (egy fájl = egy referencia).

### Designrendszer

A Studio saját tokenjei a `src/styles/globals.css` `@theme` blokkjában
(`--color-studio-*`) és a `src/styles/studio.css` fájlban vannak. A `.studio-scope`
osztály a közös tokeneket (`--color-fg`, `--color-canvas` stb.) a Studio világos
palettájára képezi le, így a fejlesztői felület sötét megjelenése érintetlen marad.

| Token | Érték | Szerep |
| --- | --- | --- |
| háttér | `#F4F2ED` | elsődleges világos háttér |
| másodlagos háttér | `#E8E5DE` | kártyák, váltakozó szakaszok |
| szöveg | `#171717` | elsődleges szöveg |
| halvány szöveg | `#666660` | másodlagos szöveg (AA kontraszt) |
| vonal | `#D7D4CC` | elválasztók, rácsvonalak |
| sötét szakasz | `#101010` | `.studio-dark` szakaszok |
| akcentus | `#947445` | visszafogott kiemelés felületen; szövegként `#6f5530` |

Szerkesztőségi tipográfia (display serif + Geist), aszimmetrikus rácsok, számozott
szakaszok, váltakozó világos/sötét blokkok. A mozgás CSS-animációkkal és Motionnel
készül; `prefers-reduced-motion` esetén minden animáció azonnal lefut, JavaScript nélkül
pedig minden tartalom látható.

### Publikálási beállítások

A központi konfiguráció a `src/config/studio.ts` fájlban van. Az alapértékek a kódban
módosíthatók, a környezeti változók (build időben, pl. Vercelen) felülírják őket:

| Változó | Alapérték | Hatás |
| --- | --- | --- |
| `STUDIO_ENABLED` | `true` | `false`: minden Studio-útvonal 404, a linkek és a sitemap-bejegyzések eltűnnek |
| `STUDIO_SHOW_IN_NAV` | `true` | Web Studio link a fejlesztői fő navigációban és láblécben |
| `STUDIO_SHOW_ON_HOME` | `true` | a „Két irány” belépő a fejlesztői főoldalon |
| `STUDIO_INDEXABLE` | `true` | `false`: `noindex`, `robots.txt`-tiltás, kimarad a sitemapből |
| `STUDIO_SERVICES_ENABLED` | `true` | a szolgáltatási oldal és a főoldali szolgáltatásblokk |
| `STUDIO_CONTACT_EMAIL` | mindkét fejlesztő címe | a mailto-gomb címzettjei, vesszővel elválasztva |
| `STUDIO_FORM_ENDPOINT` | – | külső űrlapkezelő HTTPS-végpontja (opcionális) |
| `GMAIL_USER` + `GMAIL_APP_PASSWORD` | – | megadásukkal az űrlap a saját `/api/studio-brief` végponton, Gmail SMTP-vel küld |
| `STUDIO_MAIL_TO` | mindkét fejlesztő címe | az elküldött űrlapok címzettjei |

A márkanév a `studioConfig.brand` objektumban állítható (`name`, `suffix`). A fejlesztői
portfólió működése egyik beállítástól sem függ. Változás után új build és deploy kell.

### Adatmodell

A `StudioProject` típus (`src/types/studio.ts`) fő mezői:

| Mező | Leírás |
| --- | --- |
| `id`, `slug` | egyedi azonosító és URL-részlet (kisbetű, szám, kötőjel) |
| `title`, `shortDescription`, `description`, `industry` | kétnyelvű szövegek (`{ hu, en }`) |
| `websiteType` | `corporate`, `landing`, `webshop`, `portfolio`, `web-app`, `redesign` |
| `projectKind` | `concept` (koncepció), `own` (saját), `client` (ügyfélmunka – csak `clientVerified: true` mellett) |
| `publicationStatus` | `draft`, `published`, `archived` – **csak a `published` jelenik meg bárhol** |
| `featured`, `order` | kiemelés a főoldalakon, sorrend |
| `liveUrl` | `{ url, verifiedAt }` – csak HTTPS, az utolsó ellenőrzés dátumával |
| `githubUrl`, `engineeringProjectId` | opcionális forráskód- és esettanulmány-hivatkozás |
| `services` | kapcsolódó szolgáltatások azonosítói |
| `coverImage`, `desktopImages`, `mobileImages`, `gallery` | képek (`src`, `width`, `height`, kétnyelvű `alt`, opcionális `caption`, `fullPage`) |
| `businessOverview`, `designDirection` | opcionális: célközönség, cél, megközelítés, igények; designirány, képi világ |
| `businessFeatures`, `palette`, `typography`, `technologies` | opcionális listák |
| `createdAt`, `updatedAt` | `ÉÉÉÉ-HH-NN` |

Az üres vagy hiányzó opcionális mezők szakaszai automatikusan elmaradnak a
referenciaoldalról. A build validál (`src/lib/studio-validation.ts`): publikált
referenciánál hiányzó fordítás, nem létező képfájl, hiányzó `alt`, nem HTTPS-es vagy
ellenőrzési dátum nélküli élő link, nem létező esettanulmány vagy technológia, illetve
megerősítés nélküli ügyfélprojekt esetén a build érthető hibaüzenettel leáll. Vázlatnál
csak az alapadatokat ellenőrzi, így félkész referencia nem töri el a buildet.

### Új referencia hozzáadása

1. Hozd létre a képek mappáját: `public/studio/projects/<slug>/`. Ide kerül a borítókép
   és a képernyőképek (ajánlott: WebP, asztali 1440×900, mobil 390×844; teljes oldalas
   képnél `fullPage: true`). Csak publikálható, jóváhagyott képeket tegyél ide.
2. Hozz létre egy fájlt: `src/content/studio/projects/<slug>.ts`, amely egy
   `StudioProject` objektumot exportál alapértelmezettként. A teljes mezőkészlet
   szerkezetére minta az `e2e/fixtures/studio/fixture-alpha.ts` (csak a szerkezetet
   vedd át, a tesztszövegeket ne).
3. Kezdd `publicationStatus: "draft"` állapottal: ilyenkor a referencia sehol nem
   jelenik meg, közvetlen URL-en sem érhető el.
4. Élő linknél ellenőrizd, hogy a weboldal elérhető, és add meg:
   `liveUrl: { url: "https://…", verifiedAt: "ÉÉÉÉ-HH-NN" }`. Ügyfélmunkát csak a
   megrendelő hozzájárulásával, `projectKind: "client"` és `clientVerified: true`
   mellett jelölj.
5. Ha van hozzá fejlesztői esettanulmány, add meg az `engineeringProjectId`-t (a
   `src/content/projects` egyik projektjének `id`-ja); a referenciaoldal ekkor linkel rá.
6. Ha minden kész, állítsd `publicationStatus: "published"` értékre, és futtasd az
   `npm run check` parancsot. A tartalomindex (`index.generated.ts`) automatikusan
   frissül; a referencia megjelenik a katalógusban, a szolgáltatásoknál és a
   sitemapben, `featured: true` esetén a Studio és a fejlesztői főoldalon is.
7. Visszavonáshoz `archived` (vagy `draft`) állapot: a referencia mindenhonnan eltűnik.

### Szolgáltatások szerkesztése

A szolgáltatások a `src/content/studio/services.ts` fájlban vannak (cím, összefoglaló,
tipikus üzleti igények, funkciók – kétnyelvűen, árak nélkül). Az azonosítók listája a
`studioServiceIds` tömb a `src/types/studio.ts` fájlban; új szolgáltatásnál ide is fel
kell venni. A kapcsolódó referenciák automatikusan, a referenciák `services` mezője
alapján jelennek meg.

### Kapcsolatfelvétel

A `/studio/contact` űrlap mezői: név, vállalkozás, e-mail, telefon, meglévő weboldal,
projekttípus, igényelt funkciók, határidő, keretösszeg, üzenet. A kitöltött adatokból a
böngészőben, helyben áll össze egy projektleírás, amely másolható. Az oldal magától
nem küld és nem tárol adatot: a leírás csak akkor hagyja el a böngészőt, ha a látogató
a levelezőprogramjában elküldi, vagy (bekapcsolt Gmail-küldésnél) az „Üzenet küldése”
gombot választja. Ilyenkor a levél a Gmailen keresztül a fejlesztők postafiókjába érkezik.

- **Mailto (alapértelmezés):** a „Megnyitás levelezőprogramban” gomb a látogató saját
  levelezőjében nyitja meg a leírást, mindkét fejlesztőnek címezve (`STUDIO_CONTACT_EMAIL`).
- **Küldés Gmaillel:** ha a Vercel-projektben be van állítva a `GMAIL_USER` és a
  `GMAIL_APP_PASSWORD`, megjelenik az „Üzenet küldése” gomb. Az űrlap a saját
  `/api/studio-brief` végpontra küld, amely Gmail SMTP-n keresztül mindkét fejlesztőnek
  továbbítja a levelet (válaszcím: a látogató e-mail-címe). Ilyenkor az e-mail-cím kötelező.
  Védelem: rejtett csapdamező, kötelező saját `Origin`, csak JSON-objektum, és IP-nkénti korlát
  (5 küldés / 10 perc). A korlát a függvénypéldány memóriájában számol, ezért Vercelen nem
  globális; erősebb védelemhez állíts be Vercel Firewall rate-limit szabályt a
  `/api/studio-brief` útvonalra.
  - Bekapcsolt küldésnél az oldal bevezetője, az e-mail mező felirata és az összesítő
    szövege is jelzi, hogy az e-mail-cím kötelező és a leírás elküldhető.
  - Beállítás: Google-fiók → Biztonság → kétlépcsős azonosítás, majd *Alkalmazásjelszavak* →
    új jelszó. Vercel → Settings → Environment Variables (Production): `GMAIL_USER` = a Gmail-cím,
    `GMAIL_APP_PASSWORD` = az alkalmazásjelszó (Sensitive). Utána új deploy kell.
  - Visszavonás: az alkalmazásjelszó a Google-fiókban bármikor törölhető.
- `STUDIO_FORM_ENDPOINT` megadásakor külső űrlapkezelő is használható; ez felülírja a Gmailt.

### Lokalizáció

A Studio szövegei a `src/messages/hu.json` és `en.json` fájl `studio` névterében vannak
(magyarul magázó, „Ön” megszólítással), a fejlesztői főoldal belépői a `paths`
névtérben. A referenciák és szolgáltatások szövegei az adatfájlokban, `{ hu, en }`
formában szerepelnek.

### SEO

Minden Studio-oldalnak saját címe, leírása, canonical és hreflang címe, valamint Open
Graph-adatai vannak (`src/lib/studio-seo.ts`); a referenciaoldalak megosztási képe a
borítókép. A sitemap csak a publikált referenciákat tartalmazza; `STUDIO_INDEXABLE=false`
esetén a teljes Studio `noindex`.

## Deploy Vercelre

1. Töltsd fel a repositoryt GitHubra.
2. A Vercelen: **Add New → Project**, majd válaszd ki a repositoryt. A Next.js
   beállításokat a Vercel automatikusan felismeri; build parancs: `npm run build`.
3. Saját domainnél állítsd be: `NEXT_PUBLIC_SITE_URL=https://<domain>` (canonical,
   hreflang, sitemap és Open Graph ezt használja). Hiányában a Vercel production-domainje
   (`NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL`) az alapértelmezés. A Web Studio
   beállításai (`STUDIO_*`, lásd [Publikálási beállítások](#publikálási-beállítások))
   szintén itt adhatók meg; ha nincsenek megadva, a `src/config/studio.ts`
   alapértékei érvényesek.
4. A Vercel Web Analytics be van kötve (`@vercel/analytics`, a gyökér layoutban);
   a gyűjtéshez a Vercel projektben az **Analytics** fület kell engedélyezni. Helyi
   futtatáskor nem küld adatot.
5. Deploy. Saját domain a projekt **Settings → Domains** menüpontjában adható meg;
   utána frissítsd a `NEXT_PUBLIC_SITE_URL` értékét és deployolj újra.

## Tesztek futtatása

```bash
npm run build:e2e                 # négy buildváltozat (lásd lent)
npx playwright install chromium   # első alkalommal
npm run test:e2e
```

A `build:e2e` négy, egymás mellett futtatható buildet készít, a Playwright pedig
mind a négyet elindítja:

| Port | Build | Mappa | Mit tesztel |
| --- | --- | --- | --- |
| 3200 | `npm run build` | `.next` | a valódi production oldal (valódi Studio-referenciák) |
| 3201 | `npm run build:fixtures` | `.next-fixtures` | Studio kizárólag tesztreferenciákkal (`STUDIO_FIXTURES=1`) |
| 3202 | `npm run build:disabled` | `.next-disabled` | kikapcsolt Studio (`STUDIO_ENABLED=false`) |
| 3203 | `npm run build:empty` | `.next-empty` | üres Studio-katalógus (`STUDIO_EMPTY_CATALOG=1`) |

A tesztreferenciák (`e2e/fixtures/studio`) csak a 3201-es változatban léteznek: a
generátor ilyenkor egy gitignore-olt fájlba (`src/content/studio/fixtures.generated.ts`)
és mappába (`public/studio/__fixtures__`) teszi őket, a normál build pedig mindkettőt
kiüríti – a production oldalra nem kerülhetnek ki. A valódi referenciák minden
buildben validálódnak, de a 3201-es és 3203-as változatban nem jelennek meg, így a
tesztkatalógus izolált. Telepített
Chrome is használható a letöltött böngésző helyett:

```bash
PW_CHROMIUM_EXECUTABLE="/path/to/chrome" npm run test:e2e
```

A tesztek lefedik: az összes oldal betöltését és metaadatait, a navigációt és a belső
linkeket, a nyelvváltást, a canonical/hreflang beállításokat, a projektszűrőket és a
keresést, a dinamikus projektoldalakat és a szakaszok automatikus elhagyását, a
képgalériát billentyűzettel, a mobilmenüt és a vízszintes görgetés hiányát, valamint
axe-core akadálymentességi vizsgálatot (WCAG 2.1 AA, súlyos és kritikus hibák).

A Web Studio tesztjei (`e2e/studio*.spec.ts`): a Studio be- és kikapcsolása, navigáció a
két felület között, üres katalógus és üres kiemelt lista, publikált tesztreferencia
megjelenítése, vázlat és archivált referencia elrejtése (közvetlen URL-en 404),
ismeretlen slugok, az adatvalidáció (`studio-validation.spec.ts`, böngésző nélkül), a
dinamikus referenciaoldal és az opcionális szakaszok elhagyása, a feltételes élő link,
a galéria (billentyűzet, érintéses lapozás, fókusz-visszaadás), a szolgáltatások és a
kapcsolatfelvétel, a nyelvváltás, a Studio mobilmenüje és mobil elrendezése,
akadálymentesség (WCAG 2.2 AA szabálykészlettel is), csökkentett mozgás, a sitemap
publikálási szabályai, valamint az Engineering felület regressziós ellenőrzése.

A GitHub Actions (`.github/workflows/ci.yml`) minden pushnál és pull requestnél
lefuttatja a típusellenőrzést, a lintet, a buildet és a Playwright-teszteket.

## Még kitöltendő tartalmak

A nyilvános oldalon nem jelennek meg üres mezők, de a teljes profilhoz ezek kellenek:

- **Milán:** részletes bemutatkozás, érdeklődési területek, tanulmányok, tapasztalat,
  LinkedIn, profilkép, önéletrajz (`src/content/developers/milan.ts`).
- **Csaba:** részletes bemutatkozás, érdeklődési területek, tanulmányok, tapasztalat,
  LinkedIn, profilkép, önéletrajz (`src/content/developers/csaba.ts`).
- **Műszakiworld:** technológiák, közreműködők, elkészült funkciók, nyilvánosan
  megosztható képernyőképek (`src/content/projects/muszakiworld.ts`).
- **Hozzájárulások:** a StockFlow és a LogScope `contributions` mezője.
- **Közös e-mail-cím** (opcionális): `contactEmail` a `src/config/site.ts` fájlban; amíg
  nincs, a fejlesztők saját címei szerepelnek.
- **További Web Studio-referenciák** (lásd
  [Új referencia hozzáadása](#új-referencia-hozzáadása)).
- **Web Studio online küldése:** a `GMAIL_USER` és `GMAIL_APP_PASSWORD` beállítása a Vercelen
  (lásd [Kapcsolatfelvétel](#kapcsolatfelvétel)).
