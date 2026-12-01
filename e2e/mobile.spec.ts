import { expect, test } from "@playwright/test";

test("a mobilmenü megnyílik, navigál és Escape-re bezárul", async ({ page }) => {
  await page.goto("/en");
  const toggle = page.getByRole("button", { name: "Open menu" });
  await toggle.click();

  const menu = page.locator("#mobile-nav");
  await expect(menu).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(toggle).toBeFocused();

  await toggle.click();
  await menu.getByRole("link", { name: "Projects" }).click();
  await expect(page).toHaveURL(/\/en\/projects$/);
  await expect(menu).toBeHidden();
});

for (const path of ["/hu", "/hu/projects", "/en/projects/logscope", "/hu/projects/stockflow", "/hu/developers/csaba", "/hu/contact"]) {
  test(`${path}: nincs vízszintes görgetés mobilon`, async ({ page }) => {
    await page.goto(path);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });
}
