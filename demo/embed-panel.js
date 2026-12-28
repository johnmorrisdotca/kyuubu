// The demo's "Put it in your page": kazoku-ui's embed panel, filled with the puzzle the page is showing and its code.
// Each page says what it is showing in <html data-chosen>; the panel starts from that and follows it.
import "@johnmorrisdotca/kazoku-ui/embed-panel/define";
import { CuboidView } from "./dist/cuboid/draw.js";
import { CUBOID_PRESETS } from "./dist/cuboid/index.js";
import { CUBE_THEMES, CubeView } from "./dist/index.js";
import { embedAddress, isCube, sidesOf, snippet, USUAL } from "./snippets.js";

const WORDS = {
  en: {
    title: "Put it in your page",
    text: "Choose a cube or a cuboid, then take the code for your page.",
    build: "Build an embed",
    theme: "Theme",
    size: "Size",
    themes: { paper: "Paper", standard: "Standard", stickerless: "Stickerless" },
    own: "Your colours",
    cubes: "Cubes",
    cuboids: "Cuboids",
    cube: (name) => `${name} cube`,
    cuboid: (name) => `${name} cuboid`,
    credit: "Kyuubu is open source under the MIT licence.",
  },
  ja: {
    title: "自分のページに入れる",
    text: "キューブか直方体を選ぶと、ページ用のコードをコピーできます。",
    build: "埋め込みコードの作成",
    theme: "テーマ",
    size: "サイズ",
    themes: { paper: "ペーパー", standard: "標準", stickerless: "ステッカーレス" },
    own: "自分で選んだ色",
    cubes: "キューブ",
    cuboids: "直方体",
    cube: (name) => `${name}のキューブ`,
    cuboid: (name) => `${name}の直方体`,
    credit: "Kyuubu は MIT ライセンスのオープンソースです。",
  },
};

const panel = document.getElementById("embed-panel");
const themes = document.getElementById("embed-theme");
const sizes = document.getElementById("embed-size");
const header = document.querySelector("kazoku-page-header");
const lang = () => (document.documentElement.lang === "ja" ? "ja" : "en");
let choices = { ...USUAL };
let shown = null;
let drawn = null;
let size = USUAL.size;

const now = () => ({ ...choices, size, lang: lang() });
const sign = (puzzle) => {
  const sides = sidesOf(puzzle);
  return (isCube(puzzle) ? sides.slice(1) : sides).join("×");
};
const presetOf = (puzzle) => CUBOID_PRESETS.find(({ dims }) => dims.join("x") === puzzle);
/** What a puzzle is called, in one language. */
function nameOf(puzzle, language) {
  const words = WORDS[language];
  if (isCube(puzzle)) return words.cube(sign(puzzle));
  const preset = presetOf(puzzle);
  return preset === undefined ? words.cuboid(sign(puzzle)) : `${preset.name[language]} ${preset.label}`;
}

/** Every puzzle the picker offers: the cubes, the named cuboids, and the page's own shape when it has no name. */
function items(language) {
  const words = WORDS[language];
  const ids = [2, 3, 4, 5, 6, 7].map((n) => `${n}x${n}x${n}`);
  const cuboids = CUBOID_PRESETS.map(({ dims }) => dims.join("x"));
  if (!ids.includes(choices.puzzle) && !cuboids.includes(choices.puzzle)) cuboids.push(choices.puzzle);
  return [...ids, ...cuboids].map((id) => ({
    id,
    label: isCube(id) ? sign(id) : nameOf(id, language),
    group: isCube(id) ? words.cubes : words.cuboids,
    words: `${nameOf(id, "en")} ${nameOf(id, "ja")}`,
  }));
}

/** The picture the code makes: the puzzle itself, ready to turn. */
function preview() {
  const at = now();
  const box = document.createElement("div");
  box.style.cssText = `width: ${at.size}px; height: ${at.size}px; position: relative; align-self: start`;
  const options = {
    ...(at.theme ? { theme: CUBE_THEMES[at.theme] } : { colours: at.colours, plastic: at.plastic }),
    turnMs: at.turnMs,
    locale: at.lang,
  };
  drawn?.destroy();
  drawn = isCube(at.puzzle)
    ? new CubeView(box, { ...options, size: sidesOf(at.puzzle)[0] })
    : new CuboidView(box, { ...options, dims: sidesOf(at.puzzle) });
  return box;
}

function refresh() {
  const at = now();
  const words = WORDS[at.lang];
  document.getElementById("put-title").textContent = words.title;
  document.getElementById("put-text").textContent = words.text;
  document.getElementById("put-builder").textContent = words.build;
  document.getElementById("embed-theme-label").textContent = words.theme;
  themes.replaceChildren(
    ...Object.keys(CUBE_THEMES).map((theme) => {
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.value = theme;
      button.textContent = words.themes[theme] ?? theme;
      button.setAttribute("aria-pressed", String(theme === at.theme));
      button.addEventListener("click", () => {
        choices.theme = theme;
        refresh();
      });
      return button;
    }),
  );
  document.getElementById("embed-size-label").textContent = words.size;
  for (const button of sizes.querySelectorAll("button"))
    button.setAttribute("aria-pressed", String(Number(button.dataset.value) === size));
  panel.setAttribute("lang", at.lang);
  panel.setAttribute("size", String(size));
  panel.items = items(at.lang);
  panel.value = at.puzzle;
  panel.openHref = embedAddress(at, "");
  panel.update();
}

/** What the page is showing, read again when it says something new. */
function follow() {
  const said = document.documentElement.dataset.chosen;
  if (said === undefined || said === shown) return false;
  shown = said;
  choices = { ...USUAL, ...JSON.parse(said) };
  return true;
}

/** The header line names the puzzle the page is showing. */
function name() {
  if (shown === null || !header) return;
  const { puzzle } = JSON.parse(shown);
  header.texts = {
    en: { name: "Kyuubu キューブ", what: nameOf(puzzle, "en"), description: header.getAttribute("description") },
    ja: { name: "キューブ Kyuubu", what: nameOf(puzzle, "ja"), description: header.getAttribute("description-ja") },
  };
}

panel.addEventListener("kazoku-embedchange", ({ detail }) => {
  if (detail.reason === "pick") choices.puzzle = detail.value;
  if (detail.reason === "pick") refresh();
});
for (const button of sizes.querySelectorAll("button"))
  button.addEventListener("click", () => {
    size = Number(button.dataset.value);
    refresh();
  });
panel.generate = ({ kind, size, preview: picture }) => snippet(kind, { ...now(), size }, picture ? "" : undefined);
panel.preview = ({ kind }) => (kind === "iframe" ? undefined : preview());
panel.credits = () => WORDS[lang()].credit;
new MutationObserver(() => {
  if (follow()) name();
  refresh();
}).observe(document.documentElement, { attributeFilter: ["lang", "data-chosen"] });
follow();
name();
refresh();
