// Every way of using the package that the guides show, run against the package as npm packs it: the files in examples/ are copied beside a copy of the packed package
// (.usage/node_modules/@johnmorrisdotca/kyuubu) and each one is built, type-checked or run, and the ones with a page are opened in a browser, which must show the cube. The guides must hold
// these files' text, word for word, so what a reader copies is what was tested.
// `pnpm test:usage` (builds the package and the site first). One browser, one page at a time.
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { extname, join, relative } from "node:path";
import process from "node:process";
import { fileURLToPath, pathToFileURL } from "node:url";

import { SOFTWARE_GL_ARGS } from "@johnmorrisdotca/kazoku-ui/testing";
import { chromium } from "@playwright/test";
import { build as esbuild } from "esbuild";

import { snippet, USUAL } from "../demo/snippets.js";

const root = fileURLToPath(new URL("..", import.meta.url));
const at = (...parts) => join(root, ...parts);
const usage = at(".usage");
const NAME = "@johnmorrisdotca/kyuubu";
const require = createRequire(import.meta.url);

/** Run a program and, if it fails, say what it printed. */
const sh = (program, args, cwd) => {
  try {
    return execFileSync(program, args, { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
  } catch (error) {
    throw new Error(`${program} ${args.join(" ")} failed:\n${error.stdout ?? ""}${error.stderr ?? ""}`, {
      cause: error,
    });
  }
};

const only = process.argv.slice(2);
const results = [];
const failures = [];
const step = async (name, run) => {
  if (only.length > 0 && !only.includes(name)) return;
  const started = Date.now();
  try {
    await run();
    results.push(`ok   ${name} (${((Date.now() - started) / 1000).toFixed(1)} s)`);
  } catch (error) {
    failures.push(`${name}: ${error instanceof Error ? (error.stack ?? error.message) : String(error)}`);
    results.push(`FAIL ${name}`);
  }
  console.log(results[results.length - 1]);
};

// 1. The package as npm packs it, installed beside the examples.
rmSync(usage, { recursive: true, force: true });
mkdirSync(usage, { recursive: true });
const packed = JSON.parse(
  execFileSync("npm", ["pack", "--json", "--ignore-scripts", "--pack-destination", usage], {
    cwd: root,
    encoding: "utf8",
  }),
);
const tarball = join(usage, packed[0].filename);
const installed = join(usage, "node_modules", "@johnmorrisdotca", "kyuubu");
mkdirSync(installed, { recursive: true });
execFileSync("tar", ["-xzf", tarball, "-C", installed, "--strip-components=1"]);
cpSync(at("examples"), join(usage, "examples"), { recursive: true });
const examples = (name) => join(usage, "examples", name);
// Angular's decorators need this to be built, for the example and for the panel's code in its place.
writeFileSync(
  join(examples("angular"), "tsconfig.json"),
  JSON.stringify({
    compilerOptions: {
      target: "ES2022",
      module: "esnext",
      experimentalDecorators: true,
      useDefineForClassFields: false,
    },
  }),
);

// 2. A page that is a folder of built files, served to the browser without a port.
const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
};
const serve = async (page, origin, folder, prefix = "") => {
  await page.route(`${origin}${prefix}/**`, (route) => {
    const pathname = new URL(route.request().url()).pathname.slice(prefix.length);
    const file = join(folder, decodeURIComponent(pathname.endsWith("/") ? `${pathname}index.html` : pathname));
    if (!existsSync(file)) return route.fulfill({ status: 404, body: "" });
    return route.fulfill({ body: readFileSync(file), contentType: TYPES[extname(file)] ?? "application/octet-stream" });
  });
};

let browser;
const opened = async (run) => {
  browser ??= await chromium.launch({ args: SOFTWARE_GL_ARGS });
  const context = await browser.newContext({ viewport: { width: 800, height: 900 }, reducedMotion: "reduce" });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(String(error)));
  page.on("console", (message) => message.type() === "error" && errors.push(message.text()));
  try {
    await run(page, errors);
  } catch (error) {
    // What the page said explains most failures to draw.
    throw errors.length > 0 ? new Error(`${error.message}\n${errors.join("\n")}`) : error;
  } finally {
    await context.close();
  }
  if (errors.length > 0) throw new Error(`the page reported errors:\n${errors.join("\n")}`);
};

/** The cube is drawn: a 3×3, with its 54 stickers. */
const seesCube = async (scope) => {
  await scope.locator("[data-kyuubu] [data-slot]").nth(53).waitFor({ state: "attached", timeout: 60_000 });
};
/** The 2×3×3 cuboid is drawn. */
const seesCuboid = async (scope) => {
  await scope.locator("[data-kyuubu-cuboid] [data-face]").first().waitFor({ state: "attached", timeout: 60_000 });
};

/** A CDN's answer: a file of the installed package, under the address the page asks for. */
const cdn = async (page, host, base) => {
  await page.route(`${host}/**`, (route) => {
    const { pathname } = new URL(route.request().url());
    const file = pathname.startsWith(base) ? join(installed, pathname.slice(base.length)) : "";
    if (file === "" || !existsSync(file)) return route.fulfill({ status: 404, body: "" });
    return route.fulfill({ body: readFileSync(file), contentType: "text/javascript" });
  });
};
const showPage = async (page, file) => {
  await page.route("https://page.test/**", (route) =>
    route.fulfill({ body: readFileSync(join(examples(""), file), "utf8"), contentType: "text/html" }),
  );
  await page.goto("https://page.test/");
};

await step("node", () => {
  const out = execFileSync(process.execPath, [join(examples("node"), "server.mjs")], {
    cwd: usage,
    encoding: "utf8",
  }).trim();
  if (out !== "false true") throw new Error(`unexpected output: ${out}`);
});

/** A TypeScript project of the files named, type-checked against the packed package. */
const typed = (dir, include, more = {}) => {
  writeFileSync(
    join(dir, "tsconfig.json"),
    JSON.stringify({
      compilerOptions: {
        target: "ES2022",
        module: "esnext",
        moduleResolution: "bundler",
        strict: true,
        noEmit: true,
        lib: ["es2023", "dom", "dom.iterable"],
        types: [],
        skipLibCheck: true,
        ...more,
      },
      include,
    }),
  );
  sh(process.execPath, [require.resolve("typescript/bin/tsc"), "-p", join(dir, "tsconfig.json")], usage);
};

await step("typescript", async () => {
  typed(examples("typescript"), ["index.ts"]);
  // The same file, run: its types erased, it is plain JavaScript to Node.
  const out = join(usage, "out", "typescript.mjs");
  await esbuild({
    entryPoints: [join(examples("typescript"), "index.ts")],
    outfile: out,
    format: "esm",
    platform: "node",
    logLevel: "silent",
  });
  const run = execFileSync(process.execPath, [out], { cwd: usage, encoding: "utf8" });
  if (run.trim() !== "false true\nstring") throw new Error(`unexpected output: ${run}`);
});

await step("cdn-jsdelivr", () =>
  opened(async (page) => {
    await cdn(page, "https://cdn.jsdelivr.net", "/npm/@johnmorrisdotca/kyuubu@1/");
    await showPage(page, "cdn-jsdelivr.html");
    await seesCube(page);
  }),
);

await step("cdn-unpkg", () =>
  opened(async (page) => {
    await cdn(page, "https://unpkg.com", "/@johnmorrisdotca/kyuubu@1/");
    await showPage(page, "cdn-unpkg.html");
    await seesCube(page);
  }),
);

const embedPage = async (page) => {
  if (!existsSync(at("site", "embed.html"))) throw new Error("site/ is not built: `pnpm test:usage` builds it");
  await serve(page, "https://johnmorrisdotca.github.io", at("site"), "/kyuubu");
};
await step("iframe", () =>
  opened(async (page) => {
    await embedPage(page);
    await showPage(page, "iframe.html");
    await seesCube(page.frameLocator("iframe"));
  }),
);

// The bundlers and frameworks: built, then opened.
const { build: viteBuild } = await import("vite");
const viteApp = async (name, plugins = [], configFile = false, sees = seesCube) => {
  const dir = examples(name);
  const out = join(usage, "out", name);
  await viteBuild({
    root: dir,
    plugins,
    logLevel: "warn",
    build: { outDir: out, emptyOutDir: true },
    base: "./",
    configFile,
  });
  await opened(async (page) => {
    await serve(page, "https://app.test", out);
    await page.goto("https://app.test/");
    await sees(page);
  });
};
const tsxOptions = { jsx: "react-jsx" };
const svelte = async () => (await import("@sveltejs/vite-plugin-svelte")).svelte();
const angularApp = async (dir, name, sees = seesCube) => {
  const out = join(usage, "out", name);
  await esbuild({
    entryPoints: [join(dir, "main.ts")],
    outdir: out,
    bundle: true,
    splitting: true,
    format: "esm",
    tsconfig: join(dir, "tsconfig.json"),
    absWorkingDir: root,
    logLevel: "silent",
    minify: true,
  });
  writeFileSync(join(out, "index.html"), readFileSync(join(dir, "index.html")));
  await opened(async (page) => {
    await serve(page, "https://app.test", out);
    await page.goto("https://app.test/");
    await sees(page);
  });
};

await step("vite", () => viteApp("vite"));
await step("react", async () => {
  typed(examples("react"), ["*.tsx"], { ...tsxOptions, types: undefined });
  await viteApp("react");
});
await step("vue", () => viteApp("vue", [], join(examples("vue"), "vite.config.mjs")));
await step("svelte", async () => viteApp("svelte", [await svelte()]));

await step("react-ssr", async () => {
  const out = join(usage, "out", "ssr-react.mjs");
  await esbuild({
    entryPoints: [join(examples("react"), "ssr.tsx")],
    outfile: out,
    bundle: true,
    platform: "node",
    format: "esm",
    jsx: "automatic",
    absWorkingDir: root,
    logLevel: "silent",
    external: ["react", "react-dom", "@johnmorrisdotca/kyuubu"],
  });
  const html = execFileSync(process.execPath, [out], { cwd: usage, encoding: "utf8" });
  if (!html.startsWith("<div")) throw new Error(`the server render lost the cube's box: ${html.slice(0, 300)}`);
});

await step("webpack", async () => {
  const { default: webpack } = await import("webpack");
  const dir = examples("webpack");
  const config = (await import(pathToFileURL(join(dir, "webpack.config.mjs")).href)).default;
  const out = join(usage, "out", "webpack");
  const stats = await new Promise((resolve, reject) => {
    webpack({ ...config, context: dir, output: { ...config.output, path: out } }, (error, result) =>
      error || !result ? reject(error ?? new Error("no result")) : resolve(result),
    );
  });
  if (stats.hasErrors()) throw new Error(stats.toString({ colors: false, errors: true }));
  writeFileSync(
    join(out, "index.html"),
    `<!doctype html><html lang="en"><head><meta charset="utf-8" /></head><body><script src="main.js"></script></body></html>`,
  );
  await opened(async (page) => {
    await serve(page, "https://app.test", out);
    await page.goto("https://app.test/");
    await seesCube(page);
  });
});

await step("angular", () => angularApp(examples("angular"), "angular"));

// 3. The code the panel hands over for a cuboid, run the same ways. It is not in the guides word for word, so it is
// written from the panel here.
const domino = { ...USUAL, puzzle: "3x2x3" };
/** A copy of an example folder with the panel's code for the Domino cuboid in place of the cube's. */
const cuboidCopy = (folder, file, kind) => {
  const dir = examples(`cuboid-${folder}`);
  cpSync(examples(folder), dir, { recursive: true });
  writeFileSync(join(dir, file), `${snippet(kind, domino)}\n`);
  return dir;
};

await step("cuboid-html", () =>
  opened(async (page) => {
    await cdn(page, "https://cdn.jsdelivr.net", "/npm/@johnmorrisdotca/kyuubu@1/");
    await page.route("https://page.test/**", (route) =>
      route.fulfill({
        body: `<!doctype html><html lang="en"><head><meta charset="utf-8" /></head><body>${snippet("html", domino)}</body></html>`,
        contentType: "text/html",
      }),
    );
    await page.goto("https://page.test/");
    await seesCuboid(page);
  }),
);
await step("cuboid-iframe", () =>
  opened(async (page) => {
    await embedPage(page);
    await page.route("https://page.test/**", (route) =>
      route.fulfill({ body: `<!doctype html><body>${snippet("iframe", domino)}</body>`, contentType: "text/html" }),
    );
    await page.goto("https://page.test/");
    await seesCuboid(page.frameLocator("iframe"));
  }),
);
await step("cuboid-module", () => {
  cuboidCopy("vite", "main.ts", "module");
  return viteApp("cuboid-vite", [], false, seesCuboid);
});
await step("cuboid-react", () => {
  const dir = cuboidCopy("react", "cube.tsx", "react");
  typed(dir, ["*.tsx"], { ...tsxOptions, types: undefined });
  return viteApp("cuboid-react", [], false, seesCuboid);
});
await step("cuboid-vue", () => {
  const dir = cuboidCopy("vue", "Cube.vue", "vue");
  return viteApp("cuboid-vue", [], join(dir, "vite.config.mjs"), seesCuboid);
});
await step("cuboid-svelte", async () => {
  cuboidCopy("svelte", "Cube.svelte", "svelte");
  return viteApp("cuboid-svelte", [await svelte()], false, seesCuboid);
});
await step("cuboid-angular", () =>
  angularApp(cuboidCopy("angular", "cube.component.ts", "angular"), "cuboid-angular", seesCuboid),
);

await browser?.close();

// 4. The guides hold what was tested, word for word.
const everything = only.length === 0;
const guide = (name) => [`docs/guides/${name}.md`, `docs/guides/ja/${name}.md`];
const FILES = {
  "cdn-jsdelivr.html": guide("html-and-cdn"),
  "cdn-unpkg.html": guide("html-and-cdn"),
  "iframe.html": guide("embed-in-an-iframe"),
  "vite/main.ts": guide("bundlers"),
  "vite/index.html": guide("bundlers"),
  "webpack/src/index.js": guide("bundlers"),
  "webpack/webpack.config.mjs": guide("bundlers"),
  "react/cube.tsx": guide("frameworks"),
  "react/main.tsx": guide("frameworks"),
  "vue/Cube.vue": guide("frameworks"),
  "vue/main.ts": guide("frameworks"),
  "vue/vite.config.mjs": guide("frameworks"),
  "svelte/Cube.svelte": guide("frameworks"),
  "svelte/main.ts": guide("frameworks"),
  "angular/cube.component.ts": guide("frameworks"),
  "angular/main.ts": guide("frameworks"),
  "typescript/index.ts": guide("typescript-and-node"),
  "node/server.mjs": guide("typescript-and-node"),
};
const normal = (text) => text.replace(/\r\n/g, "\n").trim();
for (const [file, places] of everything ? Object.entries(FILES) : []) {
  const code = normal(readFileSync(at("examples", file), "utf8"));
  for (const place of places) {
    if (!normal(readFileSync(at(place), "utf8")).includes(code))
      failures.push(`${place} does not hold examples/${file} word for word`);
  }
}
const unlisted = (folder) =>
  readdirSync(at("examples", folder), { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory()
      ? unlisted(join(folder, entry.name))
      : [relative("", join(folder, entry.name)).split("\\").join("/")],
  );
const known = new Set([
  ...Object.keys(FILES),
  "angular/index.html",
  "react/index.html",
  "react/ssr.tsx",
  "svelte/index.html",
  "vue/index.html",
]);
for (const file of everything ? unlisted("") : [])
  if (!known.has(file))
    failures.push(`examples/${file} is not listed in scripts/check-usage.mjs: say where the guides show it`);

console.log(
  failures.length === 0
    ? `\nusage ok: ${results.length} ways to use ${NAME}`
    : `\n${failures.length} failure${failures.length === 1 ? "" : "s"}:\n- ${failures.join("\n- ")}`,
);
if (failures.length > 0) process.exit(1);
