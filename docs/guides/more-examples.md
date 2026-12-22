---
title: More examples
section: how-to
order: 11
description: A page from a CDN, a named solve, checking on a server, saved solves, a cuboid and colours.
---

## A page with nothing else

Save this as a file and open it: one script and one element, and a cube a person can turn by drag, touch, wheel or keys:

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

## Watch it solve, one named step at a time

`solveSteps` is the beginner's layer-by-layer method as steps with names and reasons, in English and Japanese, and the moves of every step solve the cube:

```ts
import { cubeSolved, randomScramble, seededRandom, solveSteps, solvedCube, stageName, turnAll } from "@johnmorrisdotca/kyuubu";

const cube = turnAll(solvedCube(3), 3, randomScramble(3, 25, seededRandom("club night")));
const steps = solveSteps(cube, 3)!;
console.log(steps.length, stageName(steps[1].stage), stageName(steps[1].stage, "ja"));   // → 17 White cross 白のクロス
console.log(cubeSolved(turnAll(cube, 3, steps.flatMap((step) => step.moves)), 3));      // → true
```

## Check a solve on a server

The model has no DOM, so a server can scramble, send the scramble, and check the moves a player sends back. `summarize` says whether they solved it and how many turns it took:

```ts
import { parseMoves, summarize, toCSV, toText } from "@johnmorrisdotca/kyuubu";

const solve = { size: 3, scramble: parseMoves("R U2 F'", 3)!, moves: parseMoves("F U2 R'", 3)!, ms: 12340, seed: "club night" };
console.log(summarize(solve).solved, summarize(solve).count);                // → true 3
console.log(toCSV([solve]).split("\n")[1]);                                  // → ,3,R U2 F',F U2 R',3,true,12.34,club night
```

## Keep a solve, and read it back

A solve is its size, the scramble and the turns made after it. It is written out three ways, each a pure function that returns a string, and read back without trust:

```ts
import { fromText, parseMoves, toText } from "@johnmorrisdotca/kyuubu";

const solve = { size: 3, scramble: parseMoves("R U2 F'", 3)!, moves: parseMoves("F U2 R'", 3)!, ms: 12340, seed: "club night" };
const text = toText(solve);
console.log(text.split("\n").slice(0, 3));                                   // → [ '3x3', "scramble: R U2 F'", "solve: F U2 R'" ]
console.log(fromText(text)?.size, fromText("not a solve"));                  // → 3 null
```

## A cuboid

Boxes from 1×1×2 to 7×7×7 are turned the same way, with their own entry points; one tag plays a solve on any of them:

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/kyuubu@1/dist/cuboid/element-define.js"></script>
<kyuubu-cuboid dims="3x3x1" scramble="U2 R2 M2" moves="M2 R2 U2" controls></kyuubu-cuboid>
```

## A look of your own

Every colour and the shape of a sticker is a CSS custom property, an option, or a later `setTheme` (the table is under [Theming](theming.md#theming)):

```css
.cube { --kyuubu-up: #fff7d6; --kyuubu-front: #1b9e77; }
```
