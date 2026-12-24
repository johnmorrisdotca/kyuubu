---
title: TypeScript and Node
section: how-to
order: 22
description: Use the package's types and run its rules on a server with no DOM.
---

The TypeScript types come with the package. The model, notation and scrambles are plain functions, so they give the same result in Node, Deno, Bun, a worker or a browser.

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

`@ts-expect-error` shows that the compiler refuses the wrong type.

## On a server

A server needs no DOM. Keep a scramble as its seed, make it again, and check the moves a player sends.

```mjs
// A server makes a scramble from a seed, turns a cube by it, and checks an answer. No DOM, no browser globals.
import { cubeSolved, randomScramble, seededRandom, solvedCube, turnAll, undoAll } from "@johnmorrisdotca/kyuubu";

const scramble = randomScramble(3, 25, seededRandom("club night"));
const cube = turnAll(solvedCube(3), 3, scramble);
console.log(cubeSolved(cube, 3), cubeSolved(turnAll(cube, 3, undoAll(scramble)), 3));
```
