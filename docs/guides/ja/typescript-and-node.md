---
title: TypeScript と Node
section: how-to
order: 22
description: パッケージの型を使い、DOM のないサーバーでルールを動かします。
---

TypeScript の型はパッケージに含まれています。モデル、回転記号、スクランブルは普通の関数なので、Node、Deno、Bun、ワーカー、ブラウザーのどこでも同じ結果になります。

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

サーバーに DOM は要りません。スクランブルはシードで持っておき、もう一度作って、送られてきた手順を確かめます。

```mjs
// A server makes a scramble from a seed, turns a cube by it, and checks an answer. No DOM, no browser globals.
import { cubeSolved, randomScramble, seededRandom, solvedCube, turnAll, undoAll } from "@johnmorrisdotca/kyuubu";

const scramble = randomScramble(3, 25, seededRandom("club night"));
const cube = turnAll(solvedCube(3), 3, scramble);
console.log(cubeSolved(cube, 3), cubeSolved(turnAll(cube, 3, undoAll(scramble)), 3));
```
