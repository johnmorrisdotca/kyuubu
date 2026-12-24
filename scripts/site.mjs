// Builds the static demo for GitHub Pages into ./site: the page, its two stylesheets, its
// script and the compiled library. The header, the footer, the stylesheet and the language chooser come from Kazoku UI,
// which every package in the family shares.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";

import process from "node:process";

import { familyCssPath } from "@johnmorrisdotca/kazoku-ui/family-style";
import {
  FAMILY_EMBED_BUILDER_WORDS,
  FAMILY_SCRIPT,
  familyEmbedBuilder,
  familyFooter,
  familyHead,
  familyHeader,
  familyUnreviewed,
} from "@johnmorrisdotca/kazoku-ui/family-template";
import { pageCreditsHtml, pageHeaderHtml } from "@johnmorrisdotca/kazoku-ui/page-frame";
import { build } from "esbuild";

import { API_CSS, apiPage } from "./api.mjs";
import { publishThumbnails, thumbnailHead } from "./family-thumbnail.mjs";

const id = "kyuubu";
const ALT = "Kyuubu: a 2×2, a 3×3, a 4×4 and a 5×5 cube, each scrambled, drawn in CSS 3D.";
/** The header line of a page: the package's name and what the page shows. */
const headerOf = (what, whatJa) =>
  pageHeaderHtml({
    en: { name: "Kyuubu キューブ", what, description: `${what}: twisty puzzles to play in your browser.` },
    ja: { name: "キューブ Kyuubu", what: whatJa, description: `「${whatJa}」：ブラウザーで遊べる回すパズルです。` },
  });
const credits = pageCreditsHtml(
  {
    en: ["The puzzles are drawn, scrambled and solved by the Kyuubu package itself (MIT)."],
    ja: ["パズルの描画、スクランブル、解き方は、Kyuubu パッケージ（MIT）のものです。"],
  },
  { href: "https://github.com/johnmorrisdotca/kyuubu/blob/main/LICENSE" },
);
// The panel is written once, in the first page; the cuboids page carries the same section.
const panel = /<section class="more" aria-labelledby="put-title">[\s\S]*?<\/section>/.exec(
  readFileSync("demo/index.html", "utf8"),
)[0];
const scripts = `<script>${FAMILY_SCRIPT}</script>
    <script type="module" src="kazoku-parts.js"></script>
    <script type="module" src="page-frame.js"></script>`;
const parts = {
  put: panel,
  head: familyHead({
    id,
    title: "Kyuubu キューブ — Twisty cube puzzle for the browser",
    description:
      "A turning cube from 2×2 to 7×7, drawn in CSS 3D with no canvas and no framework. Drag a sticker, roll the wheel, use a finger or type cubers' notation. Scrambles, a layer-by-layer solve shown step by step, themes, and solves saved as text, JSON or CSV. Free and open source.",
    ogTitle: "Kyuubu キューブ",
    ogDescription: "A turning cube for the browser, in CSS 3D. 2×2 to 7×7, with a solve you can follow.",
  }),
  header: familyHeader({
    id,
    links: [
      { href: "famous.html", say: "toFamous" },
      { href: "cubes.html", say: "toCubes" },
      { href: "cuboids.html", say: "toCuboids" },
      { href: "builder.html", say: "toBuilder" },
      { href: "docs/index.html", say: "pageDocs" },
      { href: "api.html", say: "toApi" },
    ],
  }),
  famousHead: familyHead({
    id,
    title: "Kyuubu キューブ — Twisty cube puzzle for the browser",
    description:
      "World record solves of the 3×3 cube played at the speed they were made, from their published scrambles and reconstructions. Slow one down, step through it, paste any solve and play it, and embed it on your own page.",
    ogTitle: "Kyuubu キューブ · famous solves",
    ogDescription: "Record solves of the 3×3, move for move, at the speed they were made.",
  }),
  famousHeader: familyHeader({
    id,
    links: [
      { href: "./", say: "toCube" },
      { href: "cubes.html", say: "toCubes" },
      { href: "cuboids.html", say: "toCuboids" },
      { href: "builder.html", say: "toBuilder" },
      { href: "docs/index.html", say: "pageDocs" },
      { href: "api.html", say: "toApi" },
    ],
  }),
  cubesHead: familyHead({
    id,
    title: "Kyuubu キューブ — Twisty cube puzzle for the browser",
    description:
      "A cube that turns random layers by itself at a pace you choose, drawn small, medium or large: for a background, a widget or a list. It stops on a hidden tab and stays still for a device that asks for less motion. Embed it with a tag or an iframe.",
    ogTitle: "Kyuubu キューブ · a cube that keeps turning",
    ogDescription: "A cube that keeps turning by itself, at a pace you choose, small, medium or large.",
  }),
  cubesHeader: familyHeader({
    id,
    links: [
      { href: "./", say: "toCube" },
      { href: "famous.html", say: "toFamous" },
      { href: "cuboids.html", say: "toCuboids" },
      { href: "builder.html", say: "toBuilder" },
      { href: "docs/index.html", say: "pageDocs" },
      { href: "api.html", say: "toApi" },
    ],
  }),
  builderHead: familyHead({
    id,
    title: "Kyuubu キューブ — Twisty cube puzzle for the browser",
    description:
      "Choose every option Kyuubu offers, watch the cube change as you do, and copy the code that makes exactly that cube: a custom element, an ES module, an iframe, React, Vue, Svelte or Angular. The choices are in the address, so a link shares the cube.",
    ogTitle: "Kyuubu キューブ · builder",
    ogDescription: "Every option of a turning cube in one page, with the code for the cube you build.",
  }),
  builderHeader: familyHeader({
    id,
    links: [
      { href: "./", say: "toCube" },
      { href: "famous.html", say: "toFamous" },
      { href: "cubes.html", say: "toCubes" },
      { href: "cuboids.html", say: "toCuboids" },
      { href: "docs/index.html", say: "pageDocs" },
      { href: "api.html", say: "toApi" },
    ],
  }),
  cuboidsHead: familyHead({
    id,
    title: "Kyuubu キューブ — Twisty cube puzzle for the browser",
    description:
      "Turning puzzles shaped like a box: the Floppy 1×3×3, the Tower 2×2×3, the Domino 2×3×3, a 3×3×4 pillar and any a×b×c from 1 to 7 on a side. A layer turns a quarter only where its slice is square, and a half turn everywhere. Free and open source.",
    ogTitle: "Kyuubu キューブ · cuboids",
    ogDescription: "Floppy, Tower, Domino and any box-shaped turning puzzle, in CSS 3D.",
  }),
  cuboidsHeader: familyHeader({
    id,
    links: [
      { href: "./", say: "toCube" },
      { href: "famous.html", say: "toFamous" },
      { href: "cubes.html", say: "toCubes" },
      { href: "builder.html", say: "toBuilder" },
      { href: "docs/index.html", say: "pageDocs" },
      { href: "api.html", say: "toApi" },
    ],
  }),
  unreviewed: familyUnreviewed({ id }),
  footer: familyFooter({ id }),
  script: scripts,
  panelScript: `${scripts}
    <script type="module" src="embed-panel.js"></script>`,
};
// The front page's link preview is the family's card (scripts/family-thumbnail.mjs).
parts.head += `\n    ${thumbnailHead(JSON.parse(readFileSync("package.json", "utf8")), { alt: ALT })}`;
const heads = {
  index: parts.head,
  famous: parts.famousHead,
  cubes: parts.cubesHead,
  cuboids: parts.cuboidsHead,
  builder: parts.builderHead,
};
const headers = {
  index: headerOf("3×3 cube", "3×3のキューブ"),
  famous: headerOf("Famous solves", "有名なソルブ"),
  cubes: headerOf("Turning cubes", "回り続けるキューブ"),
  cuboids: headerOf("Cuboids", "直方体"),
  builder: headerOf("Embed builder", "埋め込みの作成"),
};

const fillPage = (file) =>
  readFileSync(`demo/${file}`, "utf8")
    .replace(/<!-- family:(\w+) -->/g, (_whole, name) => {
      if (!(name in parts)) throw new Error(`demo/${file} asks for family:${name}, which the template does not have`);
      return parts[name];
    })
    .replace("<!--family:head-->", () => heads[file.replace(".html", "")])
    .replace("<!--frame:header-->", () => headers[file.replace(".html", "")])
    .replace("<!--frame:credits-->", () => credits);
const page = fillPage("index.html");

rmSync("site", { recursive: true, force: true });
mkdirSync("site", { recursive: true });
writeFileSync("site/index.html", page);
writeFileSync("site/famous.html", fillPage("famous.html"));
writeFileSync("site/cubes.html", fillPage("cubes.html"));
writeFileSync("site/builder.html", fillPage("builder.html"));
writeFileSync("site/cuboids.html", fillPage("cuboids.html"));
// The demo and docs copy use AA contrast for muted text on light paper.
writeFileSync(
  "site/family.css",
  `${readFileSync(familyCssPath(), "utf8").trimEnd()}

:root { --muted: #646862; }
kazoku-page-header { margin-bottom: 12px; }
.embed-options { display: grid; gap: 8px; }
.embed-options .fam-row { gap: 8px 14px; }
.embed-options fieldset { min-inline-size: 0; margin: 0; }
`,
);
for (const file of [
  "downloads.js",
  "kyuubu.css",
  "cuboids.css",
  "app.js",
  "app-controls.js",
  "app-draw.js",
  "app-page.js",
  "app-play.js",
  "app-solve.js",
  "app-solves.js",
  "app-state.js",
  "app-words.js",
  "famous.js",
  "cubes.js",
  "cuboids.js",
  "snippets.js",
  "builder.js",
  "builder-code.js",
])
  cpSync(`demo/${file}`, `site/${file}`);
// The two pages made to sit in another site's iframe: each has the credit line in its small form.
const embedCredits = pageCreditsHtml(
  { en: ["A puzzle from the Kyuubu package (MIT)."], ja: ["Kyuubu パッケージ（MIT）のパズルです。"] },
  { href: "https://johnmorrisdotca.github.io/kyuubu/", embed: true },
);
for (const [from, to] of [
  ["embed.html", "embed.html"],
  ["scramble-embed.html", "embed-scramble.html"],
])
  writeFileSync(
    `site/${to}`,
    readFileSync(`demo/${from}`, "utf8").replace("<!--frame:credits-->", () => embedCredits),
  );
cpSync("docs/cube.png", "site/cube.png");
cpSync("docs/cuboids.jpg", "site/cuboids.jpg");
cpSync("dist", "site/dist", { recursive: true });
// The family's card, dark card and icon, at <site>/thumbnail.png, thumbnail-dark.png and icon.png.
publishThumbnails(".", "site");
// The API reference, made from the source: every export of every entry point.
writeFileSync("site/api.css", API_CSS);
writeFileSync(
  "site/api.html",
  apiPage({
    id,
    name: "Kyuubu",
    icon: /rel="icon" href="([^"]+)"/.exec(page)?.[1] ?? "",
    header: pageHeaderHtml({
      en: {
        name: "Kyuubu キューブ",
        what: "API reference",
        description: "Every export of the Kyuubu package, with its signature and its documentation.",
      },
      ja: {
        name: "キューブ Kyuubu",
        what: "API リファレンス",
        description: "Kyuubu パッケージのすべてのエクスポートを、シグネチャとドキュメントつきで載せています。",
      },
    }),
    credits,
  }),
);
console.log("site/ is ready: serve it, or let the Pages workflow publish it.");

writeFileSync(
  "site/family-embed-builder.js",
  `export const FAMILY_EMBED_BUILDER_WORDS = ${JSON.stringify(FAMILY_EMBED_BUILDER_WORDS)};\nexport ${familyEmbedBuilder.toString()};\n`,
);
writeFileSync(
  "site/builder-code.js",
  readFileSync("demo/builder-code.js", "utf8")
    .replace('from "../dist/index.js"', 'from "./dist/index.js"')
    .replace('from "@johnmorrisdotca/kazoku-ui/family-template"', 'from "./family-embed-builder.js"'),
);

const bundle = (options) => build({ bundle: true, format: "esm", minify: true, logLevel: "silent", ...options });
await bundle({
  stdin: { contents: 'import "@johnmorrisdotca/kazoku-ui/page-frame/define";\n', resolveDir: process.cwd() },
  outfile: "site/page-frame.js",
});
// The demo's "Put it in your page": kazoku-ui's embed panel, filled with this package's choices and code.
await bundle({ entryPoints: ["demo/embed-panel.js"], outfile: "site/embed-panel.js", external: ["./dist/*"] });
