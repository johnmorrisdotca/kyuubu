# Agents: kyuubu

- **Ports.** Only 8750 to 8774 (this repo's block): 8750 demo and dev server, 8751 browser tests, 8752 pictures, 8753 and up for anything else and for worktrees. Nothing here opens a port today: the demo tests and the README pictures serve `site/` to the browser through routes. A server or Playwright run of your own names its port explicitly, inside the block, and never falls back to a tool default. Check `lsof -iTCP:<port> -sTCP:LISTEN` before taking one.
- **Biome and TypeScript.** `pnpm lint` checks formatting, imports and lint with the shared Kazoku UI settings. `pnpm typecheck` runs strict TypeScript. `pnpm check` also builds, runs the tests with coverage, checks the packed package and checks file sizes.
- **Vitest.** Run `pnpm test --coverage` after the build. The line, branch, function and statement coverage floors in `vitest.config.ts` may only rise.
- **Playwright.** `pnpm test:site` builds the demo and docs, runs the browser tests and checks accessibility with axe. Desktop Chromium on x64 Linux compares the committed screenshots. Set `KYUUBU_TEST_PORT` to the assigned port for your run. CI uses the repo's configured port 8751.

`pnpm check` で Biome、TypeScript、ビルド、Vitest のカバレッジ、パッケージとファイルサイズを確認します。カバレッジの下限は引き上げのみです。`pnpm test:site` では Playwright で画面を確認し、スクリーンショットの比較と axe のアクセシビリティ検査を行います。
