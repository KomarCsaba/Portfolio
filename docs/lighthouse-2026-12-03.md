# Lighthouse-mérés – 2026. december 3.

**Mért oldal:** https://portfolio-delta-wheat-46.vercel.app (Vercel production)
**Eszköz:** Lighthouse 12, Chrome headless, mobil (alapértelmezett, lassított 4G + CPU) és asztali profil
**Terjedelem:** 36 útvonal (hu + en: főoldal, projektek, 3 projekt, fejlesztők, 2 fejlesztő, kapcsolat, Studio-főoldal, munkák, 5 referencia, szolgáltatások, Studio-kapcsolat) × 2 profil = 72 futás, mind sikeres.

## Összefoglaló

| Profil  | Teljesítmény (átlag / min) | Akadálymentesség | Bevált gyakorlatok | SEO |
|---------|---------------------------:|-----------------:|-------------------:|----:|
| Mobil   | 89 / 74                    | 100 / 98         | 100 / 100          | 100 / 100 |
| Asztali | 98 / 84                    | 100 / 98         | 100 / 100          | 100 / 100 |

- **CLS** gyakorlatilag 0 mindenhol, **kivéve** a Studio-kapcsolat oldalt asztalin (0,29–0,33 – „rossz” sáv).
- **LCP** asztalin 0,5–0,85 s; mobilon 1,2–3,7 s. 20 mobilfutás 2,5 s fölött van, a leglassabbak a Studio-referenciaoldalak (3,0–3,7 s).
- **TBT** asztalin szinte mindenhol < 200 ms; mobilon az angol oldalak rendre lassabbak (pl. `/en/projects` 938 ms vs. `/hu/projects` 286 ms). Ez részben mérési szórás, de az irány konzisztens.
- **A SEO 100 pont félrevezető** – lásd az 1. pontot.

## Teendők, fontossági sorrendben

### 1. Kritikus: minden abszolút URL `http://localhost:3000`-re mutat (SEO)
A Vercel-projektben nincs beállítva a `NEXT_PUBLIC_SITE_URL`, ezért az élő oldalon:

- `<link rel="canonical" href="http://localhost:3000/hu">`
- hreflang-alternatívák, `og:url`, `og:image` (a megosztási előnézetek kép nélkül jelennek meg)
- `robots.txt`: `Host: http://localhost:3000`, `Sitemap: http://localhost:3000/sitemap.xml`
- a `sitemap.xml` összes `<loc>` eleme

A Lighthouse ezt nem bünteti, de a Google a canonical miatt nem jól indexeli az oldalakat.
**Javítás:** `NEXT_PUBLIC_SITE_URL=https://portfolio-delta-wheat-46.vercel.app` (vagy a végleges domain) a Production környezetben, majd új deploy. Érdemes a buildet hibára futtatni, ha productionben hiányzik.

### 2. Layout shift a Studio-kapcsolat oldalon (CLS 0,29–0,33)
`src/app/[locale]/studio/contact/page.tsx`: az űrlap `useSearchParams` miatt `<Suspense>`-ben van, **fallback nélkül**, így az űrlap csak kliensoldalon jelenik meg, és lenyomja a láblécet.
**Javítás:** a Suspense kapjon az űrlap magasságával egyező vázat (vagy az előre kitöltés kerüljön szerveroldalra a `searchParams` propból).

### 3. Akadálymentesség: a nyelvváltó hozzáférhető neve nem egyezik a látható szöveggel (minden oldalon)
A látható „HU”/„EN” felirat mellett `aria-label="Switch to Hungarian"` szerepel (WCAG 2.5.3 *Label in Name*). Hangvezérlést használók a „HU” kimondásával nem tudják aktiválni.
**Javítás:** a hozzáférhető név tartalmazza a látható szöveget (pl. `aria-label="HU – magyar nyelv"`), vagy az `aria-label` helyett vizuálisan rejtett kiegészítő szöveg.

### 4. Címsorsorrend a Fejlesztők oldalon (98 pont)
`/hu/developers`, `/en/developers`: `h1` után közvetlenül `h3` („mt-8 text-3xl”) következik. **Javítás:** `h2` legyen.

### 5. Mobil teljesítmény a Studio-referenciaoldalakon (74–87 pont)
- Az LCP-kép (borítókép) nem kap `fetchpriority="high"`-t / `priority`-t (`lcp-discovery-insight`, 19 futás); a `/hu/projects` oldalon az LCP-kép ráadásul `loading="lazy"`.
  **Javítás:** az első, hajtás feletti képen `priority` (`next/image`).
- A borítóképek `sizes` attribútuma túl nagy változatot kér (AUREL, FORGE: ~13–17 KiB fölösleg).

### 6. JavaScript-terhelés (kisebb nyereség)
- **Fel nem használt JS:** 43 futásban, oldalanként 26–54 KiB (`unused-javascript`).
- **Legacy JS:** egy közös chunk ~14 KiB polyfillt tartalmaz. A `browserslist` modern böngészőkre szűkítése csökkentheti.
- **Kényszerített reflow:** 24 futásban jelent meg. Valószínűleg a görgetésre induló animációk mérik a layoutot.
- **Render-blokkoló CSS mobilon:** két CSS-chunk, ~110–140 ms.

## Nem igényel teendőt
- Bevált gyakorlatok: 100 mindenhol (HTTPS, nincs konzolhiba, helyes képarányok).
- A `network-dependency-tree-insight` minden futásban „hibásként” jelenik meg, de ez csak tájékoztató lánc-kimutatás.

## Javítások (még nincs élesítve)
- **1.** `src/config/site.ts`: ha nincs `NEXT_PUBLIC_SITE_URL`, a Vercel által adott `NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL` lesz az alap, így élesben nem marad localhost. Egyedi domainnél továbbra is a `NEXT_PUBLIC_SITE_URL` az irányadó.
- **2.** A Studio-kapcsolat űrlapjának Suspense-tartaléka maga az űrlap (előválasztás nélkül). Helyi mérés: CLS 0,294 → 0,000, teljesítmény 85 → 100.
- **3.** Nyelvváltó: nincs `aria-label`; a látható „HU”/„EN” után vizuálisan rejtett kiegészítés áll. A galériakeretek díszítő címsávja CSS-tartalom lett, ugyanezért.
- **4.** `/developers`: a fejlesztők neve `h2`.
- **5.** Az LCP-képek `loading="eager"` + `fetchPriority="high"` beállítást kapnak (a Next 16-ban elavult `priority` helyett). A `/projects` lista első képe már nem lusta betöltésű.
- A 6. pont (JS-méret) nem módosult.

## Megjegyzés a mérésről
Egyszeri futás oldalanként: a teljesítménypontszám ±5–10 pontot szórhat, főleg mobilon. A hu/en eltérések egy része ebből adódik. A javítások után érdemes a leggyengébb oldalakat 3–5-ször újramérni, és a mediánt nézni.
