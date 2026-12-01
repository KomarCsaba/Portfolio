import { expect, test } from "@playwright/test";

const pages = [
  "/hu",
  "/en",
  "/hu/projects",
  "/en/projects",
  "/hu/projects/stockflow",
  "/en/projects/logscope",
  "/hu/projects/muszakiworld",
  "/hu/developers",
  "/en/developers/csaba",
  "/hu/developers/milan",
  "/hu/contact",
  "/en/contact",
];

test("a gyökér a böngésző nyelve szerinti változatra irányít", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/(hu|en)$/);
});

for (const path of pages) {
  test(`${path} betölt, egyetlen h1-gyel és egyedi címmel`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page).toHaveTitle(/.+/);
    const description = await page.locator('meta[name="description"]').getAttribute("content");
    expect(description?.length).toBeGreaterThan(20);
  });
}

test("a fő navigáció minden linkje működik", async ({ page }) => {
  await page.goto("/hu");
  const nav = page.getByRole("navigation", { name: "Fő navigáció" });

  await nav.getByRole("link", { name: "Projektek" }).click();
  await expect(page).toHaveURL(/\/hu\/projects$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Projektek");

  await nav.getByRole("link", { name: "Fejlesztők" }).click();
  await expect(page).toHaveURL(/\/hu\/developers$/);

  await nav.getByRole("link", { name: "Kapcsolat" }).click();
  await expect(page).toHaveURL(/\/hu\/contact$/);

  await nav.getByRole("link", { name: "Rólunk" }).click();
  await expect(page).toHaveURL(/\/hu#about$/);
  await expect(page.locator("#about")).toBeInViewport();
});

test("nincs hibás belső link egyik oldalon sem", async ({ page, request }) => {
  const seen = new Set<string>();
  for (const path of pages) {
    await page.goto(path);
    const hrefs = await page.$$eval("a[href^='/']", (links) => links.map((a) => a.getAttribute("href")!));
    hrefs.forEach((h) => seen.add(h.split("#")[0]!));
  }
  for (const href of seen) {
    const res = await request.get(href);
    expect(res.status(), href).toBe(200);
  }
});

test("a külső GitHub-linkek új lapon, biztonságosan nyílnak", async ({ page }) => {
  await page.goto("/hu/projects/stockflow");
  const github = page.getByRole("link", { name: /Forráskód a GitHubon/ }).first();
  await expect(github).toHaveAttribute("href", "https://github.com/KomarCsaba/StockFlow");
  await expect(github).toHaveAttribute("target", "_blank");
  await expect(github).toHaveAttribute("rel", /noopener/);
});

test("ismeretlen útvonal lokalizált 404-oldalt ad", async ({ page }) => {
  const response = await page.goto("/hu/nincs-ilyen-oldal");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Ez az oldal nem létezik.");

  const missingProject = await page.goto("/en/projects/does-not-exist");
  expect(missingProject?.status()).toBe(404);
});

test("sitemap.xml és robots.txt elérhető", async ({ request }) => {
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  const xml = await sitemap.text();
  expect(xml).toContain("/hu/projects/stockflow");
  expect(xml).toContain("/en/developers/milan");
  expect(xml).toContain('hreflang="en"');

  const robots = await request.get("/robots.txt");
  expect(await robots.text()).toContain("Sitemap:");
});
