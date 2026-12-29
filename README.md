<p align="center"><a href="https://johnmorrisdotca.github.io/kyuubu/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kyuubu/main/docs/images/thumbnail-dark.png"><img src="https://raw.githubusercontent.com/johnmorrisdotca/kyuubu/main/docs/images/thumbnail.png" alt="Kyuubu: a 2×2, a 3×3, a 4×4 and a 5×5 cube, each scrambled, drawn in CSS 3D." width="1200"></picture></a></p>

<h1 align="center">Kyuubu <sub>キューブ</sub> — Twisty cube puzzle for the browser</h1>

<p align="center"><strong>A turning cube for the browser, with a solve you can follow.</strong><br>
2×2 to 7×7, drawn in plain CSS 3D. Turn it by drag, touch, wheel, keys or cubers' notation; scramble it from a seed; and watch the layer-by-layer method solve it one named step at a time.</p>

<p align="center"><strong>ブラウザーで回せるキューブと、たどれる解き方。</strong><br>
2×2から7×7まで、CSS 3Dだけで描きます。ドラッグ、タッチ、ホイール、キー、愛好家の記法で回し、シードからスクランブルし、層ごとの解き方を名前の付いた手順で1つずつ見られます。</p>

<p align="center">
  <a href="https://github.com/johnmorrisdotca/kyuubu/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/johnmorrisdotca/kyuubu/actions/workflows/ci.yml/badge.svg"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/kyuubu"><img alt="npm" src="https://img.shields.io/npm/v/@johnmorrisdotca/kyuubu?color=2f5d4a"></a>
  <a href="./LICENSE"><img alt="MIT licence" src="https://img.shields.io/badge/licence-MIT-2f5d4a"></a>
  <img alt="No dependencies" src="https://img.shields.io/badge/dependencies-0-2f5d4a">
  <img alt="TypeScript" src="https://img.shields.io/badge/types-TypeScript-3178c6">
  <a href="https://johnmorrisdotca.github.io/kyuubu/docs/api/main/index.html"><img alt="45.3 kB minified and gzipped" src="https://img.shields.io/badge/min%2Bgzip-45.3%20kB-2f5d4a"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/kyuubu#provenance"><img alt="Published with npm provenance" src="https://img.shields.io/badge/npm-provenance-2f5d4a"></a>
</p>

<p align="center"><a href="https://johnmorrisdotca.github.io/kyuubu/"><strong>Turn a cube →</strong></a> · <a href="https://johnmorrisdotca.github.io/kyuubu/docs/">Documentation</a> · <a href="https://johnmorrisdotca.github.io/kyuubu/docs/guides/getting-started.html">Getting started</a> · <a href="https://johnmorrisdotca.github.io/kyuubu/api.html">API reference</a> · <a href="https://johnmorrisdotca.github.io/kyuubu/builder.html">Build a cube</a></p>

<table align="center">
<tr>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kyuubu/main/docs/images/hero-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kyuubu/main/docs/images/hero-desk-light.webp" alt="A scrambled 3×3 on green felt, three steps into its solve, under the demo's header: the Solve tab naming the White cross step with its reason, the timer and the move count above the cube, and the 2×2 to 7×7 sizes and the scramble and undo buttons under it." width="720">
</picture>
<br><em>A scrambled 3×3, three steps into its solve, on a desk.</em><br><em>パソコンの画面。スクランブルした3×3を、解き方の3手順目まで進めたところです。</em>
</td>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kyuubu/main/docs/images/hero-phone-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kyuubu/main/docs/images/hero-phone-light.webp" alt="The same cube on a phone, in Japanese: the timer and move count above it, the 2×2 to 7×7 sizes under it, the buttons, and the tabs for the solve, the notation and the colours." width="220">
</picture>
<br><em>The cube on a phone, in Japanese, in the device's light or dark.</em><br><em>スマートフォンで見る、日本語表示のキューブ。端末の明るい表示と暗い表示に合わせます。</em>
</td>
</tr>
</table>

A 3D cube simulator, a cube model, a scramble generator and a beginner's
solver for the twisty puzzle everybody knows, from the 2×2 to the 7×7.

2×2から7×7までの、おなじみの立体パズルの3Dシミュレーター、キューブの仕組み、スクランブル生成、初心者向けの解き方です。

- **What is different.** The cube is drawn in CSS 3D, with no canvas and no
  WebGL, so it is sharp at any size and a screen reader is told what it is.
  Under it is a plain model: a cube is a string, a turn is a pure function.
  And the solve it shows is the one a person learns, step by named step.
  **ほかと違うところ。** キャンバスもWebGLも使わずCSS 3Dで描くため、どの大きさでもくっきりと表示され、読み上げソフトにもそれが何かが伝わります。その下にあるのはシンプルな仕組みで、キューブは文字列、回転は副作用のない関数です。解き方は、人が実際に覚える方法を、名前の付いた手順で1つずつ見せます。
- **What it costs a project.** Nothing: no dependencies, and one import.
  **プロジェクトの負担。** ありません。依存パッケージはなく、importは1つです。

## A cube in 30 seconds / 30秒で使う

```sh
npm install @johnmorrisdotca/kyuubu    # or pnpm add, or yarn add
```

```ts
import { cubeSolved, movesNotation, randomScramble, seededRandom, solveSteps, solvedCube, turnAll } from "@johnmorrisdotca/kyuubu";

const scramble = randomScramble(3, 25, seededRandom("club night"));
movesNotation(scramble, 3);                        // "B L' S' U' F' R2 B R U2 B' R2 …": the same for everyone with the seed
const cube = turnAll(solvedCube(3), 3, scramble);  // a cube is a string of 54 letters
const steps = solveSteps(cube, 3)!;                // 17 steps: hold, white cross, white corners, …
cubeSolved(turnAll(cube, 3, steps.flatMap((step) => step.moves)), 3);   // true
```

On a page, one line draws a cube a person can turn:

ページでは、1行で人が回せるキューブを置けます。

```ts no-check
import { CubeView } from "@johnmorrisdotca/kyuubu";

new CubeView(document.getElementById("cube"), { size: 3, keyboard: "page" });
```

And from a terminal, on Linux, macOS or Windows:

Linux、macOS、Windowsのターミナルからも使えます。

```sh
npx @johnmorrisdotca/kyuubu --seed table   # D' R2 U' F2 L' S L F' R E' B' R2 D S' R' E' B2 L' B' D2 F' E S U' M'
```

Or with nothing to install, [turn a cube in the demo](https://johnmorrisdotca.github.io/kyuubu/).

インストールせずに、[デモでキューブを回す](https://johnmorrisdotca.github.io/kyuubu/)こともできます。

## Who it is for / 対象

- **Puzzle and game sites.** A cube that works by mouse, finger and keyboard,
  at any size from 2×2 to 7×7, with every turn handed to your code and a
  state small enough to store in a column.
  **パズルやゲームのサイト。** マウス、指、キーボードで使え、2×2から7×7までのどの大きさでも、すべての回転をコードに伝えます。状態はデータベースの1列に入る小ささです。
- **Speedcubing tools.** Scrambles from a seed (`--seed "club night"`), moves
  read and written in notation (`R U R' U'`), and a check that a solve solves
  its scramble, in the browser, on a server or in a terminal.
  **スピードキューブのツール。** シードからのスクランブル（`--seed "club night"`）、記法の読み書き（`R U R' U'`）、解答がそのスクランブルを解いているかの確認を、ブラウザー、サーバー、ターミナルでできます。
- **Teaching.** The beginner's layer-by-layer method for any 2×2 or 3×3, as
  steps with names, reasons and the algorithm each one uses, in English,
  Japanese and French.
  **教える場面。** どの2×2や3×3にも使える初心者向けの層ごとの解き方を、名前、理由、使う手順の付いた段階にします。英語、日本語、フランス語があります。
- **Anybody who wants one on a page.** Give an element a size, and there is a
  cube in it.
  **ページにキューブを置きたい人。** 要素に大きさを指定すれば、その中にキューブが表示されます。

"Rubik's Cube" is a trademark of its owner. Kyuubu is not affiliated with or
endorsed by them; it is a turning cube of its own, worked out from geometry.

「Rubik's Cube」は権利者の商標です。Kyuubuは権利者と関係がなく、推奨も受けていません。形の計算から作った、独自の回るキューブです。

## Features / 機能

- **Any size, one model.** The 2×2 up to the 7×7 run on the same few lines of
  geometry. There are no hand-written tables of face cycles.
  **どの大きさも1つの仕組み。** 2×2から7×7まで、同じ数行の幾何の計算で動きます。面の入れ替えを手で書いた表はありません。
- **Real 3D in plain CSS.** Every sticker is an element given its whole
  place on the screen in one `matrix3d`, worked out by the cube itself, with
  nothing nested in 3D, so no browser can draw it flat. While a layer turns,
  the inside of the cube shows as plastic, never as a hole.
  **CSSだけで本当の3D。** シールは1枚ずつ要素で、キューブが計算した1つの`matrix3d`で画面上の位置を決めます。3Dの入れ子がないので、平らに描かれるブラウザーはありません。層を回している間は内側がプラスチックとして見え、穴にはなりません。
- **Every way of turning it.** Drag a sticker; roll the wheel over one; use a
  finger; press the keys cubers write with; or hand it notation from code.
  **どんな回し方も。** シールをドラッグする、ホイールを回す、指を使う、キューブ愛好家が記法に使う文字のキーを押す、コードから記法を渡すことができます。
- **The layer follows your hand.** A dragged layer turns with the pointer,
  forwards and back, and is a move only once it is let go past a point of no
  return. Start a turn, think better of it, and take it back.
  **層が手についてきます。** ドラッグした層はポインターと一緒に前後に回り、一定の角度を越えて離した時だけ1手になります。回し始めて、やめて戻すこともできます。
- **A plain model under the view.** A cube is a string of `6 × n × n` letters
  and a turn is a pure function, so a cube is easy to store, send, snapshot
  in a test, or check again on a server.
  **ビューの下は簡単な仕組み。** キューブは`6 × n × n`文字の文字列で、回転は副作用のない関数です。保存、送信、テストでの比較、サーバーでの再確認が簡単です。
- **Notation in and out.** It reads and writes `R U R' U'`, `2R2`, `M'`, `x`
  and the rest.
  **記法の読み書き。** `R U R' U'`、`2R2`、`M'`、`x`などを読み書きします。
- **Scrambles from a seed.** The same seed gives the same scramble in every
  browser and on every server, so a club can race one scramble.
  **シードからのスクランブル。** 同じシードはどのブラウザーやサーバーでも同じスクランブルになるので、クラブで同じ問題を競えます。
- **A solve you can follow.** The beginner's layer-by-layer method for any
  2×2 or 3×3: each step with its name, what it is for, its turns and the
  algorithms it uses.
  **たどれる解き方。** どの2×2や3×3にも使える初心者向けの解き方で、各段階に名前、目的、手、使う手順があります。
- **Shown on the cube.** The next move of a solve, or of any moves, marked on
  the cube itself: the layer lit, an arrow the way to drag it, the move in
  notation and in plain words. It waits for your hand, moves on when you
  make the move, and says so, with a way back, when you make another.
  **キューブ上で表示。** 次の手をキューブに示します。回す層を光らせ、ドラッグする向きの矢印、記法と言葉の説明を出します。操作を待ち、その手を回すと次に進みます。違う手を回すと知らせて、戻し方を示します。
- **Replay a record.** A scramble and its solve played on the cube at the
  pace it was made, with play, pause, step, speed and repeat; famous record
  solves included, each checked to end solved; and any solve pasted in, as
  it is written or as a link.
  **記録の再生。** スクランブルと解答を実際の速さで再生します。再生、一時停止、1手送り、速さ、繰り返しがあります。最後までそろうことを確かめた有名な記録の解答があり、どんな解答も、書かれたままかリンクで貼れます。
- **Embed it anywhere.** One `<kyuubu-cube>` tag, or an iframe for a site
  that allows no scripts.
  **どこにでも埋め込み。** `<kyuubu-cube>`タグ1つか、スクリプトを使えないサイトではiframeです。
- **Export and import.** A solve, scramble and moves together, as JSON that
  reads back in, as a few lines of plain text, or as CSV for a spreadsheet.
  **書き出しと読み込み。** 解答、スクランブル、手を、読み戻せるJSON、数行の文章、表計算用のCSVにします。
- **Themes.** Every colour is an option and a CSS custom property, with
  three looks included and a call to change them on a cube already drawn.
  **テーマ。** すべての色はオプションとCSSカスタムプロパティです。3つの見た目があり、表示中のキューブも変えられます。
- **A command line.** `kyuubu --seed table` in a terminal on Linux, macOS or
  Windows: scrambles, turns, a check and a solve, as text or JSON.
  **コマンドライン。** Linux、macOS、Windowsで`kyuubu --seed table`と実行します。スクランブル、回転、確認、解き方を、テキストかJSONで出します。
- **Cuboids.** The Floppy 1×3×3, the Tower 2×2×3, the Domino 2×3×3 and any
  `a × b × c` from 1 to 7: turned by drag with the rule that a layer turns a
  quarter only where its slice is square, written in the same notation, and
  scrambled to a state chosen fairly. [Its own section](docs/CUBOIDS-USE.md#cuboids).
  **直方体。** Floppy 1×3×3、Tower 2×2×3、Domino 2×3×3など、1から7までの`a × b × c`。断面が正方形の層だけ4分の1回せる決まりでドラッグして回し、同じ記法で書き、偏りなく選んだ状態にスクランブルします。
- **English, Japanese and French**, for everything the package says to a person.
  **英語、日本語、フランス語。** パッケージが人に伝える言葉すべてに対応します。
- **Accessible.** The cube is a labelled `application`, takes the keyboard,
  and every turn can be made without a pointer.
  **アクセシビリティ。** キューブは名前の付いた`application`で、キーボードで操作でき、どの回転もポインターなしでできます。

### What's in it / 中身

Each picture is a page of [the demo](https://johnmorrisdotca.github.io/kyuubu/), taken with `pnpm screenshots:readme`, in light and dark. `Math.random` is a seeded generator in the page, so every scramble is the same and the same pictures come again.

どの画像も[デモ](https://johnmorrisdotca.github.io/kyuubu/)のページを、`pnpm screenshots:readme`で明るい表示と暗い表示で撮ったものです。ページ内の`Math.random`はシード付きの乱数なので、毎回同じスクランブルになり、同じ画像を作れます。

<table>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kyuubu/main/docs/images/the-cube-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kyuubu/main/docs/images/the-cube-desk-light.webp" alt="A scrambled 3×3 cube drawn in CSS 3D on green felt, seen at a corner with the top, front and right faces showing, with rounded stickers in six colours." width="300">
</picture>
<br><em><strong>The cube</strong>: drawn in plain CSS 3D, no canvas and no WebGL.</em><br><em><strong>キューブ</strong>はCSS 3Dだけで描きます。キャンバスもWebGLも使いません。</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kyuubu/main/docs/images/cubes-of-every-size-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kyuubu/main/docs/images/cubes-of-every-size-desk-light.webp" alt="The page of cubes of every size: a 2×2 to a 7×7 drawn one after another, and the same cube drawn large, medium and small for a list." width="400">
</picture>
<br><em><strong>Every size</strong>, from the 2×2 to the 7×7, large, medium or small.</em><br><em>2×2から7×7まで<strong>すべての大きさ</strong>を、大・中・小で。</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kyuubu/main/docs/images/builder-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kyuubu/main/docs/images/builder-desk-light.webp" alt="The builder page: a live cube on the left and on the right a form with every option, such as size, scale, theme, turn speed and keys, above the code in ES module, React, Vue, Svelte and Angular that makes exactly that cube." width="300">
</picture>
<br><em><strong>The builder</strong>: every option, the cube and the code that makes it.</em><br><em><strong>ビルダー</strong>は、全オプション、キューブ、それを作るコードを表示します。</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kyuubu/main/docs/images/famous-solves-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kyuubu/main/docs/images/famous-solves-desk-light.webp" alt="The famous solves page: a player that turns a cube through a record solve with its scramble and moves listed, scrub bar, speed buttons and a list of the moves as buttons, and the form to paste a solve of your own." width="400">
</picture>
<br><em><strong>Famous solves</strong>: replay a record, or paste a solve of your own.</em><br><em><strong>有名な解答</strong>。記録を再生するか、自分の解答を貼れます。</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kyuubu/main/docs/images/cuboid-domino-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kyuubu/main/docs/images/cuboid-domino-desk-light.webp" alt="The cuboids page: a scrambled 2×3×3 Domino drawn like the cube, a row of shapes to choose from and the scramble, undo and reset buttons." width="400">
</picture>
<br><em><strong>Cuboids</strong>: a Domino, and shapes from 1×1×2 to 7×7×7.</em><br><em><strong>直方体</strong>。Dominoや、1×1×2から7×7×7までの形。</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kyuubu/main/docs/images/cuboid-pillar-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kyuubu/main/docs/images/cuboid-pillar-desk-light.webp" alt="The cuboids page with a scrambled 3×4×3 pillar, taller than it is wide, on the green felt with the same buttons and the shapes to choose from." width="400">
</picture>
<br><em><strong>A pillar</strong>: any box, scrambled and turned by hand.</em><br><em><strong>柱形</strong>。どんな箱形もスクランブルして手で回せます。</em>
</td>
</tr>
</table>

## Use it in your project / プロジェクトで使う

### Install / インストール

```sh
npm install @johnmorrisdotca/kyuubu
```

```sh
pnpm add @johnmorrisdotca/kyuubu
```

```sh
yarn add @johnmorrisdotca/kyuubu
```

A page with no bundler loads the cube as a tag from a CDN, naming the major version so that a release that changes what you use is one you choose:

バンドラーを使わないページでは、CDNからキューブをタグとして読み込みます。使う部分が変わる版に上げる時を自分で決められるよう、メジャーバージョンを指定します。

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/kyuubu@1/dist/element-define.js"></script>
```

Kyuubu is three things, each usable without the others: **an API** of plain
functions (turn, read notation, scramble, solve, save), **a view** you put in
any element, and **a React component** that wraps the view.

Kyuubuは3つに分かれ、それぞれ単独で使えます。普通の関数の**API**（回す、記法を読む、スクランブル、解く、保存）、好きな要素に置く**ビュー**、ビューを包む**Reactコンポーネント**です。

The view fills the element it is given, so that element needs a size and a
position (`relative` or `absolute`).

ビューは渡した要素いっぱいに表示するため、その要素には大きさと位置（`relative`か`absolute`）が必要です。

### Install under another name / 別の名前でインストールする

The alias uses the same package under a name in your own project.

自分のプロジェクトで別の名前を付けて、同じパッケージを使えます。

```sh
npm install cube@npm:@johnmorrisdotca/kyuubu
```

```ts no-check
import { solvedCube } from "cube";
```

### 1. The API alone / 1. APIだけを使う

```ts
import { cubeSolved, movesNotation, parseMoves, solvedCube, turnAll, undoAll } from "@johnmorrisdotca/kyuubu";

const moves = parseMoves("R U R' U'", 3);          // the turns, or null where any of it is not one
if (moves !== null) {
  const cube = turnAll(solvedCube(3), 3, moves);   // "UULUUFUUFRRUBRRURRFFDFFUFFFDDRDDDDDDBLLLLLLLLBRRBBBBBB"
  cubeSolved(cube, 3);                             // false
  movesNotation(undoAll(moves), 3);                // "U R U' R'": the turns that take it back
  cubeSolved(turnAll(cube, 3, undoAll(moves)), 3); // true
}
```

It has no DOM in it, so it runs the same on a server: scramble there, send
the scramble, and check the moves a player sends back.

DOMを使わないので、サーバーでも同じように動きます。サーバーでスクランブルを作って送り、利用者が返した手を確かめられます。

### 2. The view, in plain HTML / 2. 普通のHTMLでビューを使う

```html
<div id="cube" style="width: 300px; height: 300px; position: relative"></div>
<p id="turned"></p>
<script type="module">
  import { CubeView, moveNotation } from "./node_modules/@johnmorrisdotca/kyuubu/dist/index.js";

  new CubeView(document.getElementById("cube"), {
    size: 3,
    keyboard: "page",
    onTurn: (move) => (document.getElementById("turned").textContent = moveNotation(move, 3)),
  });
</script>
```

The files are ES modules and need no build. With a bundler, import from
`@johnmorrisdotca/kyuubu` as everywhere else on this page.

ファイルはESモジュールで、ビルドは不要です。バンドラーを使う場合は、このページのほかの例と同じく`@johnmorrisdotca/kyuubu`から読み込みます。

### 3. React

```tsx
import { useState } from "react";
import { createRoot } from "react-dom/client";
import { moveNotation } from "@johnmorrisdotca/kyuubu";
import { Kyuubu } from "@johnmorrisdotca/kyuubu/react";

function App() {
  const [turned, setTurned] = useState("");
  return (
    <>
      <Kyuubu size={3} keyboard="page" style={{ maxWidth: 300 }} onTurn={(move) => setTurned(moveNotation(move, 3))} />
      <p id="turned">{turned}</p>
    </>
  );
}
createRoot(document.getElementById("app")).render(<App />);
```

The component takes the view's options as props, plus `className`, `style`
and any `data-*` for its `<div>`. With no `className` the box is a square as
wide as its container. The cube is made in the browser after the first
render, so server rendering draws an empty box and nothing needs a provider.
In Next.js, use it from a client component (`"use client"`).

コンポーネントはビューのオプションをpropsとして受け取り、`<div>`用の`className`、`style`、`data-*`も使えます。`className`がないと、箱は入れ物の幅の正方形です。キューブは最初の描画の後にブラウザーで作るため、サーバー描画では空の箱になり、providerは不要です。Next.jsではクライアントコンポーネント（`"use client"`）で使います。

### 4. Vue

```vue
<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import { CubeView, moveNotation } from "@johnmorrisdotca/kyuubu";

const box = ref(null);
const turned = ref("");
let cube;
onMounted(() => {
  cube = new CubeView(box.value, { size: 3, keyboard: "page", onTurn: (move) => (turned.value = moveNotation(move, 3)) });
});
onBeforeUnmount(() => cube?.destroy());
</script>

<template>
  <div ref="box" style="width: 300px; height: 300px; position: relative"></div>
  <p id="turned">{{ turned }}</p>
</template>
```

### 5. Svelte and Angular / 5. SvelteとAngular

The same one call in the framework's mount hook, and `destroy()` on the way
out:

フレームワークのマウント時の処理で同じ呼び出しを1回行い、外れる時に`destroy()`を呼びます。

```svelte
<script>
  import { onMount } from "svelte";
  import { CubeView, moveNotation } from "@johnmorrisdotca/kyuubu";

  let box;
  let turned = $state("");
  onMount(() => {
    const cube = new CubeView(box, { size: 3, keyboard: "page", onTurn: (move) => (turned = moveNotation(move, 3)) });
    return () => cube.destroy();
  });
</script>

<div bind:this={box} style="width: 300px; height: 300px; position: relative"></div>
<p id="turned">{turned}</p>
```

```ts no-check
// Angular: a standalone component
@Component({
  selector: "check-root",
  template: `<div #box style="width: 300px; height: 300px; position: relative"></div><p id="turned">{{ turned() }}</p>`,
})
class App implements OnDestroy {
  private box = viewChild.required<ElementRef<HTMLElement>>("box");
  private cube?: CubeView;
  turned = signal("");
  constructor() {
    afterNextRender(() => {
      this.cube = new CubeView(this.box().nativeElement, { size: 3, keyboard: "page", onTurn: (move) => this.turned.set(moveNotation(move, 3)) });
    });
  }
  ngOnDestroy() {
    this.cube?.destroy();
  }
}
```

Each of the five is built from the packed tarball, opened in Chromium and
WebKit, and turned with a key by `scripts/check-frameworks.mjs` before a
release names it. The examples above are the ones it builds.

5つの例はすべて、リリースで対応をうたう前に、`scripts/check-frameworks.mjs`がパックしたtarballからビルドし、ChromiumとWebKitで開いてキーで回します。上の例が、そのビルドする内容です。

### Guides / ガイド

| Guide / ガイド | What it covers / 内容 |
| --- | --- |
| [Plain HTML and CDNs / 素のHTMLとCDN](docs/guides/html-and-cdn.md) ([日本語](docs/guides/ja/html-and-cdn.md)) | One module script from jsDelivr or unpkg<br>jsDelivr か unpkg のモジュールスクリプト1つ |
| [Vite and webpack / Viteとwebpack](docs/guides/bundlers.md) ([日本語](docs/guides/ja/bundlers.md)) | Install it and build it<br>インストールしてビルドします |
| [Embed in an iframe / iframeで埋め込む](docs/guides/embed-in-an-iframe.md) ([日本語](docs/guides/ja/embed-in-an-iframe.md)) | One iframe of the embed page<br>埋め込みページの iframe 1つ |
| [React, Vue, Svelte and Angular / React、Vue、Svelte、Angular](docs/guides/frameworks.md) ([日本語](docs/guides/ja/frameworks.md)) | A cube in each framework<br>各フレームワークでのキューブ |
| [TypeScript and Node / TypeScriptとNode](docs/guides/typescript-and-node.md) ([日本語](docs/guides/ja/typescript-and-node.md)) | The types, and the rules on a server<br>型の使い方と、サーバーでのルール判定 |
| [More examples / そのほかの例](docs/guides/more-examples.md) ([日本語](docs/guides/ja/more-examples.md)) | A CDN page, named solves, server checks, saved solves, a cuboid and colours<br>CDNのページ、名前付きの解き方、サーバーでの確認、解答の保存、直方体、色 |
| [Builder and types / ビルダーと型](docs/guides/options-and-types.md) ([日本語](docs/guides/ja/options-and-types.md)) | Every builder option, types, sizes and downloads<br>ビルダーの全オプション、型、サイズ、ダウンロード |
| [Notation and model / 記法と仕組み](docs/guides/notation-and-model.md) ([日本語](docs/guides/ja/notation-and-model.md)) | Notation, controls, state, scrambles and search<br>記法、操作、状態、スクランブル、検索 |
| [Command line and export / コマンドラインと書き出し](docs/guides/command-line-and-export.md) ([日本語](docs/guides/ja/command-line-and-export.md)) | Every option, and saving solves<br>全オプションと、解答の保存 |
| [Theming / テーマ](docs/guides/theming.md) ([日本語](docs/guides/ja/theming.md)) | Colours, cloths and custom properties<br>色、布、カスタムプロパティ |
| [Features and entry points / 機能とエントリーポイント](docs/guides/features-and-api.md) ([日本語](docs/guides/ja/features-and-api.md)) | Solve, hints, replay, sizes, cuboids and entry points<br>解き方、ヒント、再生、大きさ、直方体、エントリーポイント |
| [Accessibility / アクセシビリティ](docs/guides/accessibility.md) ([日本語](docs/guides/ja/accessibility.md)) | Keyboard, screen readers and motion<br>キーボード、読み上げ、動き |

## Examples / 例

Every TypeScript and JavaScript block that can run is type-checked against the built package and run by `pnpm test:readme`, so the output after `// →` is what the code prints. The model has no DOM in it, so most of these run under Node.

実行できるTypeScriptとJavaScriptの例は、`pnpm test:readme`でビルドしたパッケージを使って型チェックと実行をします。`// →`の後は実際の出力です。仕組みはDOMを使わないので、多くはNodeで動きます。

More are in [More examples](docs/guides/more-examples.md).

ほかの例は[そのほかの例](docs/guides/ja/more-examples.md)にあります。

### A scramble from a seed / シードからスクランブル

The same words give the same scramble for everyone, on every machine, so a club can share one by sharing a phrase. A cube is a string of 54 letters, and a turn is a pure function:

同じ言葉からは、誰がどのコンピューターで作っても同じスクランブルができます。クラブでは、言葉を伝えるだけで同じ問題を共有できます。キューブは54文字の文字列で、回転は副作用のない関数です。

```ts
import { movesNotation, randomScramble, seededRandom, solvedCube, turnAll } from "@johnmorrisdotca/kyuubu";

const scramble = randomScramble(3, 25, seededRandom("club night"));
console.log(movesNotation(scramble, 3).split(" ").slice(0, 6).join(" "));   // → B L' S' U' F' R2
const cube = turnAll(solvedCube(3), 3, scramble);
console.log(cube.length);                                                    // → 54
```

### Read and write notation / 記法を読み書きする

`parseMoves` reads cubers' notation, and gives back `null` where any of it is not a turn. A turn undone is the turn the other way, in the opposite order:

`parseMoves`は愛好家の記法を読み、記法として読めないものが含まれると`null`を返します。手を戻すには、逆向きの手を逆の順で回します。

```ts
import { cubeSolved, movesNotation, parseMoves, solvedCube, turnAll, undoAll } from "@johnmorrisdotca/kyuubu";

const moves = parseMoves("R U R' U'", 3)!;
console.log(movesNotation(undoAll(moves), 3));                               // → U R U' R'
console.log(cubeSolved(turnAll(solvedCube(3), 3, moves), 3));                // → false
console.log(parseMoves("R Q", 3));                                           // → null
```

### A tag in any framework / どのフレームワークでもタグで

`<kyuubu-cube>` is the cube as a tag, for a page with a framework or none: a solve, shown on a cube at the pace it was made, with controls (see [Use it in your project](#use-it-in-your-project--プロジェクトで使う) for React, Vue, Svelte and Angular):

`<kyuubu-cube>`はキューブのタグです。フレームワークがあってもなくても使え、実際の速さの解答を操作部品と一緒に表示します。React、Vue、Svelte、Angularは[プロジェクトで使う](#use-it-in-your-project--プロジェクトで使う)をご覧ください。

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/kyuubu@1/dist/element-define.js"></script>
<kyuubu-cube size="4" scramble="R U R' U'" moves="U R U' R'" controls></kyuubu-cube>
```

### A solve played back / 解答を再生する

The same tag replays a solve with its scramble, a scrubber, speeds and a list of the moves as buttons, starting at once and beginning again at the end (see [Replay a solve](docs/REPLAY.md#replay-a-solve) for every attribute):

同じタグで、スクランブル付きの解答を再生します。スクラバー、速さ、手のボタン一覧があり、すぐに始まって最後まで行くと繰り返します。すべての属性は[Replay a solve](docs/REPLAY.md#replay-a-solve)（英語）にあります。

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/kyuubu@1/dist/element-define.js"></script>
<kyuubu-cube scramble="R U R' U'" moves="U R U' R'" time="2.5" controls autoplay loop></kyuubu-cube>
```

### From a terminal / ターミナルから

```sh
npx @johnmorrisdotca/kyuubu --seed table
```

```text
D' R2 U' F2 L' S L F' R E' B' R2 D S' R' E' B2 L' B' D2 F' E S U' M'
```

The scramble is the same for the same seed on every machine. `--solve`, `--verify` and `--json` do the rest of the job from a terminal: see [The command line](docs/guides/command-line-and-export.md#the-command-line).

同じシードなら、どのコンピューターでも同じスクランブルです。`--solve`、`--verify`、`--json`で、残りの作業もターミナルでできます。[コマンドライン](docs/guides/ja/command-line-and-export.md#コマンドライン)をご覧ください。

## API

The [documentation](https://johnmorrisdotca.github.io/kyuubu/docs/) includes bilingual guides, local search and a page for every public export, with its signature, parameters, return values and checked examples. `pnpm docs:site` builds it from the source. The [API index](https://johnmorrisdotca.github.io/kyuubu/api.html) retains the existing export anchors.

[ドキュメント](https://johnmorrisdotca.github.io/kyuubu/docs/)には、2つの言語のガイド、サイト内検索、公開しているすべてのエクスポートのページ（型、引数、戻り値、確認済みの例）があります。`pnpm docs:site`でソースから作ります。[APIの索引](https://johnmorrisdotca.github.io/kyuubu/api.html)は、以前のリンク先を残しています。

Entry points and the first calls are in [Features and entry points](docs/guides/features-and-api.md), and every export is in [docs/API.md](docs/API.md).

エントリーポイントと最初に覚える呼び出しは[機能とエントリーポイント](docs/guides/ja/features-and-api.md)に、すべてのエクスポートは[docs/API.md](docs/API.md)（英語）にあります。

## Theming / テーマ

Every colour and the shape of a sticker can be set. The tables are in [the theming guide](docs/guides/theming.md).

すべての色とシールの形を変えられます。表は[テーマのガイド](docs/guides/ja/theming.md)にあります。

## Limits / 上限

| Limit / 上限 | Value / 値 | Constant / 定数 |
| --- | --- | --- |
| Sizes the package is made and tested for<br>対応してテストする大きさ | 2×2 to 7×7 | `MIN_RECORD_SIZE`, `MAX_RECORD_SIZE` |
| Sizes with a step-by-step solve<br>手順で解ける大きさ | 2×2 and 3×3 | `SOLVABLE_SIZES` |
| Cuboid sides<br>直方体の辺 | 1 to 7 each, and not 1×1×1 | `CUBOID_MIN_SIDE`, `CUBOID_MAX_SIDE` |
| Cuboid states a scramble is drawn uniformly from<br>偏りなく選ぶ直方体の状態数 | 20,000 | `CUBOID_RANDOM_STATE_MAX` |
| Layers notation reaches from a face<br>記法で面から指定できる層 | 9 | |
| Turns in one saved solve, scramble and moves each<br>保存する解答の手数（スクランブルと手のそれぞれ） | 10,000 | `MAX_RECORD_MOVES` |
| Solves read from one file<br>1ファイルから読む解答 | 1,000 | `MAX_RECORDS` |
| Characters in a saved seed<br>保存するシードの文字数 | 200 | `MAX_RECORD_SEED` |
| A scramble from the command line<br>コマンドラインのスクランブル | 1 to 1,000 turns | `MAX_CLI_LENGTH` |
| Scrambles from the command line at once<br>コマンドラインで一度に作る数 | 100 | `MAX_CLI_COUNT` |

The model turns a cube of any size from 2 up, and the view draws one; past
7×7 nothing is tested, and a saved solve is refused.

仕組みは2以上のどの大きさも回せ、ビューも描けます。7×7より大きいものはテストしておらず、保存した解答は受け付けません。

How long a 7×7 takes to turn on a phone is in [Features and entry points](docs/guides/features-and-api.md#big-cubes-on-a-phone).

7×7を回すのにスマートフォンでかかる時間は、[機能とエントリーポイント](docs/guides/ja/features-and-api.md#スマートフォンと大きいキューブ)にあります。

## Accessibility / アクセシビリティ

The cube is one labelled control, every turn can be made without a pointer, and a solve is said as well as shown. The details, and what it does not do, are in [the accessibility guide](docs/guides/accessibility.md).

キューブは名前の付いた1つの操作部品で、どの回転もポインターなしででき、解答は言葉でも伝えます。くわしい内容と、していないことは、[アクセシビリティのガイド](docs/guides/ja/accessibility.md)にあります。

## Browser support / 対応ブラウザー

Every current browser with CSS 3D transforms and Pointer Events: Chrome,
Edge, Firefox and Safari 15 or later, on desktop and mobile. There is
nothing to polyfill. It is tested in Chromium and in WebKit, Safari's
engine, at phone size with touch.

CSS 3D変形とPointer Eventsを持つ今のすべてのブラウザーで使えます。デスクトップとモバイルのChrome、Edge、Firefox、Safari 15以降です。追加の補完コードは不要です。ChromiumとWebKit（Safariのエンジン）で、スマートフォンの大きさのタッチ操作を含めてテストしています。

## Languages / 言語

English, Japanese and French, for everything the package says: the cube's
accessible name, the steps of a solve and what each is for, the algorithms'
names, the words for each move, and the command line. The view follows its
`locale` option, or the page's `lang`; the command line follows `--lang` or
the environment. The demo has a chooser of its own for English and Japanese,
follows the browser's language on a first visit, and takes `?lang=ja` or
`?lang=en` in the address; the Builder and the embed page (`lang=fr`) also
offer French.

パッケージが伝える言葉はすべて、英語、日本語、フランス語に対応します。キューブの読み上げ名、解き方の段階と目的、手順の名前、各手の言葉、コマンドラインです。ビューは`locale`オプションかページの`lang`に従い、コマンドラインは`--lang`か環境に従います。デモには英語と日本語の切り替えがあり、初回はブラウザーの言語に合わせ、アドレスの`?lang=ja`や`?lang=en`も使えます。ビルダーと埋め込みページ（`lang=fr`）はフランス語にも対応します。

**Japanese and French: included; not yet reviewed by a native reader.
Corrections welcome.** Every string is listed beside its English in
[docs/strings-ja.md](./docs/strings-ja.md) and
[docs/strings-fr.md](./docs/strings-fr.md), and there is an issue template
for fixing one.

**日本語とフランス語に対応していますが、まだ母語話者の確認を受けていません。修正を歓迎します。** すべての文言は、英語と並べて[docs/strings-ja.md](./docs/strings-ja.md)と[docs/strings-fr.md](./docs/strings-fr.md)にあり、直すためのissueテンプレートもあります。

## Roadmap / 今後の予定

Planned next: a solve for the 4×4 and up, competition-style scrambles and more famous solves. The full list, with what is left out on purpose, is in [Features and entry points](docs/guides/features-and-api.md#roadmap).

次の予定は、4×4以上の解き方、競技式のスクランブル、有名な解答の追加です。わざと作らないものを含む全体の一覧は、[機能とエントリーポイント](docs/guides/ja/features-and-api.md#今後の予定)にあります。

## Architecture / 構成

The cube, its notation, the solver and the famous solves are plain functions
over a string, with no DOM: the state is one letter a sticker, and every turn
returns a new string. Drawing is its own layer under `view/`, in plain DOM and
CSS with no canvas, and the player, the custom elements and the React
component are thin wrappers over it, each its own entry point, so a page loads
only what it uses.

キューブ、記法、解き方、有名な解答は、DOMを使わず文字列を扱う普通の関数です。状態はシール1枚につき1文字で、回転は新しい文字列を返します。描画は`view/`の別の層で、キャンバスを使わず普通のDOMとCSSです。プレーヤー、カスタム要素、Reactコンポーネントはその上の薄いラッパーで、それぞれ別のエントリーポイントなので、ページは使うものだけを読み込みます。

The file-by-file tree, with a line on each source file, is in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md): the model and the notation, the scrambler and the solver, the view, the player and the elements, the cuboids (`cuboid/`), and the command line. Tests live in `test/`, apart from the code, and `test/docs.test.js` runs the
README's examples. `bin/` is the few lines that hand the command line the real
process, `scripts/` builds the demo, bilingual documentation and API index, and checks the
package as npm packs it, `demo/` is the site published on GitHub Pages, and
`e2e/` taps it in real browsers.

各ソースファイルに1行の説明を付けた一覧は、[docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)（英語）にあります。仕組みと記法、スクランブルと解き方、ビュー、プレーヤーと要素、直方体（`cuboid/`）、コマンドラインです。テストはコードと分けて`test/`にあり、`test/docs.test.js`はREADMEの例を実行します。`bin/`はコマンドラインに実際のプロセスを渡す数行、`scripts/`はデモ、2つの言語のドキュメント、APIの索引を作り、npmがパックした状態のパッケージを確認します。`demo/`はGitHub Pagesで公開するサイトで、`e2e/`は実際のブラウザーで操作します。

<a name="the-name"></a>

## The name / 名前

*Kyuubu* (キューブ) is the English word "cube" as Japanese writes it: a
borrowed word, spelled in katakana, the script Japanese uses for words taken
from other languages. It is said in three beats, kyu-u-bu, the middle one
only the vowel held longer, which is what the mark ー shows. Written more
formally in the Latin alphabet it is *kyūbu*; the package spells the long
vowel out, so that the name needs no accent to type.

*Kyuubu*（キューブ）は、英語の「cube」を日本語で書いた言葉です。ほかの言語から来た言葉に使うカタカナで書きます。kyu-u-buの3拍で、中の拍は母音を伸ばすだけで、長音符「ー」で表します。ローマ字で正式に書くと*kyūbu*ですが、パッケージ名は記号なしで入力できるように、長い母音をuの字を重ねて書いています。

## Where it comes from, and where it is used / 由来と使われている場所

Kyuubu was built for [Itsutsu](https://itsutsu.com), a site for board games,
puzzles, card games and dice games played at your own pace. *Itsutsu* (五つ) is
Japanese for "five", after five in a row, the game the site began with. The
site wanted a cube that worked on a phone without a canvas, that it could
check on the server move by move, and that could show a beginner what to do
next. Once that existed it seemed worth sharing.

Kyuubuは、盤上ゲーム、パズル、カードゲーム、サイコロのゲームを自分のペースで遊ぶサイト[Itsutsu](https://itsutsu.com)のために作りました。*Itsutsu*（五つ）は、サイトが最初に扱った五目並べにちなみます。キャンバスなしでスマートフォンで動き、サーバーで1手ずつ確かめられ、初心者に次の手を示せるキューブが必要でした。できたものは、公開する価値があると考えました。

### Used by / 使っているプロジェクト

- [Itsutsu](https://itsutsu.com), for its cube.
  [Itsutsu](https://itsutsu.com)のキューブで使っています。

That is the whole list so far. Using Kyuubu in something? Open an *Add my
project* issue and we will add you.

今のところはこれだけです。Kyuubuを使っていますか。*Add my project*のissueを開いてください。追加します。

### The family / シリーズ

<!-- family:start (made by kazoku-family-readme from @johnmorrisdotca/kazoku-ui/family-template; change that, not this) -->
Kyuubu is one of a family of small packages, all made for the same site. [See them all](https://johnmorrisdotca.github.io/).
Each is at [github.com/johnmorrisdotca](https://github.com/johnmorrisdotca) or [github.com/spxis](https://github.com/spxis). Each is MIT unless it says otherwise.

Kyuubu は、同じサイトのために作られた小さなパッケージのファミリーの一つです。すべてのパッケージは[一覧ページ](https://johnmorrisdotca.github.io/)で見られます。どのパッケージも上の2つのアカウントのどちらかにあります。特に書かれていなければ、ライセンスは MIT です。

**Games / ゲーム**

- [Domino](https://github.com/johnmorrisdotca/domino) (ドミノ), [demo](https://johnmorrisdotca.github.io/domino/): dominoes and Mexican Train.
  ドミノとメキシカントレイン。
- [Gunjin](https://github.com/johnmorrisdotca/gunjin) (軍人), [demo](https://johnmorrisdotca.github.io/gunjin/): hidden-rank strategy games.
  駒の階級を隠して遊ぶ戦略ゲーム。
- [Hitotsu](https://github.com/johnmorrisdotca/hitotsu) (一つ), [demo](https://johnmorrisdotca.github.io/hitotsu/): a coloured-card shedding game.
  色つきのカードを出し切るゲーム。
- [Houseki](https://github.com/johnmorrisdotca/houseki) (宝石), [demo](https://johnmorrisdotca.github.io/houseki/): gem matching puzzles.
  宝石をそろえるパズル。
- [Jarajara](https://github.com/johnmorrisdotca/jarajara) (ジャラジャラ), [demo](https://johnmorrisdotca.github.io/jarajara/): mahjong tiles as SVG.
  SVG の麻雀牌。
- [Jirai](https://github.com/johnmorrisdotca/jirai) (地雷), [demo](https://johnmorrisdotca.github.io/jirai/): minesweeper with no guessing.
  当てずっぽうに頼らず解けるマインスイーパー。
- [Karakuri](https://github.com/johnmorrisdotca/karakuri) (からくり), [demo](https://johnmorrisdotca.github.io/karakuri/): eight hyper-casual puzzles.
  手軽に遊べる8種類のパズル。
- [Kazu](https://github.com/johnmorrisdotca/kazu) (数), [demo](https://johnmorrisdotca.github.io/kazu/): Sudoku and other number puzzles.
  ナンプレなどの数字パズル。
- [Korokoro](https://github.com/johnmorrisdotca/korokoro) (コロコロ), [demo](https://johnmorrisdotca.github.io/korokoro/): dice and their odds.
  ダイスと出目の確率。
- [Kumimoji](https://github.com/johnmorrisdotca/kumimoji) (組み文字), [demo](https://johnmorrisdotca.github.io/kumimoji/): a fast crossword tile game.
  文字タイルをクロスワードのように並べて速さを競うゲーム。
- [Kyuubu](https://github.com/johnmorrisdotca/kyuubu) (キューブ), [demo](https://johnmorrisdotca.github.io/kyuubu/): a cube puzzle, 2×2 to 7×7.
  回して遊ぶキューブパズル（2×2〜7×7）。
- [Meikyuu](https://github.com/johnmorrisdotca/meikyuu) (迷宮), [demo](https://johnmorrisdotca.github.io/meikyuu/): mazes on grids of many shapes.
  さまざまな形のマスで作る迷路。
- [Narabe](https://github.com/johnmorrisdotca/narabe) (並べ), [demo](https://johnmorrisdotca.github.io/narabe/): abstract board games on one engine.
  一つのエンジンで動くアブストラクトゲーム。
- [Sugoroku](https://github.com/johnmorrisdotca/sugoroku) (双六), [demo](https://johnmorrisdotca.github.io/sugoroku/): backgammon and its variants.
  バックギャモンとその派生ルール。
- [Suido](https://github.com/johnmorrisdotca/suido) (水道), [demo](https://johnmorrisdotca.github.io/suido/): a pipe puzzle.
  パイプをつなぐパズル。
- [Tenka](https://github.com/johnmorrisdotca/tenka) (天下), [demo](https://johnmorrisdotca.github.io/tenka/): a conquest game on a real map.
  実際の地図で遊ぶ征服ゲーム。
- [Tobiishi](https://github.com/johnmorrisdotca/tobiishi) (飛び石), [demo](https://johnmorrisdotca.github.io/tobiishi/): peg solitaire.
  ペグ・ソリティア。
- [Toranpu](https://github.com/johnmorrisdotca/toranpu) (トランプ), [demo](https://johnmorrisdotca.github.io/toranpu/): playing cards and solitaire.
  トランプとソリティア。
- [Tsunagi](https://github.com/johnmorrisdotca/tsunagi) (繋ぎ), [demo](https://johnmorrisdotca.github.io/tsunagi/): a connect-the-pairs puzzle.
  線をつなぐ論理パズル。

**Drawings / 図とイラスト**

- [Chizu](https://github.com/johnmorrisdotca/chizu) (地図), [demo](https://johnmorrisdotca.github.io/chizu/): maps of the world and its regions.
  世界と各地域の地図。
- [Dougu Sports](https://github.com/johnmorrisdotca/dougu-sports) (道具), [demo](https://johnmorrisdotca.github.io/dougu-sports/): sports emblems and gear as SVG.
  SVG のスポーツのエンブレムと用具。
- [Fuda Cards](https://github.com/johnmorrisdotca/fuda-cards) (札), [demo](https://johnmorrisdotca.github.io/fuda-cards/): frames for collectible cards.
  コレクション用のカード枠。
- [Hako Devices](https://github.com/johnmorrisdotca/hako-devices) (箱), [demo](https://johnmorrisdotca.github.io/hako-devices/): computer, phone and console drawings.
  コンピューター、携帯電話、ゲーム機の図。
- [Hata](https://github.com/johnmorrisdotca/hata) (旗), [demo](https://johnmorrisdotca.github.io/hata/): flags as SVG.
  SVG の旗。
- [Kamon Crests](https://github.com/johnmorrisdotca/kamon-crests) (家紋), [demo](https://johnmorrisdotca.github.io/kamon-crests/): Japanese family crests as SVG.
  日本の家紋を SVG で。
- [Koyomi Calendars](https://github.com/johnmorrisdotca/koyomi-calendars) (暦), [demo](https://johnmorrisdotca.github.io/koyomi-calendars/): calendar icons and calendars as SVG.
  SVG のカレンダーアイコンと月間カレンダー。
- [Kyogijo Stadiums](https://github.com/johnmorrisdotca/kyogijo-stadiums) (競技場), [demo](https://johnmorrisdotca.github.io/kyogijo-stadiums/): sports venues drawn to scale.
  縮尺どおりに描いた競技場。
- [Senshu Jerseys](https://github.com/johnmorrisdotca/senshu-jerseys) (選手), [demo](https://johnmorrisdotca.github.io/senshu-jerseys/): sports jerseys and kits as SVG.
  SVG のスポーツ用ジャージとユニフォーム。
- [Taisen Brackets](https://github.com/johnmorrisdotca/taisen-brackets) (対戦), [demo](https://johnmorrisdotca.github.io/taisen-brackets/): tournament brackets as SVG.
  SVG のトーナメント表。

**Look-ups / 辞典・データ**

- [Bushu](https://github.com/johnmorrisdotca/bushu) (部首), [demo](https://johnmorrisdotca.github.io/bushu/): find a kanji by its parts.
  漢字を部品から探す。
- [Darekana](https://github.com/johnmorrisdotca/darekana) (誰かな), [demo](https://johnmorrisdotca.github.io/darekana/): Japanese family names looked up.
  日本の名字を調べる。
- [Jisho](https://github.com/johnmorrisdotca/jisho) (辞書), [demo](https://johnmorrisdotca.github.io/jisho/): Japanese words and kanji.
  日本語の単語と漢字。
- [Kinshu](https://github.com/johnmorrisdotca/kinshu) (金種), [demo](https://johnmorrisdotca.github.io/kinshu/): currencies, cash and exchange rates.
  通貨、現金、為替レート。
- [Kotoba](https://github.com/johnmorrisdotca/kotoba) (言葉), [demo](https://johnmorrisdotca.github.io/kotoba/): word lists and word-game rules.
  単語リストとことば遊びのルール。
- [Kuni](https://github.com/johnmorrisdotca/kuni) (国), [demo](https://johnmorrisdotca.github.io/kuni/): countries and their regions.
  世界の国と行政区画。
- [Meigen Sports](https://github.com/johnmorrisdotca/meigen-sports) (名言), [demo](https://johnmorrisdotca.github.io/meigen-sports/): sports quotations and history.
  スポーツの名言と歴史。
- [Nanori](https://github.com/johnmorrisdotca/nanori) (名乗り), [demo](https://johnmorrisdotca.github.io/nanori/): Japanese names for test data.
  テストデータ用の日本人の名前。

**Text tools / テキストツール**

- [Address Plus](https://github.com/johnmorrisdotca/address-plus) (アドレスプラス), [demo](https://johnmorrisdotca.github.io/address-plus/): address parsing and formatting.
  住所の解析と整形。
- [Dokokana](https://github.com/johnmorrisdotca/dokokana) (どこかな), [demo](https://johnmorrisdotca.github.io/dokokana/): Japanese name search.
  日本人の名前の検索。
- [Hikidashi](https://github.com/johnmorrisdotca/hikidashi) (引き出し), [demo](https://johnmorrisdotca.github.io/hikidashi/): tools for Japanese text.
  日本語の文章に使える小さなツール。
- [Kirimoji](https://github.com/johnmorrisdotca/kirimoji) (切り文字), [demo](https://johnmorrisdotca.github.io/kirimoji/): a Japanese word splitter, with readings.
  日本語の文章の分かち書きと読み。
- [Korasiku](https://github.com/johnmorrisdotca/korasiku) (コラシック), [demo](https://johnmorrisdotca.github.io/korasiku/): many terms found in a text at once.
  文章の中の多くの語をまとめて検索。
- [Ludishtein](https://github.com/johnmorrisdotca/ludishtein) (ルーディシュタイン), [demo](https://johnmorrisdotca.github.io/ludishtein/): the closest word in a list.
  いちばん近い単語の検索。

**Developer tools / 開発ツール**

- [REST in Pieces](https://github.com/spxis/rest-in-pieces) (レスト・イン・ピーシーズ), [demo](https://spxis.github.io/rest-in-pieces/): seeded test data and REST APIs.
  シード値で再現できるテストデータと REST API。
- [SumiLabu Client](https://github.com/johnmorrisdotca/sumilabu-client) (スミラブ・クライアント), [demo](https://johnmorrisdotca.github.io/sumilabu-client/): a ticket and telemetry client.
  チケットとテレメトリーのクライアント。
- [Tane](https://github.com/johnmorrisdotca/tane) (種), [demo](https://johnmorrisdotca.github.io/tane/): seeded random numbers.
  シード値で再現できる乱数。

**Fonts / フォント**

- [Asanova](https://github.com/johnmorrisdotca/asanova) (アサノヴァ), [demo](https://johnmorrisdotca.github.io/asanova/): a single-case Latin and kana display font.
  欧文大文字とかなの見出し用書体。
- [Dotastra](https://github.com/johnmorrisdotca/dotastra) (ドタストラ), [demo](https://johnmorrisdotca.github.io/dotastra/): an alphabet of bars and dots.
  棒と点だけのアルファベットのフォント。
- [Kamon Font](https://github.com/johnmorrisdotca/kamon-font) (家紋フォント), [demo](https://johnmorrisdotca.github.io/kamon-font/): Japanese family crests as a font. Not on npm yet.
  日本の家紋を収録したフォント。npm ではまだ公開していません。
- [Microma JP](https://github.com/johnmorrisdotca/michroma-jp) (ミクロマ), [demo](https://johnmorrisdotca.github.io/michroma-jp/): a wide Latin and kana display font.
  横長の欧文・かなの見出し用書体。
- [Moji Editor](https://github.com/johnmorrisdotca/moji-editor) (文字エディター), [demo](https://johnmorrisdotca.github.io/moji-editor/): an open-source glyph editor.
  フォントの字形を描くオープンソースのエディター。

**Space Program X**

- [Chikyu Earth](https://github.com/johnmorrisdotca/chikyu-earth) (地球), [demo](https://johnmorrisdotca.github.io/chikyu-earth/): a line-drawn globe.
  線画の地球儀。
- [Hoshi Stars](https://github.com/johnmorrisdotca/hoshi-stars) (星), [demo](https://johnmorrisdotca.github.io/hoshi-stars/): stars, constellations and sky maps.
  恒星、星座、星図。
- [Uchusen Rockets](https://github.com/johnmorrisdotca/uchusen-rockets) (宇宙船), [demo](https://johnmorrisdotca.github.io/uchusen-rockets/): rocket drawings and 3D views.
  ロケットの図と3D表示。
- [Wakusei Planets](https://github.com/johnmorrisdotca/wakusei-planets) (惑星), [demo](https://johnmorrisdotca.github.io/wakusei-planets/): the Sun, planets and moons.
  太陽、惑星、衛星。


**This package is Kyuubu.** All the demos share one header and footer and link to each other.

**このパッケージは Kyuubu です。** デモはすべて同じヘッダーとフッターを使っていて、どのデモからもほかのデモに移れます。
<!-- family:end -->

## Development / 開発

```sh
pnpm install --frozen-lockfile
pnpm check             # Biome, strict types, build, Vitest coverage and package checks
pnpm lint              # Biome formatting and lint checks
pnpm test --coverage   # Vitest and the coverage floor (run pnpm build first)
pnpm exec playwright install chromium webkit
pnpm test:site         # Playwright flows, screenshots and axe checks
pnpm test:cli          # the command line, as a child process
pnpm test:package      # pack it as npm does, install it and import every entry
pnpm test:frameworks   # the framework examples, built from the packed tarball and played
pnpm test:readme       # every TypeScript and JavaScript example in this README, type-checked and run
pnpm test:usage        # every way of using the package in the guides, built from the packed tarball and opened
pnpm screenshots:readme  # retake the README's pictures into docs/images (builds the demo first)
```

Vitest enforces line, branch, function and statement coverage floors. Playwright uses port 8751 for its routed test URL. Set `KYUUBU_TEST_PORT` for an assigned worktree port. The visual tests use desktop Chromium on x64 Linux. To refresh the baselines there, run `pnpm test:site e2e/quality.e2e.mjs --project=chromium-desk --update-snapshots`.

Vitestは、行、分岐、関数、文のカバレッジの下限を守らせます。Playwrightは、テスト用のURLにポート8751を使います。作業ツリーに割り当てたポートは`KYUUBU_TEST_PORT`で指定します。画面を比較するテストは、x64のLinuxのデスクトップ版Chromiumを使います。そこで基準の画像を更新するには、`pnpm test:site e2e/quality.e2e.mjs --project=chromium-desk --update-snapshots`を実行します。

The pictures are taken on the maintainer's Mac and are retaken only when the look changes; they are in `docs/images` and are not in the package that npm installs.

画像は管理者のMacで撮り、見た目が変わったときだけ撮り直します。画像は`docs/images`にあり、npmでインストールするパッケージには入りません。

## Contributing / 貢献

See [CONTRIBUTING.md](./CONTRIBUTING.md). In short: run `pnpm check` before you push (see [Development](#development--開発)).

[CONTRIBUTING.md](./CONTRIBUTING.md)をご覧ください。pushする前に`pnpm check`を実行してください（[開発](#development--開発)をご覧ください）。

Please follow the [code of conduct](./CODE_OF_CONDUCT.md). A way to make the
solver or a parser run for very long, or text that gets out of the cube into
the page, is for the [security policy](./SECURITY.md), not a public issue.

[行動規範](./CODE_OF_CONDUCT.md)を守ってください。解き方や解析を非常に長く走らせる方法や、キューブに渡した文字列がページに漏れ出す問題は、公開のissueではなく[セキュリティの方針](./SECURITY.md)に従ってください。

## Changes / 変更履歴

See [CHANGELOG.md](./CHANGELOG.md).

[CHANGELOG.md](./CHANGELOG.md)をご覧ください。

The latest release, 1.16.2, turns one layer, not two, when a finger is put on the middle of a sticker that is still turning.

最新の1.16.2では、回っている途中のシールの真ん中に指を置いても、2つの層が一緒に回らないようにしました。

## Licence / ライセンス

[MIT](./LICENSE) © John Morris. The cube is drawn in code: no picture, font or sound of anyone else's ships.

[MIT](./LICENSE)ライセンスです。キューブはコードで描いています。ほかの人の画像、フォント、音は含まれません。
