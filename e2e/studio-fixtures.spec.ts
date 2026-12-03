import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

// Web Studio izolált tesztadatokkal (STUDIO_FIXTURES=1 build, 3201-es port).
// Publikált: Alpha (teljes), Beta (minimális), Gamma (nem kiemelt), Delta (ügyfélprojekt).
// Rejtett: Draft (vázlat, kiemeltnek jelölve), Archived.

test("a főoldal kiemelt munkái: csak a publikált, kiemelt referenciák, sorrendben", async ({ page }) => {
  await page.goto("/hu/studio");
  const section = page.getByRole("region", { name: "Válogatott munkáink" });
  await expect(section).toBeVisible();
  const titles = await section.getByRole("heading", { level: 3 }).allTextContents();
  expect(titles).toEqual(["Fixture Alpha", "Fixture Beta", "Fixture Delta"]);
  await expect(page.getByText("Fixture Draft")).toHaveCount(0);
  await expect(page.getByText("Fixture Archived")).toHaveCount(0);
  await expect(page.getByRole("main").getByRole("link", { name: /^Munkáink/ })).toHaveAttribute("href", "/hu/studio/work");
});

test("a fejlesztői főoldal Studio-blokkja automatikusan mutatja a kiemelt referenciákat", async ({ page }) => {
  await page.goto("/hu");
  await expect(page.getByText("Válogatott Studio-munkák")).toBeVisible();
  await expect(page.getByRole("link", { name: /Fixture Alpha/ })).toHaveAttribute("href", "/hu/studio/work/fixture-alpha");
});

test("katalógus: négy publikált referencia, vázlat és archivált nélkül; szűrés iparág és típus szerint", async ({ page }) => {
  await page.goto("/hu/studio/work");
  const cards = page.getByRole("main").locator("li:not([hidden]) article");
  await expect(cards).toHaveCount(4);
  await expect(page.getByText("Fixture Draft")).toHaveCount(0);

  const filters = page.getByRole("group", { name: "Referenciák szűrése" });
  await filters.getByRole("button", { name: "Építőipar" }).click();
  await expect(cards).toHaveCount(2);
  await expect(filters.getByText("2 referencia")).toBeVisible();
  await filters.getByRole("button", { name: "Újratervezés" }).click();
  await expect(cards).toHaveCount(1);
  await expect(cards.first()).toContainText("Fixture Delta");
  await expect(cards.first().locator("..")).toHaveCSS("margin-top", "0px");
  await filters.getByRole("button", { name: "Webáruház" }).click();
  await expect(cards).toHaveCount(0);
  await expect(page.getByText("Nincs a szűrésnek megfelelő referencia.")).toBeVisible();
  await filters.getByRole("button", { name: "Szűrők törlése" }).click();
  await expect(cards).toHaveCount(4);
});

test("vázlat és archivált referencia közvetlen URL-en sem érhető el", async ({ page }) => {
  for (const slug of ["fixture-draft", "fixture-archived"]) {
    const response = await page.goto(`/hu/studio/work/${slug}`);
    expect(response?.status(), slug).toBe(404);
  }
});

test("teljes referenciaoldal: minden szakasz, ellenőrzött élő link, esettanulmány-hivatkozás, megosztási kép", async ({ page }) => {
  await page.goto("/hu/studio/work/fixture-alpha");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Fixture Alpha");
  await expect(page).toHaveTitle(/Fixture Alpha/);
  await expect(page.locator("#concept-title")).toHaveText("Fixture Alpha");
  await expect(page.getByText("Projektkoncepció").first()).toBeVisible();
  for (const heading of ["Vizuális identitás", "Asztali és mobilos nézetek", "Fő funkciók", "Aloldalak és részletek", "Technológia"]) {
    await expect(page.getByRole("heading", { level: 2, name: new RegExp(heading) }).first()).toBeVisible();
  }
  await expect(page.getByRole("definition").filter({ hasText: "Koncepcióprojekt" })).toBeVisible();
  const live = page.getByRole("link", { name: /Weboldal megnyitása/ });
  await expect(live).toHaveAttribute("href", "https://example.com/");
  await expect(live).toHaveAttribute("target", "_blank");
  await expect(live).toHaveAttribute("rel", /noopener/);
  await expect(page.getByText(/Elérhetőség ellenőrizve: 2026\. december 1\./)).toBeVisible();
  await expect(page.getByRole("link", { name: /Technikai esettanulmány/ })).toHaveAttribute("href", "/hu/projects/muszakiworld");
  await expect(page.getByText("#947445")).toBeVisible();
  await expect(page.getByText("Fixture Serif")).toBeVisible();
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /\/studio\/__fixtures__\/cover\.png$/);
  // Nincs automatikusan betöltött élő iframe.
  await expect(page.locator("iframe")).toHaveCount(0);

  await page.getByRole("link", { name: "Ajánlatkérés" }).click();
  await expect(page).toHaveURL(/\/hu\/studio\/contact\?project=fixture-alpha$/);
  await expect(page.getByText("Hivatkozott referencia: Fixture Alpha", { exact: true })).toBeVisible();
  await expect(page.getByTestId("studio-brief")).toContainText("Hivatkozott referencia: Fixture Alpha");
});

test("minimális referencia: az opcionális szakaszok és az élő link elmaradnak", async ({ page }) => {
  await page.goto("/hu/studio/work/fixture-beta");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Fixture Beta");
  for (const heading of ["Vizuális identitás", "Asztali és mobilos nézetek", "Fő funkciók", "Aloldalak és részletek", "Technológia"]) {
    await expect(page.getByRole("heading", { name: new RegExp(heading) })).toHaveCount(0);
  }
  await expect(page.getByRole("link", { name: /Weboldal megnyitása/ })).toHaveCount(0);
  await expect(page.getByText(/Élő weboldal/)).toHaveCount(0);
  await expect(page.getByRole("heading", { name: /Hasonló weboldalt szeretne a\(z\) kereskedelem területén/ })).toBeVisible();
});

test("galéria: lightbox billentyűzettel és érintéses lapozással, a fókusz visszatér", async ({ page }) => {
  await page.goto("/hu/studio/work/fixture-alpha");
  const trigger = page.getByRole("button", { name: "Kép megnyitása nagyban: Tesztkép: asztali A" });
  await trigger.click();
  const dialog = page.getByRole("dialog", { name: "Képgaléria" });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByText("1 / 2")).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(dialog.getByText("2 / 2")).toBeVisible();
  await expect(dialog.getByText("Tesztképaláírás: teljes oldal")).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(dialog.getByText("1 / 2")).toBeVisible();

  // Érintéses húzás balra → következő kép.
  const surface = dialog.locator("> div").first();
  const box = (await surface.boundingBox())!;
  const y = box.y + box.height / 2;
  await surface.dispatchEvent("pointerdown", { pointerType: "touch", clientX: box.x + box.width * 0.7, clientY: y });
  await surface.dispatchEvent("pointerup", { pointerType: "touch", clientX: box.x + box.width * 0.2, clientY: y });
  await expect(dialog.getByText("2 / 2")).toBeVisible();

  // Bezáráskor a fókusz a galériát megnyitó bélyegképre kerül.
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();

  await trigger.click();
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
});

test("szolgáltatások: a kapcsolódó publikált referenciák megjelennek, vázlat nem", async ({ page }) => {
  await page.goto("/hu/studio/services");
  const webshops = page.locator("#webshops");
  await expect(webshops.getByRole("heading", { name: "Kapcsolódó referenciák" })).toBeVisible();
  await expect(webshops.getByText("Fixture Beta")).toBeVisible();
  await expect(page.locator("#maintenance").getByRole("heading", { name: "Kapcsolódó referenciák" })).toHaveCount(0);
  await expect(page.getByText("Fixture Draft")).toHaveCount(0);
});

test("kapcsolódó munkák a referenciaoldalon", async ({ page }) => {
  await page.goto("/hu/studio/work/fixture-delta");
  const related = page.getByRole("region", { name: "Kapcsolódó munkák" });
  await expect(related.getByRole("heading", { name: "Fixture Alpha" })).toBeVisible();
  await expect(page.getByText("Ügyfélprojekt", { exact: true })).toBeVisible();
});

test("sitemap: csak a publikált referenciák", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  for (const slug of ["fixture-alpha", "fixture-beta", "fixture-gamma", "fixture-delta"]) {
    expect(xml).toContain(`/hu/studio/work/${slug}</loc>`);
    expect(xml).toContain(`/en/studio/work/${slug}</loc>`);
  }
  expect(xml).not.toContain("fixture-draft");
  expect(xml).not.toContain("fixture-archived");
});

for (const path of ["/hu/studio", "/hu/studio/work", "/hu/studio/work/fixture-alpha", "/en/studio/work/fixture-beta"]) {
  test(`${path} (tesztadatokkal): nincs súlyos akadálymentességi hiba`, async ({ page }) => {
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

test("függőben lévő kérés alatt zárolja az űrlapot, hiba után újrapróbálható", async ({ page }) => {
  let release!: () => void;
  const pending = new Promise<void>((resolve) => { release = resolve; });
  let attempts = 0;
  await page.route("**/api/test-brief", async (route) => {
    attempts++;
    await pending;
    await route.fulfill({ status: attempts === 1 ? 503 : 200, body: "" });
  });
  await page.goto("/hu/studio/contact");
  const description = page.locator('textarea[name="description"]');
  const submit = page.locator('button[type="submit"]');
  await page.locator('input[name="email"]').fill("teszt@example.com");
  await description.fill("Első változat");
  await submit.click();
  try {
    await expect.poll(() => attempts).toBe(1);
    await expect(description).toBeDisabled();
    await expect(submit).toBeDisabled();
    await page.locator("form").evaluate((form: HTMLFormElement) => form.requestSubmit());
  } finally {
    release();
  }
  await expect(description).toBeEnabled();
  await description.fill("Javított változat");
  await submit.click();
  await expect.poll(() => attempts).toBe(2);
  await expect(submit).toBeEnabled();
});

test("küldés e-mail-cím nélkül nem indul el, a hiba a mezőnél jelenik meg", async ({ page }) => {
  let attempts = 0;
  await page.route("**/api/test-brief", async (route) => {
    attempts++;
    await route.fulfill({ status: 200, body: "" });
  });
  await page.goto("/hu/studio/contact");
  // Bekapcsolt küldésnél a szövegek nem állítják, hogy minden mező opcionális, vagy hogy semmi sem kerül elküldésre.
  await expect(page.getByText("Csak az e-mail-cím kötelező", { exact: false })).toBeVisible();
  await expect(page.getByText("Egyik mező sem kötelező", { exact: false })).toHaveCount(0);
  await expect(page.getByText("Csak az „Üzenet küldése” gombbal jut el hozzánk", { exact: false })).toBeVisible();
  await expect(page.getByLabel("E-mail-cím (kötelező)")).toHaveAttribute("aria-required", "true");
  await page.locator('textarea[name="description"]').fill("Leírás e-mail nélkül");
  await page.locator('button[type="submit"]').click();
  await expect(page.getByText("Kérjük, adja meg az e-mail-címét, hogy válaszolni tudjunk.")).toBeVisible();
  await expect(page.locator('input[name="email"]')).toHaveAttribute("aria-invalid", "true");
  expect(attempts).toBe(0);
  await expect(page.locator('input[name="homepage"]')).toHaveCount(1);
});
