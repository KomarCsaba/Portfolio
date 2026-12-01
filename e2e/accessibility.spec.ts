import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const pages = [
  "/hu",
  "/en/projects",
  "/hu/projects/stockflow",
  "/en/projects/logscope",
  "/hu/developers",
  "/en/developers/csaba",
  "/hu/contact",
];

for (const path of pages) {
  test(`${path}: nincs súlyos akadálymentességi hiba`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(path);
    // A görgetésre megjelenő elemek is kerüljenek a vizsgálatba.
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 50));
      }
    });
    await page.waitForTimeout(800);

    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
    const serious = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
    expect(serious.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`)).toEqual([]);
  });
}

test("billentyűzettel elérhető az ugrólink és a navigáció", async ({ page }) => {
  await page.goto("/hu");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Ugrás a tartalomhoz" });
  await expect(skip).toBeFocused();
  await expect(skip).toBeVisible();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main$/);
});
