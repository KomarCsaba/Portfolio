import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

// Web Studio a production buildben: üres referenciakatalógus, alapértelmezett beállítások.

const studioPages = ["/hu/studio", "/en/studio", "/hu/studio/work", "/en/studio/work", "/hu/studio/services", "/en/studio/services", "/hu/studio/contact", "/en/studio/contact"];

for (const path of studioPages) {
  test(`${path} betölt, egyetlen h1-gyel, egyedi címmel és leírással`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page).toHaveTitle(/studio/);
    const description = await page.locator('meta[name="description"]').getAttribute("content");
    expect(description?.length).toBeGreaterThan(30);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", new RegExp(`${path}$`));
    await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveCount(1);
  });
}

test("a Studio főoldala: fő üzenet, kapcsolat CTA és a kiemelt referenciák", async ({ page }) => {
  await page.goto("/hu/studio");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Weboldalak, amelyekre emlékeznek.");
  const main = page.getByRole("main");
  await expect(main.getByRole("link", { name: "Beszéljünk a projektjéről" })).toHaveAttribute("href", "/hu/studio/contact");
  const selected = page.getByRole("region", { name: "Válogatott munkáink" });
  await expect(selected.getByRole("heading", { level: 3 })).toHaveText(["NOVAMED Clinic", "AUREL Estates", "FORGE Engineering", "NOIR", "APEX Combat Club"]);
  await expect(main.getByRole("link", { name: /^Munkáink/ }).first()).toHaveAttribute("href", "/hu/studio/work");
  await expect(page.getByRole("heading", { name: "Építsük meg a következő weboldalát." })).toBeVisible();

  await page.goto("/en/studio");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Websites worth remembering.");
  await expect(page.getByRole("heading", { name: "Let's build your next website." })).toBeVisible();
});

test("katalógus: a publikált referenciák a referenciaoldalra visznek", async ({ page }) => {
  await page.goto("/hu/studio/work");
  const cards = page.getByRole("main").locator("li:not([hidden]) article");
  await expect(cards).toHaveCount(5);
  await expect(cards.getByRole("heading", { level: 2 })).toHaveText(["NOVAMED Clinic", "AUREL Estates", "FORGE Engineering", "NOIR", "APEX Combat Club"]);
  await page.getByRole("link", { name: /NOVAMED Clinic/ }).first().click();
  await expect(page).toHaveURL(/\/hu\/studio\/work\/novamed-clinic$/);

  await page.goto("/hu/studio/work");
  await page.getByRole("link", { name: /AUREL Estates/ }).first().click();
  await expect(page).toHaveURL(/\/hu\/studio\/work\/aurel-estates$/);

  await page.goto("/hu/studio/work");
  await page.getByRole("link", { name: /FORGE Engineering/ }).first().click();
  await expect(page).toHaveURL(/\/hu\/studio\/work\/forge-engineering$/);
});

test("NOVAMED Clinic referenciaoldal: koncepcióprojekt, ellenőrzött élő link, GitHub, képek betöltődnek", async ({ page }) => {
  await page.goto("/hu/studio/work/novamed-clinic");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("NOVAMED Clinic");
  await expect(page.getByRole("definition").filter({ hasText: "Koncepcióprojekt" })).toBeVisible();
  const live = page.getByRole("link", { name: /Weboldal megnyitása/ });
  await expect(live).toHaveAttribute("href", "https://novamed-clinic-xi.vercel.app/hu");
  await expect(live).toHaveAttribute("target", "_blank");
  await expect(live).toHaveAttribute("rel", /noopener/);
  await expect(page.getByRole("link", { name: /Forráskód/ })).toHaveAttribute("href", "https://github.com/KomarCsaba/NovamedClinic");
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /\/studio\/projects\/novamed-clinic\/cover\.jpg$/);
  await expect(page.getByText("#176B87")).toBeVisible();

  // Minden kép ténylegesen betöltődik (nincs törött kép).
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
  });
  const images = page.getByRole("main").locator("img");
  expect(await images.count()).toBeGreaterThan(5);
  await expect
    .poll(() => images.evaluateAll((els) => els.filter((el) => !(el as HTMLImageElement).complete || (el as HTMLImageElement).naturalWidth === 0).length))
    .toBe(0);

  await page.goto("/en/studio/work/novamed-clinic");
  await expect(page.getByText("Concept project").first()).toBeVisible();
});

test("AUREL Estates referenciaoldal: koncepcióprojekt, ellenőrzött élő link, GitHub, képek betöltődnek", async ({ page }) => {
  await page.goto("/hu/studio/work/aurel-estates");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("AUREL Estates");
  await expect(page.getByRole("definition").filter({ hasText: "Koncepcióprojekt" })).toBeVisible();
  const live = page.getByRole("link", { name: /Weboldal megnyitása/ });
  await expect(live).toHaveAttribute("href", "https://aurelestates.vercel.app/hu");
  await expect(live).toHaveAttribute("target", "_blank");
  await expect(live).toHaveAttribute("rel", /noopener/);
  await expect(page.getByRole("link", { name: /Forráskód/ })).toHaveAttribute("href", "https://github.com/KomarCsaba/AurelEstates");
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /\/studio\/projects\/aurel-estates\/cover\.jpg$/);
  await expect(page.getByText("#F7F5EF")).toBeVisible();

  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
  });
  const images = page.getByRole("main").locator("img");
  expect(await images.count()).toBeGreaterThan(5);
  await expect
    .poll(() => images.evaluateAll((els) => els.filter((el) => !(el as HTMLImageElement).complete || (el as HTMLImageElement).naturalWidth === 0).length))
    .toBe(0);

  await page.goto("/en/studio/work/aurel-estates");
  await expect(page.getByText("Concept project").first()).toBeVisible();
});

test("FORGE Engineering referenciaoldal: koncepcióprojekt, ellenőrzött élő link, GitHub, képek betöltődnek", async ({ page }) => {
  await page.goto("/hu/studio/work/forge-engineering");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("FORGE Engineering");
  await expect(page.getByRole("definition").filter({ hasText: "Koncepcióprojekt" })).toBeVisible();
  const live = page.getByRole("link", { name: /Weboldal megnyitása/ });
  await expect(live).toHaveAttribute("href", "https://forge-engineering-seven.vercel.app/hu");
  await expect(live).toHaveAttribute("target", "_blank");
  await expect(live).toHaveAttribute("rel", /noopener/);
  await expect(page.getByRole("link", { name: /Forráskód/ })).toHaveAttribute("href", "https://github.com/KomarCsaba/FORGE_Engineering");
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /\/studio\/projects\/forge-engineering\/cover\.jpg$/);
  await expect(page.getByRole("region", { name: "Színpaletta", exact: true }).getByText("#FF641E", { exact: true })).toBeVisible();

  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
  });
  const images = page.getByRole("main").locator("img");
  expect(await images.count()).toBeGreaterThan(5);
  await expect
    .poll(() => images.evaluateAll((els) => els.filter((el) => !(el as HTMLImageElement).complete || (el as HTMLImageElement).naturalWidth === 0).length))
    .toBe(0);

  await page.goto("/en/studio/work/forge-engineering");
  await expect(page.getByText("Concept project").first()).toBeVisible();
});

test("Engineering ↔ Studio navigáció mindkét irányban", async ({ page }) => {
  await page.goto("/hu");
  await page.getByRole("navigation", { name: "Fő navigáció" }).getByRole("link", { name: "Web Studio" }).click();
  await expect(page).toHaveURL(/\/hu\/studio$/);

  const studioNav = page.getByRole("navigation", { name: "Studio navigáció" });
  await studioNav.getByRole("link", { name: "Szolgáltatások" }).click();
  await expect(page).toHaveURL(/\/hu\/studio\/services$/);
  await expect(studioNav.getByRole("link", { name: "Szolgáltatások" })).toHaveAttribute("aria-current", "page");
  await studioNav.getByRole("link", { name: "Munkáink" }).click();
  await expect(page).toHaveURL(/\/hu\/studio\/work$/);

  await page.getByRole("banner").getByRole("link", { name: "Fejlesztői portfólió" }).click();
  await expect(page).toHaveURL(/\/hu$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Két fejlesztő.");
});

test("a fejlesztői főoldalon két belépési irány, választóképernyő nélkül, a kiemelt Studio-munkával", async ({ page }) => {
  await page.goto("/hu");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Két fejlesztő.");
  const paths = page.getByRole("region", { name: "Fejlesztés és webdesign egy csapattól" });
  await expect(paths.getByRole("link", { name: /Fejlesztői projektek/ })).toHaveAttribute("href", "/hu/projects");
  await expect(paths.locator('a[href="/hu/studio"]')).toHaveCount(1);
  await expect(paths.getByText("Válogatott Studio-munkák")).toBeVisible();
  await expect(paths.getByRole("link", { name: /NOVAMED Clinic/ })).toHaveAttribute("href", "/hu/studio/work/novamed-clinic");
  await expect(paths.getByRole("link", { name: /AUREL Estates/ })).toHaveAttribute("href", "/hu/studio/work/aurel-estates");
  await expect(paths.getByRole("link", { name: /FORGE Engineering/ })).toHaveAttribute("href", "/hu/studio/work/forge-engineering");
});

test("a nyelvváltó megtartja a Studio-oldalt", async ({ page }) => {
  await page.goto("/hu/studio/services");
  await page.getByRole("link", { name: "Váltás angol nyelvre" }).click();
  await expect(page).toHaveURL(/\/en\/studio\/services$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Services");
});

test("szolgáltatási oldal: hat szolgáltatás, igények és funkciók, kapcsolódó referenciák csak ahol van, nincs ár", async ({ page }) => {
  await page.goto("/hu/studio/services");
  const services = page.locator("main section[id]");
  await expect(services).toHaveCount(6);
  await expect(page.getByRole("heading", { level: 2, name: "Webshopfejlesztés" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Tipikus üzleti igények" })).toHaveCount(6);
  // Kapcsolódó referencia csak ott jelenik meg, ahol van publikált munka (NOVAMED: 3 szolgáltatás).
  await expect(page.getByRole("heading", { name: "Kapcsolódó referenciák" })).toHaveCount(3);
  await expect(page.locator("#webshops").getByRole("heading", { name: "Kapcsolódó referenciák" })).toHaveCount(0);
  await expect(page.locator("#interactive").getByRole("link", { name: "NOVAMED Clinic", exact: true })).toHaveAttribute("href", "/hu/studio/work/novamed-clinic");
  await expect(page.getByText(/\bFt\b|HUF|€/)).toHaveCount(0);
  await page.locator("#webshops").getByRole("link", { name: "Érdeklődöm erről" }).click();
  await expect(page).toHaveURL(/\/hu\/studio\/contact\?service=webshops$/);
  await expect(page.getByText("Érdeklődés a következő szolgáltatás iránt: Webshopfejlesztés")).toBeVisible();
});

test("kapcsolatfelvétel: a leírás helyben áll össze, másolható, és levélként mindkét fejlesztőnek megy", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/hu/studio/contact");
  await expect(page.getByRole("button", { name: "Üzenet küldése" })).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Megnyitás levelezőprogramban" })).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "Az online üzenetküldés még nem érhető el" })).toHaveCount(0);
  const copy = page.getByRole("button", { name: "Leírás másolása" });
  await expect(copy).toBeDisabled();

  await page.getByLabel("Vállalkozás neve").fill("Teszt Kft.");
  await page.getByLabel("Projekt típusa").selectOption("webshop");
  await page.getByLabel("Online termékértékesítés").check();
  await page.getByLabel("E-mail-cím").fill("rossz-cim");
  await page.getByLabel("E-mail-cím").blur();
  await expect(page.getByText("Kérjük, érvényes e-mail-címet adjon meg.")).toBeVisible();
  await expect(page.getByLabel("E-mail-cím")).toHaveAttribute("aria-invalid", "true");

  const brief = page.getByTestId("studio-brief");
  await expect(brief).toContainText("Vállalkozás: Teszt Kft.");
  await expect(brief).toContainText("Projekt típusa: Webáruház");
  await expect(brief).toContainText("Igényelt funkciók: Online termékértékesítés");
  await copy.click();
  await expect(page.getByText("A leírás a vágólapra került.")).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain("Teszt Kft.");
  const mailto = page.getByRole("link", { name: "Megnyitás levelezőprogramban" });
  await expect(mailto).toHaveAttribute("href", /^mailto:komar\.csaba05@gmail\.com,herr\.milan\.boldi@gmail\.com\?subject=.*Teszt%20Kft\./);
});

test("ismeretlen referencia-azonosító nem előválaszt semmit", async ({ page }) => {
  await page.goto("/hu/studio/contact?project=nincs-ilyen");
  await expect(page.getByText(/Hivatkozott referencia/)).toHaveCount(0);
});

test("nem létező referencia és ismeretlen Studio-útvonal: Studio-arculatú 404", async ({ page }) => {
  for (const path of ["/hu/studio/work/nincs-ilyen", "/en/studio/work/fixture-alpha", "/hu/studio/ismeretlen"]) {
    const response = await page.goto(path);
    expect(response?.status(), path).toBe(404);
    await expect(page.getByRole("navigation", { name: /Studio navig|Studio navigation/ })).toBeVisible();
  }
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Ez az oldal nem található.");
});

test("sitemap: a Studio oldalai és a publikált referencia szerepelnek, tesztadat nem", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  for (const path of [
    "/hu/studio",
    "/en/studio/work",
    "/hu/studio/services",
    "/en/studio/contact",
    "/hu/studio/work/novamed-clinic",
    "/en/studio/work/novamed-clinic",
    "/hu/studio/work/aurel-estates",
    "/en/studio/work/aurel-estates",
    "/hu/studio/work/forge-engineering",
    "/en/studio/work/forge-engineering",
    "/hu/studio/work/noir",
    "/en/studio/work/noir",
    "/hu/studio/work/apex-combat-club",
    "/en/studio/work/apex-combat-club",
  ]) {
    expect(xml).toContain(`${path}</loc>`);
  }
  expect(xml).not.toContain("fixture-");
  expect(xml).toContain("/hu/projects/stockflow");
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).not.toContain("Disallow: /hu/studio");
});

test("csökkentett mozgás: a Studio animációi azonnal lefutnak, a tartalom látható", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/hu/studio");
  const duration = await page.locator(".studio-line-in").first().evaluate((el) => getComputedStyle(el).animationDuration);
  expect(parseFloat(duration)).toBeLessThan(0.01);
  await page.getByRole("heading", { name: "Hogyan dolgozunk" }).scrollIntoViewIfNeeded();
  await expect(page.getByRole("heading", { name: "Igényfelmérés" })).toBeVisible();
});

for (const path of ["/hu/studio", "/en/studio/work", "/hu/studio/work/novamed-clinic", "/en/studio/work/novamed-clinic", "/hu/studio/work/aurel-estates", "/en/studio/work/aurel-estates", "/hu/studio/work/forge-engineering", "/en/studio/work/forge-engineering", "/hu/studio/services", "/hu/studio/contact", "/hu/studio/work/nincs-ilyen"]) {
  test(`${path}: nincs súlyos akadálymentességi hiba`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(path);
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 50));
      }
    });
    await page.waitForTimeout(800);
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
    const serious = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
    expect(serious.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`)).toEqual([]);
  });
}

test("Studio: az ugrólink a tartalomra visz, a fejléc billentyűzettel bejárható", async ({ page }) => {
  await page.goto("/hu/studio");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Ugrás a tartalomhoz" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: /csaba\+milán \/ studio/ })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("navigation", { name: "Studio navigáció" }).getByRole("link", { name: "Studio" })).toBeFocused();
});

test("nyelvváltáskor megmarad a referencia és a szolgáltatás", async ({ page }) => {
  const query = "?project=noir&service=web-design";
  await page.goto("/hu/studio/contact" + query);
  const switcher = page.getByRole("link", { name: "Váltás angol nyelvre" });
  await expect(switcher).toHaveAttribute("href", "/en/studio/contact" + query);
  await switcher.click();
  await expect(page).toHaveURL("/en/studio/contact" + query);
  await expect(page.getByTestId("studio-brief")).toContainText("NOIR");
});

test("küldési végpont Gmail-beállítás nélkül nem küld (503)", async ({ request }) => {
  const response = await request.post("/api/studio-brief", {
    data: { email: "teszt@example.com", summary: "Teszt" },
  });
  expect(response.status()).toBe(503);
});
