// A Studio-tesztfixture-ök képei: egyértelműen tesztmintaként felcímkézett PNG-k (nem
// kitalált weboldal-képernyőképek). Egyszeri futtatás, az eredmény verziókezelve van.
//
//   node e2e/fixtures/studio/generate-images.mjs
//
// PW_CHROMIUM_EXECUTABLE: telepített Chrome útvonala, ha a Playwright saját böngészője hiányzik.
import { chromium } from "@playwright/test";
import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const out = join(dirname(fileURLToPath(import.meta.url)), "images");
mkdirSync(out, { recursive: true });

const images = [
  { name: "cover", width: 1440, height: 900, label: "Desktop · cover" },
  { name: "desktop-a", width: 1440, height: 900, label: "Desktop · A" },
  { name: "desktop-b", width: 1440, height: 900, label: "Desktop · B" },
  { name: "fullpage", width: 1440, height: 2400, label: "Full page" },
  { name: "mobile-a", width: 390, height: 844, label: "Mobile · A" },
  { name: "mobile-b", width: 390, height: 844, label: "Mobile · B" },
  { name: "detail", width: 1200, height: 900, label: "Detail" },
];

const browser = await chromium.launch({ executablePath: process.env.PW_CHROMIUM_EXECUTABLE || undefined });
for (const img of images) {
  const page = await browser.newPage({ viewport: { width: img.width, height: img.height } });
  await page.setContent(`<!doctype html><html><body style="margin:0;width:${img.width}px;height:${img.height}px;
    background:repeating-linear-gradient(45deg,#e8e5de 0 24px,#f4f2ed 24px 48px);display:flex;align-items:center;
    justify-content:center;font:600 ${Math.round(img.width / 18)}px/1.2 sans-serif;color:#171717;text-align:center">
    <div style="background:#f4f2ed;border:2px solid #171717;padding:4% 6%">TESZTKÉP · TEST FIXTURE<br>
    <span style="font-weight:400;font-size:0.5em">${img.label} · ${img.width}×${img.height}</span></div></body></html>`);
  await page.screenshot({ path: join(out, `${img.name}.png`) });
  await page.close();
}
await browser.close();
console.log(`${images.length} fixture-kép: ${out}`);
