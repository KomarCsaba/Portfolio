import { expect, test } from "@playwright/test";

// A Studio mobilnézete (a „mobile” projekt futtatja, Pixel 7).

test("Studio mobilmenü: megnyílik, Escape-re bezárul, navigál, visszavisz a fejlesztői portfólióhoz", async ({ page }) => {
  await page.goto("/hu/studio");
  const toggle = page.getByRole("button", { name: "Menü megnyitása" });
  await toggle.click();
  const menu = page.locator("#studio-mobile-nav");
  await expect(menu).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(toggle).toBeFocused();

  await toggle.click();
  await menu.getByRole("link", { name: /Szolgáltatások/ }).click();
  await expect(page).toHaveURL(/\/hu\/studio\/services$/);
  await expect(menu).toBeHidden();

  await page.getByRole("button", { name: "Menü megnyitása" }).click();
  await menu.getByRole("link", { name: /Fejlesztői portfólió/ }).click();
  await expect(page).toHaveURL(/\/hu$/);
});

test("a Studio menügombja megfelelő érintési célméretű", async ({ page }) => {
  await page.goto("/hu/studio");
  const box = await page.getByRole("button", { name: "Menü megnyitása" }).boundingBox();
  expect(box!.width).toBeGreaterThanOrEqual(44);
  expect(box!.height).toBeGreaterThanOrEqual(44);
});

for (const path of ["/hu/studio", "/en/studio", "/hu/studio/work", "/hu/studio/work/novamed-clinic", "/hu/studio/work/aurel-estates", "/hu/studio/work/forge-engineering", "/hu/studio/services", "/en/studio/services", "/hu/studio/contact"]) {
  test(`${path}: nincs vízszintes görgetés mobilon`, async ({ page }) => {
    await page.goto(path);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });
}
