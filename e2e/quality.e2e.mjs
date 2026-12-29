import process from "node:process";

import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

import { serve } from "./page.mjs";

const views = [
  { name: "cube", path: "/?lang=en", ready: "#stage [data-kyuubu]", screenshot: "stage" },
  { name: "cuboids", path: "/cuboids.html?lang=en", ready: "#stage [data-kyuubu-cuboid]", screenshot: "stage" },
  { name: "builder", path: "/builder.html?lang=en", ready: "#bld-stage [data-kyuubu]", screenshot: "bld-stage" },
  {
    name: "cuboid builder",
    path: "/builder.html?lang=en#make=cuboid&dims=2x3x3",
    ready: "#bld-stage [data-kyuubu-cuboid]",
  },
  { name: "cuboid embed", path: "/embed-cuboid.html#dims=2x3x3", ready: "#cuboid [data-kyuubu-cuboid]" },
  { name: "turning cubes", path: "/cubes.html?lang=en", ready: "#widget-large [data-kyuubu]" },
  { name: "famous solves", path: "/famous.html?lang=en", ready: "#player [data-kyuubu]" },
  { name: "how to play", path: "/?lang=en#how", ready: "#how .fam-facts" },
  { name: "more cubes", path: "/?lang=en#kinds", ready: "#kinds .fam-facts" },
  { name: "use it", path: "/?lang=en#embed", ready: "#embed-panel" },
  { name: "API reference", path: "/api.html", ready: "main" },
  { name: "documentation", path: "/docs/index.html", ready: "main#content" },
];

test.use({ colorScheme: "light" });

for (const view of views) {
  test(`${view.name} passes the axe WCAG A and AA checks`, async ({ page }) => {
    await serve(page);
    await page.goto(view.path);
    await expect(page.locator(view.ready)).toBeVisible();
    await page.evaluate(async () => {
      await document.fonts.ready;
      const finite = document
        .getAnimations()
        .filter((animation) => Number.isFinite(animation.effect?.getComputedTiming().endTime));
      await Promise.allSettled(finite.map((animation) => animation.finished));
    });
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"])
      .analyze();
    const violations = results.violations.map(
      ({ id, nodes }) =>
        `${id}: ${nodes.map(({ target, failureSummary }) => `${target.join(" ")}\n${failureSummary}`).join("\n")}`,
    );
    expect(violations).toEqual([]);
  });

  if (view.screenshot !== undefined) {
    test(`${view.name} drawing matches the screenshot`, async ({ page }, info) => {
      test.skip(
        info.project.name !== "chromium-desk" || process.platform !== "linux" || process.arch !== "x64",
        "Baselines are recorded on desktop Chromium on CI's x64 Linux platform.",
      );
      await serve(page);
      await page.goto(view.path);
      await expect(page.locator(view.ready)).toBeVisible();
      await page.evaluate(() => document.fonts.ready);
      await expect(page.getByTestId(view.screenshot)).toHaveScreenshot(`${view.name}.png`, {
        animations: "disabled",
        scale: "css",
      });
    });
  }
}
