---
title: TypeScript と Node
section: how-to
order: 22
description: パッケージの型を使い、DOM のないサーバーでルールを動かします。
---

TypeScript の型はパッケージに含まれています。パズルの状態、回転記号、スクランブルの処理はただの関数なので、Node、Deno、Bun、ワーカー、ブラウザーのどこでも同じ結果になります。

```ts
import {
  type CubeMove,
  cubeSolved,
  randomScramble,
  seededRandom,
  solvedCube,
  turnAll,
  undoAll,
} from "@johnmorrisdotca/kyuubu";

const scramble: CubeMove[] = randomScramble(3, 25, seededRandom("club night"));
const cube = turnAll(solvedCube(3), 3, scramble);
console.log(cubeSolved(cube, 3), cubeSolved(turnAll(cube, 3, undoAll(scramble)), 3));

// @ts-expect-error a size is a number, not a word
const wrong: number = solvedCube(3);
console.log(typeof wrong);
```

`@ts-expect-error` は、まちがった型をコンパイラーが受け付けないことを示しています。

## サーバーで使う

サーバーに DOM は要りません。スクランブルはシードだけ保存しておけば、同じものを作り直して、プレイヤーから送られた手順を確認できます。

```mjs
// A server makes a scramble from a seed, turns a cube by it, and checks an answer. No DOM, no browser globals.
import { cubeSolved, randomScramble, seededRandom, solvedCube, turnAll, undoAll } from "@johnmorrisdotca/kyuubu";

const scramble = randomScramble(3, 25, seededRandom("club night"));
const cube = turnAll(solvedCube(3), 3, scramble);
console.log(cubeSolved(cube, 3), cubeSolved(turnAll(cube, 3, undoAll(scramble)), 3));
```
