// The package supplies its words and preview; the shared builder draws the controls and code.
import { CuboidView } from "./dist/cuboid/draw.js";
import { parseCuboidDims } from "./dist/cuboid/index.js";
import { CUBE_THEMES, CubeView, DEFAULT_COLOURS, DEFAULT_PLASTIC } from "./dist/index.js";
import { mountPlayer } from "./dist/player.js";
import { FAMILY_EMBED_BUILDER_WORDS } from "./family-embed-builder.js";
import "./dist/element-define.js";
import { builder } from "./builder-code.js";

const WORDS = {
  en: {
    ...FAMILY_EMBED_BUILDER_WORDS.en,
    pitch: "Twisty cube and box puzzles to turn, scramble and solve in your browser.",
    name: "Kyuubu is how Japanese says “cube”.",
    nameLink: "About the name",
    toCube: "The cube",
    toFamous: "Famous solves",
    toCubes: "Turning cubes",
    toCuboids: "Cuboids",
    pageDocs: "Docs",
    pageApi: "API",
    toBuilder: "Builder",
    foot: "Nothing here is stored. The choices are in the address, so a link shares the puzzle. Rubik's Cube is a trademark of its owner; Kyuubu is not affiliated with it.",
    makerView: "A cube to turn",
    makerCuboid: "A cuboid to turn",
    makerCuboidSays:
      "Choose the width, height and depth. Drag a layer or use the keys to turn it. A rectangular slice turns halfway.",
    noteDims: "Enter three sides from 1 to 7, like 2x3x3. The puzzle cannot be 1×1×1.",
    makerPlayer: "A solve to watch",
    makerTurning: "A cube that keeps turning",
    makerViewSays:
      "A cube a person turns by hand: drag a layer, use the keys or notation. Made with CubeView, or <Kyuubu /> in React.",
    makerPlayerSays:
      "A solve played back at the pace it was made, with each move shown and listed, a slider, and a way to turn it yourself. Made with mountPlayer, or the <kyuubu-cube> tag.",
    makerTurningSays:
      "A cube that keeps turning by itself, for a background, a widget or a list. Made with the <kyuubu-scramble> tag.",
    copyLink: "Copy a link to this puzzle",
    noteMoves: "The moves could not be read: {what}",
  },
  ja: {
    ...FAMILY_EMBED_BUILDER_WORDS.ja,
    pitch: "キューブや直方体のパズルを、ブラウザーで回して、混ぜて、解けます。",
    name: "「キューブ」は、英語の cube を日本語で書いたものです。",
    nameLink: "名前について",
    toCube: "キューブ",
    toFamous: "有名なソルブ",
    toCubes: "回り続けるキューブ",
    toCuboids: "直方体",
    pageDocs: "ドキュメント",
    pageApi: "API",
    toBuilder: "ビルダー",
    foot: "ここでは何も保存しません。選択はアドレスに入るので、リンクでパズルを共有できます。Rubik's Cube は権利者の商標です。Kyuubu は権利者とは関係ありません。",
    makerView: "手で回すキューブ",
    makerCuboid: "手で回す直方体",
    makerCuboidSays:
      "幅、高さ、奥行きを選びます。層をドラッグするか、キーで回します。断面が長方形の層は半回転します。",
    noteDims: "2x3x3のように、1から7までの数字を3つ入れてください。1×1×1は使えません。",
    makerPlayer: "見るソルブ",
    makerTurning: "回り続けるキューブ",
    makerViewSays:
      "手で回すキューブです。層をドラッグしたり、キーや回転記号で回します。CubeView、または React の <Kyuubu /> で作ります。",
    makerPlayerSays:
      "ソルブを実際の速さで再生します。各手の表示と一覧、スライダー、自分で回す機能があります。mountPlayer、または <kyuubu-cube> タグで作ります。",
    makerTurningSays:
      "ひとりでに回り続けるキューブです。背景やウィジェット、リストに使えます。<kyuubu-scramble> タグで作ります。",
    copyLink: "このパズルへのリンクをコピー",
    noteMoves: "手順を読めませんでした： {what}",
  },
};

function renderPreview({ stage, maker, call, attrs: attributes, note, say }) {
  const options = {};
  const colours = {};
  for (const entry of call) {
    if (entry.name.startsWith("colours.")) colours[entry.name.slice(8)] = entry.value;
    else options[entry.name] = entry.name === "theme" ? CUBE_THEMES[entry.value] : entry.value;
  }
  if (Object.keys(colours).length) options.colours = colours;
  if (maker === "view") return new CubeView(stage, { ...options, size: options.size ?? 3 });
  if (maker === "cuboid") {
    const dims = parseCuboidDims(options.dims);
    if (dims === null) {
      note.textContent = say("noteDims");
      return null;
    }
    return new CuboidView(stage, { ...options, dims });
  }
  if (maker === "player") {
    const preview = mountPlayer(stage, options);
    if (preview.fault !== null) {
      const where = preview.fault.fault;
      note.textContent = say("noteMoves", { what: where === undefined ? preview.fault.part : `“${where.token}”` });
    }
    return preview;
  }
  const cube = document.createElement("kyuubu-scramble");
  for (const [name, value] of attributes) cube.setAttribute(name, value);
  stage.append(cube);
  return { destroy: () => cube.remove() };
}

function docsLanguage(options) {
  const updateDocs = (lang) => {
    for (const link of document.querySelectorAll('header [data-say="pageDocs"]'))
      link.setAttribute("href", lang === "ja" ? "docs/ja/index.html" : "docs/index.html");
  };
  const page = globalThis.familyLanguage({
    ...options,
    onChange: (lang) => {
      updateDocs(lang);
      options.onChange?.(lang);
    },
  });
  updateDocs(page.lang);
  return page;
}

builder.mount({
  language: docsLanguage,
  words: WORDS,
  initial: { view: {}, cuboid: { dims: "2x3x3" }, player: {}, turning: { scale: "medium" } },
  classPrefix: "cube-bld",
  renderPreview,
  colourDefault: (option) =>
    option.id === "plastic" ? (option.default ?? DEFAULT_PLASTIC) : DEFAULT_COLOURS[option.names.view.slice(8)],
});
