---
title: そのほかの例
section: how-to
order: 11
description: CDNだけのページ、名前付きの解き方、サーバーでの確認、解答の保存、直方体、色の例です。
---

## ほかに何もいらないページ

次の内容をファイルに保存して開きます。スクリプト1つと要素1つで、ドラッグ、タッチ、ホイール、キーで回せるキューブになります。

```html
<!doctype html>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>A cube</title>
<div id="cube" style="width: 300px; height: 300px; position: relative"></div>
<script type="module">
  import { CubeView } from "https://cdn.jsdelivr.net/npm/@johnmorrisdotca/kyuubu@1/dist/index.js";

  new CubeView(document.getElementById("cube"), { size: 3, keyboard: "page" });
</script>
```

## 名前の付いた手順で1つずつ解く

`solveSteps`は、初心者向けの層ごとの解き方を、名前と理由の付いた手順にします。英語と日本語があり、すべての手順の手を回すとキューブがそろいます。

```ts
import { cubeSolved, randomScramble, seededRandom, solveSteps, solvedCube, stageName, turnAll } from "@johnmorrisdotca/kyuubu";

const cube = turnAll(solvedCube(3), 3, randomScramble(3, 25, seededRandom("club night")));
const steps = solveSteps(cube, 3)!;
console.log(steps.length, stageName(steps[1].stage), stageName(steps[1].stage, "ja"));   // → 17 White cross 白のクロス
console.log(cubeSolved(turnAll(cube, 3, steps.flatMap((step) => step.moves)), 3));      // → true
```

## サーバーで解答を確かめる

キューブの仕組みはDOMを使いません。サーバーでスクランブルを作って送り、利用者が返した手を確かめられます。`summarize`は、そろったかどうかと手数を返します。

```ts
import { parseMoves, summarize, toCSV, toText } from "@johnmorrisdotca/kyuubu";

const solve = { size: 3, scramble: parseMoves("R U2 F'", 3)!, moves: parseMoves("F U2 R'", 3)!, ms: 12340, seed: "club night" };
console.log(summarize(solve).solved, summarize(solve).count);                // → true 3
console.log(toCSV([solve]).split("\n")[1]);                                  // → ,3,R U2 F',F U2 R',3,true,12.34,club night
```

## 解答を保存して読み戻す

解答は、大きさ、スクランブル、その後の手でできています。3つの形式に書き出せます。どれも文字列を返す副作用のない関数で、読み戻すときは内容をそのまま信用しません。

```ts
import { fromText, parseMoves, toText } from "@johnmorrisdotca/kyuubu";

const solve = { size: 3, scramble: parseMoves("R U2 F'", 3)!, moves: parseMoves("F U2 R'", 3)!, ms: 12340, seed: "club night" };
const text = toText(solve);
console.log(text.split("\n").slice(0, 3));                                   // → [ '3x3', "scramble: R U2 F'", "solve: F U2 R'" ]
console.log(fromText(text)?.size, fromText("not a solve"));                  // → 3 null
```

## 直方体

1×1×2から7×7×7までの箱形のパズルも同じように回せます。専用のエントリーポイントがあり、1つのタグでどの形の解答も再生できます。

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/kyuubu@1/dist/cuboid/element-define.js"></script>
<kyuubu-cuboid dims="3x3x1" scramble="U2 R2 M2" moves="M2 R2 U2" controls></kyuubu-cuboid>
```

## 見た目を変える

すべての色とシールの形は、CSSのカスタムプロパティ、オプション、後からの`setTheme`で変えられます（表は[テーマ](theming.md#テーマ)にあります）。

```css
.cube { --kyuubu-up: #fff7d6; --kyuubu-front: #1b9e77; }
```
