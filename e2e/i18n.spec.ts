import { expect, test } from "@playwright/test";

test("a nyelvváltó megtartja az aktuális oldalt", async ({ page }) => {
  await page.goto("/hu/projects/logscope");
  await expect(page.locator("html")).toHaveAttribute("lang", "hu");

  await page.getByRole("link", { name: "Váltás angol nyelvre" }).click();
  await expect(page).toHaveURL(/\/en\/projects\/logscope$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.getByRole("link", { name: "All projects" })).toBeVisible();

  await page.getByRole("link", { name: "Switch to Hungarian" }).click();
  await expect(page).toHaveURL(/\/hu\/projects\/logscope$/);
});

test("canonical és hreflang metaadatok minden nyelvhez", async ({ page }) => {
  await page.goto("/en/developers/csaba");
  const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
  expect(canonical).toMatch(/\/en\/developers\/csaba$/);

  for (const lang of ["hu", "en", "x-default"]) {
    const alt = page.locator(`link[rel="alternate"][hreflang="${lang}"]`);
    await expect(alt).toHaveCount(1);
  }
  await expect(page.locator('link[rel="alternate"][hreflang="hu"]')).toHaveAttribute(
    "href",
    /\/hu\/developers\/csaba$/,
  );
  await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute("content", "en_GB");
});

test("minden felhasználói szöveg lefordítva jelenik meg", async ({ page }) => {
  await page.goto("/en");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Two developers.");
  await expect(page.getByRole("link", { name: "View projects" })).toBeVisible();

  await page.goto("/hu");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Két fejlesztő.");
  await expect(page.getByRole("link", { name: "Projektek megtekintése" })).toBeVisible();
});
