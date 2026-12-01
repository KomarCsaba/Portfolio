import { expect, test } from "@playwright/test";

test.describe("projektlista", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/hu/projects");
  });

  test("minden projekt megjelenik, a kiemeltek jelölve", async ({ page }) => {
    const list = page.locator("main ul").last();
    await expect(page.getByRole("status")).toHaveText("3 projekt");
    await expect(list.getByRole("heading", { level: 2 })).toHaveText(["StockFlow", "LogScope", "Műszakiworld"]);
    await expect(list.getByText("Kiemelt")).toHaveCount(2);
  });

  test("keresés projektnév alapján", async ({ page }) => {
    await page.getByLabel("Keresés projektnév alapján").fill("scope");
    await expect(page.getByRole("status")).toHaveText("1 projekt");
    await expect(page.getByRole("heading", { level: 2, name: "LogScope" })).toBeVisible();

    await page.getByLabel("Keresés projektnév alapján").fill("nincs ilyen");
    await expect(page.getByText("Nincs a feltételeknek megfelelő projekt.")).toBeVisible();
    await page.getByRole("button", { name: "Szűrők törlése" }).click();
    await expect(page.getByRole("status")).toHaveText("3 projekt");
  });

  test("szűrés kategória, technológia és állapot szerint", async ({ page }) => {
    const category = page.getByRole("group", { name: "Kategória" });
    await category.getByRole("button", { name: "E-commerce" }).click();
    await expect(category.getByRole("button", { name: "E-commerce" })).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByRole("status")).toHaveText("1 projekt");
    await category.getByRole("button", { name: "Mind" }).click();

    await page.getByRole("group", { name: "Technológia" }).getByRole("button", { name: "PostgreSQL" }).click();
    await expect(page.getByRole("heading", { level: 2 })).toHaveText(["StockFlow"]);

    await page.getByRole("button", { name: "Szűrők törlése" }).click();
    await page.getByRole("group", { name: "Állapot" }).getByRole("button", { name: "Fejlesztés alatt" }).click();
    await expect(page.getByRole("heading", { level: 2 })).toHaveText(["Műszakiworld"]);
  });

  test("a projektkártya a részletes oldalra visz, a képek betöltődnek", async ({ page }) => {
    await page.getByRole("link", { name: /StockFlow/ }).first().click();
    await expect(page).toHaveURL(/\/hu\/projects\/stockflow$/);
    const cover = page.locator("main img").first();
    await expect(cover).toBeVisible();
    await expect.poll(() => cover.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  });
});

test.describe("esettanulmányok", () => {
  test("a StockFlow oldalon minden kitöltött szakasz megjelenik", async ({ page }) => {
    await page.goto("/hu/projects/stockflow");
    for (const heading of [
      "Probléma és megoldás",
      "Főbb funkciók",
      "Technológiai stack",
      "Architektúra",
      "Adatbázis-tervezés",
      "Mérnöki kihívások",
      "Tesztelés és minőségbiztosítás",
      "Képernyőképek",
    ]) {
      await expect(page.getByRole("heading", { level: 2, name: heading })).toBeVisible();
    }
    await expect(page.getByRole("img", { name: /StockFlow architektúrája/ })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Kapcsolódó projektek" })).toBeVisible();
  });

  test("a LogScope oldal valódi terminálkimenetet és mérési adatokat mutat", async ({ page }) => {
    await page.goto("/en/projects/logscope");
    await expect(page.locator("pre").first()).toContainText("IPs with at least 3 responses of 401/403");
    await expect(page.getByRole("heading", { level: 2, name: "Performance measurements" })).toBeVisible();
    await expect(page.getByText("Source: bench/follow-baseline.pl")).toBeVisible();
  });

  test("a hiányzó szakaszok automatikusan kimaradnak", async ({ page }) => {
    await page.goto("/hu/projects/muszakiworld");
    await expect(page.getByText("A projekt fejlesztés alatt áll.")).toBeVisible();
    for (const heading of ["Architektúra", "Képernyőképek", "Teljesítménymérés", "Főbb funkciók"]) {
      await expect(page.getByRole("heading", { level: 2, name: heading })).toHaveCount(0);
    }
    await expect(page.getByRole("main").getByRole("link", { name: /GitHub/ })).toHaveCount(0);
  });
});

test.describe("képernyőkép-galéria", () => {
  test("megnyitás, lapozás billentyűzettel, bezárás", async ({ page }) => {
    await page.goto("/hu/projects/stockflow");
    const trigger = page.getByRole("button", { name: /Kép megnyitása nagyban: Rendelések listája/ });
    await trigger.click();

    const dialog = page.getByRole("dialog", { name: "Képernyőkép-galéria" });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByText("2 / 5")).toBeVisible();

    await page.keyboard.press("ArrowRight");
    await expect(dialog.getByText("3 / 5")).toBeVisible();
    await dialog.getByRole("button", { name: "Előző kép" }).click();
    await expect(dialog.getByText("2 / 5")).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();
  });
});

test.describe("fejlesztői profilok", () => {
  test("a projektek a hozzájárulások alapján kerülnek a profilokra", async ({ page }) => {
    await page.goto("/hu/developers/csaba");
    const projects = page.getByRole("region", { name: "Projektek" });
    await expect(projects.getByRole("link")).toHaveCount(2);
    await expect(projects.getByText("StockFlow")).toBeVisible();
    await expect(projects.getByText("Műszakiworld")).toHaveCount(0);
  });

  test("a kitöltetlen profil nem mutat üres mezőket", async ({ page }) => {
    await page.goto("/hu/developers/milan");
    await expect(page.getByText("A profil részletei hamarosan felkerülnek.")).toBeVisible();
    for (const heading of ["Tanulmányok", "Szakmai tapasztalat", "Technológiák"]) {
      await expect(page.getByRole("heading", { name: heading })).toHaveCount(0);
    }
  });
});
