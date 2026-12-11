// The demo's own tests: a real browser, real taps. `pnpm test:site` builds the demo and runs them.
import process from "node:process";

import { defineConfig, devices } from "@playwright/test";

const phone = { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true };
const port = process.env.KYUUBU_TEST_PORT ?? "8751";

export default defineConfig({
  testDir: "e2e",
  testMatch: ["*.e2e.mjs", "*.demo.mjs"],
  fullyParallel: true,
  forbidOnly: true,
  // A flick is a matter of milliseconds, and a loaded runner can be slow to let go: one more try there.
  retries: process.env.CI ? 2 : 0,
  reporter: "list",
  use: { baseURL: `http://kyuubu.test:${port}`, reducedMotion: "reduce", locale: "en-US" },
  projects: [
    { name: "chromium-phone", use: { ...devices["Desktop Chrome"], ...phone } },
    { name: "chromium-desk", use: { ...devices["Desktop Chrome"], viewport: { width: 1280, height: 900 } } },
    // WebKit on a desktop viewport with touch: `isMobile` is Chromium's to honour.
    { name: "webkit-phone", use: { ...devices["Desktop Safari"], viewport: phone.viewport, hasTouch: true } },
  ],
});
