import { expect, test } from "@playwright/test";

// Kikapcsolt Studio (STUDIO_ENABLED=false build, 3202-es port): a fejlesztői portfólió
// változatlanul működik, a Studio sehol nem jelenik meg és közvetlen URL-en sem érhető el.

test("a Studio-útvonalak 404-et adnak", async ({ page }) => {
  for (const path of ["/hu/studio", "/en/studio/work", "/hu/studio/services", "/hu/studio/contact", "/hu/studio/work/barmi"]) {
    const response = await page.goto(path);
    expect(response?.status(), path).toBe(404);
  }
});

test("nincs Studio-link a navigációban és a főoldalon, a portfólió működik", async ({ page }) => {
  const response = await page.goto("/hu");
  expect(response?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Két fejlesztő.");
  await expect(page.getByRole("link", { name: "Web Studio" })).toHaveCount(0);
  await expect(page.locator('a[href*="/studio"]')).toHaveCount(0);
  await page.getByRole("navigation", { name: "Fő navigáció" }).getByRole("link", { name: "Szoftverprojektek" }).click();
  await expect(page).toHaveURL(/\/hu\/projects$/);
});

test("a sitemap nem tartalmaz Studio-útvonalat", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  expect(xml).not.toContain("/studio");
  expect(xml).toContain("/hu/projects/stockflow");
});
