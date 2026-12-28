import { expect, test } from "@playwright/test";
import { language, pageLink, serve } from "./page.mjs";

for (const path of ["/", "/famous.html", "/cubes.html", "/cuboids.html", "/builder.html"]) {
  test(`the Docs link follows the chosen language on ${path}`, async ({ page }) => {
    await serve(page);
    await page.goto(`${path}?lang=ja`);
    const docs = page.locator('header nav > [data-say="pageDocs"]');
    await expect(docs).toHaveText("ドキュメント");
    await expect(docs).toHaveAttribute("href", "docs/ja/index.html");
    await language(page, "en");
    await expect(docs).toHaveText("Docs");
    await expect(docs).toHaveAttribute("href", "docs/index.html");
    await language(page, "ja");
    await (await pageLink(page, page.locator('[data-say="pageDocs"]'))).click();
    await expect(page).toHaveURL("/docs/ja/index.html");
    await expect(page.locator("html")).toHaveAttribute("lang", "ja");
    await expect(page.locator("h1")).toContainText("Twisty cube puzzle for the browser");
  });
}

test("How to play explains the cube in both languages, and More cubes leads to the other pages", async ({ page }) => {
  await serve(page);
  const facts = page.locator("#how .fam-facts dd");
  await page.goto("/?lang=en#how");
  await expect(facts).toHaveText(Array(8).fill(/[a-z]/));
  await expect(page.locator("footer")).toContainText("scrambled and solved by this package itself");
  await page.goto("/?lang=ja#how");
  await page.reload();
  await expect(facts).toHaveText(Array(8).fill(/[ぁ-ん]/));
  await page.locator("#tab-kinds").click();
  await expect(page.locator("#kinds .fam-facts dd")).toHaveText(Array(4).fill(/[ぁ-ん]/));
  await page.locator('#kinds a[href="cuboids.html"]').click();
  await expect(page.locator("#stage [data-kyuubu-cuboid]")).toBeVisible();
});
