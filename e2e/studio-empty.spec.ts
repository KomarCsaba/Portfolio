import { expect, test } from "@playwright/test";

// Web Studio üres referenciakatalógussal (STUDIO_EMPTY_CATALOG=1 build, 3203-as port):
// referenciák nélkül nem jelenhet meg üres galéria, üres kiemelt lista vagy „Munkáink” gomb.

test("a Studio főoldala: fő üzenet, kapcsolat CTA, referenciák nélkül nincs „Munkáink” gomb és üres galéria", async ({ page }) => {
  await page.goto("/hu/studio");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Weboldalak, amelyekre emlékeznek.");
  await expect(page.getByText("csaba+milán / studio — Webdesign és webfejlesztés")).toBeVisible();
  const main = page.getByRole("main");
  await expect(main.getByRole("link", { name: "Beszéljünk a projektjéről" })).toHaveAttribute("href", "/hu/studio/contact");
  await expect(main.getByRole("link", { name: /^Munkáink/ })).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "Válogatott munkáink" })).toHaveCount(0);
  await expect(main.locator("img")).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "Építsük meg a következő weboldalát." })).toBeVisible();

  await page.goto("/en/studio");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Websites worth remembering.");
  await expect(page.getByRole("heading", { name: "Let's build your next website." })).toBeVisible();
});

test("üres referenciakatalógus: kulturált üres állapot kapcsolattal és visszalinkkel", async ({ page }) => {
  await page.goto("/hu/studio/work");
  await expect(page.getByRole("heading", { name: "Válogatott munkáink hamarosan elérhetők." })).toBeVisible();
  await expect(page.getByRole("main").getByRole("link", { name: "Kapcsolatfelvétel" })).toHaveAttribute("href", "/hu/studio/contact");
  await expect(page.getByRole("link", { name: "Vissza a Studio főoldalára" })).toHaveAttribute("href", "/hu/studio");
  await expect(page.getByRole("article")).toHaveCount(0);
  await expect(page.getByRole("group", { name: "Referenciák szűrése" })).toHaveCount(0);
});

test("a fejlesztői főoldalon két belépési irány, kiemelt Studio-munkák nélkül", async ({ page }) => {
  await page.goto("/hu");
  const paths = page.getByRole("region", { name: "Fejlesztés és webdesign egy csapattól" });
  await expect(paths.getByRole("link", { name: /Fejlesztői projektek/ })).toHaveAttribute("href", "/hu/projects");
  await expect(paths.getByRole("link", { name: /Web Studio/ })).toHaveAttribute("href", "/hu/studio");
  await expect(paths.getByText("Válogatott Studio-munkák")).toHaveCount(0);
});

test("szolgáltatások referencia nélkül: nincs referenciablokk", async ({ page }) => {
  await page.goto("/hu/studio/services");
  await expect(page.getByRole("heading", { name: "Kapcsolódó referenciák" })).toHaveCount(0);
});

test("sitemap üres katalógusnál: a Studio oldalai igen, referenciaoldal nem", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  for (const path of ["/hu/studio", "/en/studio/work", "/hu/studio/services", "/en/studio/contact"]) {
    expect(xml).toContain(`${path}</loc>`);
  }
  expect(xml).not.toContain("/studio/work/");
});
