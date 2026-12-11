// Builds the static demo for GitHub Pages into ./site: the page, its two stylesheets, its
// script and the compiled library. The header, the footer and the language chooser come from
// scripts/family-template.mjs, which every package in the family shares unchanged.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";

import { API_CSS, apiPage } from "./api.mjs";
import {
  FAMILY_EMBED_BUILDER_WORDS,
  FAMILY_SCRIPT,
  familyEmbedBuilder,
  familyFooter,
  familyHead,
  familyHeader,
  familyUnreviewed,
} from "./family-template.mjs";
import { publishThumbnails, thumbnailHead } from "./family-thumbnail.mjs";

const id = "kyuubu";
const ALT = "Kyuubu: a 2×2, a 3×3, a 4×4 and a 5×5 cube, each scrambled, drawn in CSS 3D.";
const parts = {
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
  script: `<script>${FAMILY_SCRIPT}</script>`,
};
// The front page's link preview is the family's card (scripts/family-thumbnail.mjs).
parts.head += `\n    ${thumbnailHead(JSON.parse(readFileSync("package.json", "utf8")), { alt: ALT })}`;

const fillPage = (file) =>
  readFileSync(`demo/${file}`, "utf8").replace(/<!-- family:(\w+) -->/g, (_whole, name) => {
    if (!(name in parts)) throw new Error(`demo/${file} asks for family:${name}, which the template does not have`);
    return parts[name];
  });
const page = fillPage("index.html");

rmSync("site", { recursive: true, force: true });
mkdirSync("site", { recursive: true });
writeFileSync("site/index.html", page);
writeFileSync("site/famous.html", fillPage("famous.html"));
writeFileSync("site/cubes.html", fillPage("cubes.html"));
writeFileSync("site/builder.html", fillPage("builder.html"));
writeFileSync("site/cuboids.html", fillPage("cuboids.html"));
// Keep the shared source intact. The demo and docs copy use AA contrast for muted text on light paper.
const familyCss = readFileSync("demo/family.css", "utf8");
writeFileSync("site/family.css", `${familyCss.slice(familyCss.indexOf("\n") + 1)}\n:root { --muted: #646862; }\n`);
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
  "embed.html",
  "embed-scramble.html",
])
  cpSync(`demo/${file}`, `site/${file}`);
cpSync("docs/cube.png", "site/cube.png");
cpSync("docs/cuboids.jpg", "site/cuboids.jpg");
cpSync("dist", "site/dist", { recursive: true });
// The family's card, dark card and icon, at <site>/thumbnail.png, thumbnail-dark.png and icon.png.
publishThumbnails(".", "site");
// The API reference, made from the source: every export of every entry point.
writeFileSync("site/api.css", API_CSS);
writeFileSync(
  "site/api.html",
  apiPage({ id, name: "Kyuubu", icon: /rel="icon" href="([^"]+)"/.exec(page)?.[1] ?? "" }),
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
    .replace('from "../scripts/family-template.mjs"', 'from "./family-embed-builder.js"'),
);
