---
title: Features and entry points
section: explanation
order: 16
description: The solve, hints, replay, sizes, turning cubes, cuboids, entry points and first calls.
---

## A solve a person can follow

`solveSteps` is the beginner's layer-by-layer method for any 2×2 or 3×3 as steps with names, reasons and the algorithm each one uses, in English and Japanese; the cube's guide tells a person what to turn next and shows it.

The options, the examples and the tables are in [docs/REPLAY.md](../REPLAY.md#a-solve-a-person-can-follow).

## Show me on the cube

A move written in notation can be shown on the cube itself: an arrow on the face to turn, in the direction to turn it, in sentences as well as letters, so that a person follows a solve by hand.

The options, the examples and the tables are in [docs/REPLAY.md](../REPLAY.md#show-me-on-the-cube).

## Replay a solve

A scramble and the moves that solved it, shown on a cube at the pace they were made: what a record looked like, a move at a time. Seen move by move in a list of buttons, embedded on any site as one tag or an iframe, with the famous record solves one click away.

The options, the examples and the tables are in [docs/REPLAY.md](../REPLAY.md#replay-a-solve).

## A cube drawn small, medium or large

A cube for a list or a row of cards is drawn at a named scale (`small`, `medium`, `large`) and fills the width it is given.

The options, the examples and the tables are in [docs/DISPLAY.md](../DISPLAY.md#a-cube-drawn-small-medium-or-large).

## A cube that keeps turning

A cube that turns by itself, slowly, for a hero or a loading screen: it stays still for anybody who asks for less motion.

The options, the examples and the tables are in [docs/DISPLAY.md](../DISPLAY.md#a-cube-that-keeps-turning).

## Cuboids

Box-shaped turning puzzles from 1×1×2 to 7×7×7, in their own entry points (`@johnmorrisdotca/kyuubu/cuboid` and its `/draw`, `/play`, `/element`), drawn like the cube, turned the same way, with one tag that plays a solve on any of them.

The options, the examples and the tables are in [docs/CUBOIDS-USE.md](../CUBOIDS-USE.md#cuboids).

## Entry points

| Import | What it holds |
| --- | --- |
| `@johnmorrisdotca/kyuubu` | The model, notation, scrambles, the solver, export and import, `CubeView`, the guide, the replay and the words |
| `@johnmorrisdotca/kyuubu/react` | `Kyuubu` for `CubeView` and `KyuubuCuboid` for `CuboidView` |
| `@johnmorrisdotca/kyuubu/famous` | The record solves |
| `@johnmorrisdotca/kyuubu/player` | `mountPlayer`: a solve with its controls |
| `@johnmorrisdotca/kyuubu/element`, `/element/define` | `<kyuubu-cube>` and `<kyuubu-scramble>` |
| `@johnmorrisdotca/kyuubu/cuboid`, `/cuboid/draw`, `/cuboid/play`, `/cuboid/element`, `/cuboid/element/define` | The cuboids: model, view, player and tag |

## The calls to learn first

| Call | What it does |
| --- | --- |
| `solvedCube(n)`, `turnAll(cube, n, moves)`, `cubeSolved(cube, n)` | A cube is a string; a turn is a pure function |
| `parseMoves(text, n)`, `movesNotation(moves, n)`, `undoAll(moves)` | Notation in and out |
| `randomScramble(n, length, random)`, `seededRandom(seed)` | A scramble from a seed |
| `solveSteps(cube, n)`, `stageName(stage, language?)` | The beginner's method as named steps |
| `toJSON`, `toText`, `toCSV`, `fromJSON`, `fromText`, `summarize` | A solve kept and read back |
| `new CubeView(element, options)` and `<kyuubu-cube>` | The cube on a page |
| `new Replay(cube, plan, options)`, `planReplay` | A solve played back |

## Every export

The tables of every export (the model, notation, scrambles, the solve, export and import, the replay, the player and famous solves, scale, show me, words, `CubeView` and `<Kyuubu />`) are in [docs/API.md](../API.md), and each one, with its signature and doc comment, is in the [API reference](https://johnmorrisdotca.github.io/kyuubu/api.html).

## Roadmap

- A solve for the 4×4 and up, by reduction to a 3×3 (today a big cube can
  only take back every turn made on it)
- Competition-style scrambles for the big cubes, which use wide turns (the
  notation reads wide turns already; the scrambler does not make them yet)
- More famous solves: the records before 2017 whose reconstructions are in
  forum threads, and the other events
- Measured times for each move of the famous solves (the player takes a time
  per move already, as `stepMs`; the records give only the whole time)
- A drag that follows a real touch in the tests, not only a mouse

Done since the first release, and no longer on this list: Vue, Svelte and
Angular (above, each proved from the packed tarball), the `<kyuubu-cube>`
element for any page or framework, replaying and embedding a solve, famous
record solves, pasting a solve as it is written or as a link, each move
shown on the cube with an arrow to follow, and the other shapes (cuboids:
2×2×3, 3×3×2 and the rest).

Left out on purpose: a wrapper component for every framework (React has one;
everywhere else the element or one `new CubeView` does the same job, with
nothing more to keep up); a shortest-possible solver (others do that well,
and it teaches nobody the cube); a timer with inspection and penalties,
which is an application and not a cube; and anything that needs a server. Kyuubu runs
from a static page and costs nothing to host.

Ideas and pull requests are welcome.

## Big cubes on a phone

**The biggest cubes on a phone's processor.** A 7×7 is 294 stickers, each given its place on the screen in every frame of a turn.
Measured in Chromium with the processor slowed fourfold (about a phone), the longest single task over six turns of a 7×7 is 21
milliseconds (the 3×3, 9), and the longest of a dragged layer 19. The longest are at the start and the end of a turn, where the
layer's stickers are lifted out of the cube and put back; the frames between are a few milliseconds each. `e2e/big.e2e.mjs`
fails a change that makes a turn cost several times that.
