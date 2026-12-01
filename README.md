# Csaba & Milán – közös fejlesztői portfólió

Két szoftverfejlesztő, Csaba és Milán közös portfólióoldala. Célja, hogy a közös és
egyéni projekteket esettanulmányként mutassa be munkáltatóknak, technikai
interjúztatóknak és üzleti ügyfeleknek – magyarul és angolul.

Az oldal tartalma strukturált, típusbiztos TypeScript-fájlokból épül fel: új projekt
vagy fejlesztői adat felvételéhez nem kell komponenst módosítani.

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

Nincs adatbázis, backend vagy autentikáció; minden oldal build időben statikusan
generálódik.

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
│   │   ├── page.tsx              # főoldal
│   │   ├── projects/             # projektlista és [slug] esettanulmány
│   │   ├── developers/           # fejlesztők és [slug] profil
│   │   ├── contact/
│   │   ├── opengraph-image.tsx   # generált Open Graph-kép
│   │   └── not-found.tsx         # lokalizált 404
│   ├── sitemap.ts, robots.ts
├── components/
│   ├── layout/                   # fejléc, lábléc, nyelvváltó, Motion provider
│   ├── sections/                 # a főoldal szakaszai
│   ├── projects/                 # kártyák, szűrő, galéria, diagram, terminál
│   ├── developers/
│   └── ui/                       # gombok, címkék, alap építőelemek
├── content/
│   ├── projects/                 # egy fájl = egy projekt
│   ├── developers/               # egy fájl = egy fejlesztő
│   └── principles.ts             # a „Mérnöki szemlélet” szakasz
├── config/
│   ├── site.ts                   # márkanév, URL, közös e-mail
│   └── technologies.ts           # technológia-regiszter
├── i18n/                         # next-intl útválasztás és betöltés
├── lib/                          # tartalom-hozzáférés, SEO, segédfüggvények
├── messages/                     # hu.json, en.json – felületi szövegek
├── styles/globals.css            # designrendszer
├── types/                        # tartalmi típusok
└── proxy.ts                      # nyelvi átirányítás (Next.js 16 „proxy”)
public/
├── projects/<slug>/              # képernyőképek
├── developers/                   # profilképek
└── resumes/                      # önéletrajzok (PDF)
e2e/                              # Playwright-tesztek
scripts/generate-content-index.mjs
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

## Deploy Vercelre

1. Töltsd fel a repositoryt GitHubra.
2. A Vercelen: **Add New → Project**, majd válaszd ki a repositoryt. A Next.js
   beállításokat a Vercel automatikusan felismeri; build parancs: `npm run build`.
3. Állítsd be a környezeti változót: `NEXT_PUBLIC_SITE_URL=https://<domain>`
   (canonical, hreflang, sitemap és Open Graph ezt használja).
4. Deploy. Saját domain a projekt **Settings → Domains** menüpontjában adható meg;
   utána frissítsd a `NEXT_PUBLIC_SITE_URL` értékét és deployolj újra.

## Tesztek futtatása

```bash
npm run build
npx playwright install chromium   # első alkalommal
npm run test:e2e
```

A Playwright saját maga indítja a lefordított oldalt a 3200-as porton. Telepített
Chrome is használható a letöltött böngésző helyett:

```bash
PW_CHROMIUM_EXECUTABLE="/path/to/chrome" npm run test:e2e
```

A tesztek lefedik: az összes oldal betöltését és metaadatait, a navigációt és a belső
linkeket, a nyelvváltást, a canonical/hreflang beállításokat, a projektszűrőket és a
keresést, a dinamikus projektoldalakat és a szakaszok automatikus elhagyását, a
képgalériát billentyűzettel, a mobilmenüt és a vízszintes görgetés hiányát, valamint
axe-core akadálymentességi vizsgálatot (WCAG 2.1 AA, súlyos és kritikus hibák).

A GitHub Actions (`.github/workflows/ci.yml`) minden pushnál és pull requestnél
lefuttatja a típusellenőrzést, a lintet, a buildet és a Playwright-teszteket.

## Még kitöltendő tartalmak

A nyilvános oldalon nem jelennek meg üres mezők, de a teljes profilhoz ezek kellenek:

- **Milán:** teljes név, bemutatkozás, technológiák, GitHub, LinkedIn, tanulmányok,
  tapasztalat, profilkép, önéletrajz (`src/content/developers/milan.ts`).
- **Csaba:** részletes bemutatkozás, érdeklődési területek, tanulmányok, tapasztalat,
  LinkedIn, e-mail, profilkép, önéletrajz (`src/content/developers/csaba.ts`).
- **Műszakiworld:** technológiák, közreműködők, elkészült funkciók, nyilvánosan
  megosztható képernyőképek (`src/content/projects/muszakiworld.ts`).
- **Hozzájárulások:** a StockFlow és a LogScope `contributions` mezője.
- **Közös e-mail-cím:** `contactEmail` a `src/config/site.ts` fájlban.
