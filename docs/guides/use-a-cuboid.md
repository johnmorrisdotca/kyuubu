---
title: Use a cuboid
section: how-to
order: 4
description: Choose cuboid dimensions, match turns to the slice shape, and draw and replay a cuboid.
---

## Choose dimensions

Import the [cuboid engine](entry:cuboid) for box-shaped puzzles. Dimensions are x, y and z, each a whole number from 1 to 7; 1×1×1 is refused because it has no layer to turn. A side one cubie deep is the whole puzzle, not a legal layer turn.

[findCuboidPresets](api:findCuboidPresets) searches the named shapes by name, dimensions or tag. Try `half-turn-only cuboid` for shapes where every turn is a half turn.

## Respect the slice

A square slice can make quarter turns; a rectangular slice only half turns. `readCuboidMoves` explains a refused token instead of silently changing it.

```ts
import { legalTurns, readCuboidMoves, solvedCuboid, turnAllCuboid } from "@johnmorrisdotca/kyuubu/cuboid";

const dims = [2, 3, 3] as const;
console.log(legalTurns(dims, 0, 0));
console.log(legalTurns(dims, 1, 0));
const reading = readCuboidMoves("R U2", dims);
if (reading.ok) console.log(turnAllCuboid(solvedCuboid(dims), dims, reading.moves));
else console.log(reading.token, reading.fault);
```

## Build a cuboid

In the [Builder](https://johnmorrisdotca.github.io/kyuubu/builder.html#make=cuboid), choose **A cuboid to turn** and enter three sides such as `2x3x3`. Try the puzzle, then copy the code or the iframe URL. The custom element tab loads `<kyuubu-cuboid-view>` from the demo site.

In React, import `KyuubuCuboid` from `@johnmorrisdotca/kyuubu/react` and pass `dims={[2, 3, 3]}`. The component draws a square as wide as its container.

## Draw and replay

[CuboidView](api:CuboidView) takes `dims` instead of `size`. [The cuboid player](entry:cuboid-play) and [element](entry:cuboid-element) preserve the same legality rules. The full shape and notation material remains in [Cuboids](../cuboids.md) and [Cuboid usage](../CUBOIDS-USE.md).
