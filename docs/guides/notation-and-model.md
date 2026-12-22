---
title: Notation, model and scrambles
section: explanation
order: 13
description: Cube notation, controls, the state and move model, seeded scrambles and searching by kind.
---

## Notation

Kyuubu reads and writes the notation cubers use.

| Written | Means |
| --- | --- |
| `R` `L` `U` `D` `F` `B` | A quarter turn of that face, clockwise as seen from that face |
| `R'` | The same face, counter-clockwise |
| `R2` | A half turn |
| `2R`, `3U'` | The 2nd or 3rd layer in from that face alone (big cubes), up to `9R` |
| `M` `E` `S` | The middle layer of an odd cube, turning like `L`, `D` and `F` |
| `x` `y` `z` | The whole cube, turning like `R`, `U` and `F` |

`parseMoves(text, n)` returns `null` for anything the cube of that size
cannot turn, so input can be checked before it is used: `M` on a 2×2, `4R`
on a 3×3, or a letter that is not a turn.

`parseSolve(text, n)` reads a solve the way competitors and the people who
reconstruct their solves write one, which is more than a key makes:

| Written | Means |
| --- | --- |
| `Rw`, `Rw'`, `Rw2` | A wide turn: the face and the layer behind it, as one step (WCA regulations, article 12a) |
| `3Rw` | Three layers deep, on a bigger cube |
| `r` `l` `u` `d` `f` `b` | The same wide turns, as reconstructions write them |
| `[r]` `[u]` `[f]`, `[l]` `[d]` `[b]` | The whole cube, turned the way that face turns |
| `R2'`, `R3` | `R2`, and `R'` |
| `// cross` | A comment, skipped to the end of its line |
| `(R U R' U')`, `(U R' U' R)2` | Brackets are skipped; a number after one repeats what is inside |
| `RUR'U'` | Moves run together with no spaces, as older reconstructions have them |

It gives back the steps it read, each with its text, its layers and whether
it counts as a move, or the first thing it could not read with its line and
place. `readSolveLink(text)` reads the scramble and the solve out of a link to
alg.cubing.net, so a person can paste the address.

## Controls

A person turns the cube with the keys (a letter turns its face, with Shift the other way), by dragging a sticker so that its layer turns with it, by the wheel, or by touch; a layer let go before its point of no return springs back, and a drag on the seam between two layers turns both.

The options, the examples and the tables are in [docs/CONTROLS.md](../CONTROLS.md#controls).

## The model

A **state** is `6 × n × n` letters, one a sticker. The faces come in the
order `U R F D L B`, and each face is read in rows as it is seen from
outside. A letter names the face its sticker belongs to when the cube is
solved, so a solved 2×2 is `UUUURRRRFFFFDDDDLLLLBBBB`.

A **move** is `{ axis, layer, turns }`:

- `axis`: `0` (x, to the right), `1` (y, up) or `2` (z, towards you).
- `layer`: counted from the axis's negative side, `0` to `n − 1`, or `"all"`
  for the whole cube.
- `turns`: `1`, `2` or `3` quarter turns by the right-hand rule.

```ts no-check
parseMove("R", 3);      // { axis: 0, layer: 2, turns: 3 }
parseMove("2R'", 4);    // { axis: 0, layer: 2, turns: 1 }
parseMove("x", 3);      // { axis: 0, layer: "all", turns: 3 }
encodeCubeMoves(parseMoves("R U2 F'", 3)!);   // "x23y22z21": three characters a move, for a column
```

Every function returns a new state and leaves the one it was given alone.
`cubeSolved` asks only that every face be one colour, so a solved cube turned
whole in the hand is still solved.

## Scrambles and seeds

```ts no-check
randomScramble(3, 25);                                  // 25 turns, from Math.random
randomScramble(3, 25, seededRandom("club night"));      // the same 25 turns everywhere
randomScramble(3, 25, seededRandom("club night"), { faces: true });   // outer faces only: no M, E or S
FULL_SCRAMBLE_LENGTHS[4];                               // 40: the usual length for a 4×4
```

A scramble never turns the same axis twice running, so no turn undoes or
joins the one before it, and it never leaves the cube solved. Any layer may
turn, a 3×3's middle ones among them, unless `faces` is set.

`seededRandom(seed)` gives the same numbers for the same text on every
device, and a scramble made from it is pinned by a test: the seed
`"club night"` will always begin `B L' S' U'`. It is not for secrets.

## Find a solve, shape or algorithm by kind

The famous solves and cuboids pages have search fields. In code, use the same
finders to search by name or kind in English, Japanese or French. The beginner's
method lists its named algorithms in `SOLVE_ALGORITHM_CATALOGUE`, and
`findSolveAlgorithms` searches that list by name, notation or tag:
`findSolveAlgorithms("sune")` includes the sequence named Sune.

```ts
import { findSolveAlgorithms, tagCounts, TAGS } from "@johnmorrisdotca/kyuubu";
import { findCuboidPresets } from "@johnmorrisdotca/kyuubu/cuboid";
import { findFamousSolves } from "@johnmorrisdotca/kyuubu/famous";

const replays = findFamousSolves("world-record replay");
const flat = findCuboidPresets("薄型立方体パズル");
const halfTurns = findCuboidPresets("half-turn-only cuboid");
const sune = findSolveAlgorithms("algorithm sune");
console.log(replays.length, flat.length, halfTurns.length, sune.length);
console.log(TAGS.find(({ id }) => id === "cuboid")?.en, tagCounts(flat).get("cuboid"));
```

Each entry's `tags` lists its tag IDs, including broader tags. An algorithm's
entry is a `SolveAlgorithmEntry`. Use `TAGS` for the labels and readings: each
one is a `KyuubuTag`. The optional second finder argument accepts a tag ID
or a list of IDs that matches any of them. Use `""` to browse by tags alone,
and pass the results to `tagCounts` to count each kind in the results.
