// What every test of the demo starts from: the built page in `site/`, served
// without a port, and the cube's state read off the page.
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { expect, test } from "@playwright/test";

const site = join(dirname(fileURLToPath(import.meta.url)), "..", "site");
const TYPES = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".mjs": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".wasm": "application/wasm",
};

/** Answer requests for the Playwright base URL from site/ without opening a listening socket. */
export async function serve(page) {
  if (!existsSync(join(site, "index.html")))
    throw new Error("site/ is not built: run `pnpm site` first (`pnpm test:site` does)");
  await page.route("/**", (route) => {
    const { pathname } = new URL(route.request().url());
    const file = join(site, decodeURIComponent(pathname.endsWith("/") ? `${pathname}index.html` : pathname));
    if (!existsSync(file)) return route.fulfill({ status: 404, body: "" });
    return route.fulfill({
      body: readFileSync(file),
      contentType: TYPES[file.slice(file.lastIndexOf("."))] ?? "application/octet-stream",
    });
  });
}

/** Open the demo with a query, and collect anything the page complains of. */
export async function open(page, query = "?lang=en") {
  if (!existsSync(join(site, "index.html")))
    throw new Error("site/ is not built: run `pnpm site` first (`pnpm test:site` does)");
  const errors = [];
  page.on("pageerror", (error) => errors.push(String(error)));
  page.on("console", (message) => message.type() === "error" && errors.push(message.text()));
  await serve(page);
  await page.goto(`/${query}`);
  await expect(page.locator(":is(#stage, #player) [data-kyuubu]")).toBeVisible();
  return errors;
}

/** Open the page's tab that holds a thing, where another one is showing. */
export async function show(page, target) {
  const tab = await target.evaluate((element) => {
    // A part inside an element's own tree has the element as its host.
    let holder = element.closest(".fam-page");
    for (let at = element; holder === null && at.getRootNode().host; holder = at.closest(".fam-page"))
      at = at.getRootNode().host;
    return holder?.hidden ? `tab-${holder.id}` : null;
  });
  if (tab !== null) await page.locator(`#${tab}`).click();
}

/** Tap, as a finger would where the page is touched and as a mouse where it is not. */
export async function tap(page, selector, options = {}) {
  const target = page.locator(selector).first();
  await show(page, target);
  await target.scrollIntoViewIfNeeded();
  if (test.info().project.use.hasTouch === true) await target.tap(options);
  else await target.click(options);
}

export const id = (name) => `[data-testid="${name}"]`;

/** The cube's stickers, once every turn on its way has been made. */
export async function cube(page) {
  await expect(page.locator(":is(#stage, #player) [data-kyuubu]")).toHaveAttribute("data-turning", "false");
  return page.locator(":is(#stage, #player) [data-kyuubu]").getAttribute("data-state");
}

/** Open one of the five panels by its tab. */
export async function panel(page, name) {
  await tap(page, `#tab-${name}`);
  await expect(page.locator(`#panel-${name}`)).toBeVisible();
}

/**
 * What must hold after every flow: nothing is wider than the screen, nothing
 * to tap is smaller than 44px either way where the page is touched (the family's
 * controls are 36px under a mouse), and the page complained of nothing.
 */
export async function sound(page, errors) {
  const found = await page.evaluate(() => {
    const seen = (el) => {
      const box = el.getBoundingClientRect();
      return box.width > 0 && box.height > 0 && getComputedStyle(el).visibility !== "hidden";
    };
    const small = [...document.querySelectorAll("button, input, textarea, select, nav a, footer .fam-kinds a, summary")]
      .filter(seen)
      .map((el) => ({
        what: el.id || el.dataset.testid || el.textContent.trim().slice(0, 20),
        box: el.getBoundingClientRect(),
      }))
      .filter(({ box }) => box.width < 43.5 || box.height < 43.5)
      .map(({ what, box }) => `${what} ${Math.round(box.width)}×${Math.round(box.height)}`);
    const wide = [...document.querySelectorAll("main *")]
      .filter(
        (el) =>
          seen(el) &&
          el.closest("[data-kyuubu], [data-kyuubu-cuboid], .fam-table-box, .fam-tabs, pre") === null &&
          el.getBoundingClientRect().right > window.innerWidth + 0.5,
      )
      .map((el) => `${el.tagName}.${el.className}`);
    return { over: document.documentElement.scrollWidth - window.innerWidth, small, wide };
  });
  expect(found.over, "the page scrolls sideways").toBeLessThanOrEqual(0);
  expect(found.wide, "something is wider than the screen").toEqual([]);
  if (test.info().project.use.hasTouch === true) expect(found.small, "something to tap is under 44px").toEqual([]);
  expect(errors, "the page complained").toEqual([]);
}

/**
 * A sticker taken hold of with a real pointer, to be dragged by degrees: the
 * middle sticker of the front face's right column, which dragged down turns
 * the right face (R', forwards) and dragged up turns it back (R).
 * `to(angle)` moves the pointer a few pixels at a time until the cube says
 * the layer has reached that angle; `rest()` holds still long enough that
 * letting go is no flick.
 */
export async function hold(page, nth = 5) {
  const root = page.locator(":is(#stage, #player) [data-kyuubu]");
  // Wherever the page was scrolled to by whatever came before, the cube is in the window.
  await root.evaluate((el) => el.scrollIntoView({ block: "center" }));
  const box = await page.locator(':is(#stage, #player) [data-kyuubu] [data-face="F"]').nth(nth).boundingBox();
  const from = { x: box.x + box.width / 2, y: box.y + box.height / 2 };
  let y = from.y;
  await page.mouse.move(from.x, from.y);
  await page.mouse.down();
  const angle = async () => Number((await root.getAttribute("data-angle")) ?? 0);
  return {
    from,
    angle,
    async to(target) {
      for (let steps = 0; steps < 400; steps += 1) {
        const now = await angle();
        if (Math.abs(now - target) <= 2) return now;
        y += now < target ? 3 : -3;
        await page.mouse.move(from.x, y);
      }
      throw new Error(`the layer never reached ${target} degrees`);
    },
    /** The pixels that drag the layer a quarter turn, as the cube works them out from its element. */
    quarterPx: async () => {
      const stage = await root.boundingBox();
      return ((Math.min(stage.width, stage.height) * 0.9) / Math.sqrt(3)) * 0.7;
    },
    async by(dx, dy, steps = 3) {
      y += dy;
      await page.mouse.move(from.x + dx, y, { steps });
    },
    rest: () => page.waitForTimeout(160),
    letGo: () => page.mouse.up(),
  };
}

/** Choose the page's language, from the header's language button. */
export async function language(page, code) {
  await page.locator("header kazoku-language-picker button.opener").click();
  await page.locator(`header kazoku-language-picker button[data-v="${code}"]`).click();
  await page.keyboard.press("Escape");
}

/** Turn the help lines on or off, from Menu. */
export async function helpSwitch(page) {
  await page.locator("header kazoku-menu.fam-menu button.opener").click();
  await page.locator("header kazoku-menu.fam-menu [data-help-switch]").click();
  await page.keyboard.press("Escape");
}

/** The page links stand in the header on a desk and in the Menu on a phone: the one that can be pressed. */
export async function pageLink(page, find) {
  const link = page.locator("header nav > a").and(find);
  if (await link.isVisible()) return link;
  await page.locator("header kazoku-menu.fam-menu .opener").click();
  return page.locator("header kazoku-menu.fam-menu a").and(find);
}
