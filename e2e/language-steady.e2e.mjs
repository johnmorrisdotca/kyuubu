// Switching English and Japanese moves nothing that matters: at a fixed window, the board keeps its place and its size
// and the main controls stay where they were, there and back. Each language's words have room kept for them.
import { expect, test } from "@playwright/test";

import { language, serve } from "./page.mjs";

const BOARD = ".cube-stage";
const CONTROLS = "#sizes, #scramble, #undo";

const places = (page) =>
  page.evaluate(
    async ([board, controls]) => {
      // The fonts are in and the page has drawn twice, so what is measured is what a reader sees.
      await globalThis.document.fonts.ready;
      await new Promise((done) => globalThis.requestAnimationFrame(() => globalThis.requestAnimationFrame(done)));
      const box = (element) => {
        const found = element.getBoundingClientRect();
        return {
          x: Math.round(found.x),
          y: Math.round(found.y + globalThis.scrollY),
          width: Math.round(found.width),
          height: Math.round(found.height),
        };
      };
      return {
        header: box(globalThis.document.querySelector("header")).height,
        board: box(globalThis.document.querySelector(board)),
        controls: [...globalThis.document.querySelectorAll(controls)].map((element) => box(element).y),
      };
    },
    [BOARD, CONTROLS],
  );

for (const width of [390, 828, 1280])
  test(`at ${width} pixels the language moves neither the board nor the controls`, async ({ page }) => {
    test.setTimeout(60000);
    await serve(page);
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/?seed=42");
    await expect(page.locator(BOARD).first()).toBeVisible();
    await language(page, "en");
    const english = await places(page);
    await language(page, "ja");
    await expect(page.locator("html")).toHaveAttribute("lang", "ja");
    const japanese = await places(page);
    await language(page, "en");
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    const back = await places(page);
    for (const [name, one] of [
      ["Japanese", japanese],
      ["English again", back],
    ]) {
      for (const side of ["x", "y", "width", "height"])
        expect(Math.abs(one.board[side] - english.board[side]), `${name}: the board's ${side}`).toBeLessThanOrEqual(1);
      expect(Math.abs(one.header - english.header), `${name}: the header's rows`).toBeLessThanOrEqual(1);
      expect(one.controls.length).toBe(english.controls.length);
      for (const [at, y] of one.controls.entries())
        expect(Math.abs(y - english.controls[at]), `${name}: control ${at}`).toBeLessThanOrEqual(1);
    }
    expect(await page.evaluate(() => globalThis.document.documentElement.scrollWidth <= globalThis.innerWidth)).toBe(
      true,
    );
  });
