import { expect, test } from "@playwright/test";

test.describe("projektlista", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/hu/projects");
  });

  test("minden projekt megjelenik, a kiemeltek jelölve", async ({ page }) => {
    const list = page.locator("main ul").last();
    await expect(page.getByRole("status")).toHaveText("3 projekt");
    await expect(list.getByRole("heading", { level: 2 })).toHaveText(["StockFlow", "LogScope", "Műszakiworld"]);
    await expect(list.getByText("Kiemelt")).toHaveCount(3);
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
    await expect(page.getByRole("heading", { level: 2 })).toHaveText(["StockFlow", "Műszakiworld"]);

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
    // A LogScope-nak nincs adatbázis-, képernyőkép- és hozzájárulás-szakasza.
    await page.goto("/hu/projects/logscope");
    for (const heading of ["Adatbázis-tervezés", "Képernyőképek", "Hozzájárulások"]) {
      await expect(page.getByRole("heading", { level: 2, name: heading })).toHaveCount(0);
    }
    await expect(page.getByText("A projekt fejlesztés alatt áll.")).toHaveCount(0);
  });

  test("a fejlesztés alatti projekt jelölve, a hozzájárulások fejlesztőnként", async ({ page }) => {
    await page.goto("/hu/projects/muszakiworld");
    await expect(page.getByText("A projekt fejlesztés alatt áll.")).toBeVisible();
    const contributions = page.getByRole("region", { name: "Hozzájárulások" });
    await expect(contributions.getByRole("link", { name: "Boldi Milán" })).toBeVisible();
    await expect(contributions.getByRole("link", { name: "Komar Csaba" })).toBeVisible();
    await expect(page.getByRole("main").getByRole("link", { name: /Forráskód a GitHubon/ }).first()).toHaveAttribute(
      "href",
      "https://github.com/Herrmylan/webshop",
    );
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

    await page.keyboard.press("ArrowLeft");
    await expect(dialog.getByText("1 / 5")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();
  });
});

test.describe("fejlesztői profilok", () => {
  test("a projektek a hozzájárulások alapján kerülnek a profilokra", async ({ page }) => {
    await page.goto("/hu/developers/csaba");
    const projects = page.getByRole("region", { name: "Projektek" });
    await expect(projects.getByRole("link")).toHaveCount(3);
    await expect(projects.getByText("StockFlow")).toBeVisible();

    // Milánnál csak az a projekt jelenik meg, amelyen dolgozott.
    await page.goto("/hu/developers/milan");
    const milanProjects = page.getByRole("region", { name: "Projektek" });
    await expect(milanProjects.getByRole("link")).toHaveCount(1);
    await expect(milanProjects.getByText("Műszakiworld", { exact: true })).toBeVisible();
    await expect(milanProjects.getByText("Szerep: Backend-fejlesztő")).toBeVisible();
  });

  test("a kitöltetlen mezők nem jelennek meg a profilon", async ({ page }) => {
    await page.goto("/hu/developers/milan");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Boldi Milán");
    await expect(page.getByRole("heading", { name: "Technológiák" })).toBeVisible();
    for (const heading of ["Tanulmányok", "Szakmai tapasztalat", "Szakmai érdeklődés"]) {
      await expect(page.getByRole("heading", { name: heading })).toHaveCount(0);
    }
    await expect(page.getByText("A profil részletei hamarosan felkerülnek.")).toHaveCount(0);
  });
});
