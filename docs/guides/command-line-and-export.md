---
title: The command line, export and import
section: how-to
order: 14
description: Every option of the kyuubu command, and saving a solve as JSON, text or CSV.
---

## The command line

Installing the package puts `kyuubu` on the path. It needs Node 22 or later
and nothing else, and runs the same on Linux, macOS and Windows.

```sh
npm install -g @johnmorrisdotca/kyuubu    # or use npx, as above
```

```text
$ kyuubu --seed table
D' R2 U' F2 L' S L F' R E' B' R2 D S' R' E' B2 L' B' D2 F' E S U' M'

$ kyuubu -n 2 --seed table
D' R2 U' F2 L' B' L F' R D' B'

$ kyuubu --apply "R U R' U'"
      U U L
      U U F
      U U F
B L L F F D R R U B R R
L L L F F U B R R B B B
L L L F F F U R R B B B
      D D R
      D D D
      D D D
state: UULUUFUUFRRUBRRURRFFDFFUFFFDDRDDDDDDBLLLLLLLLBRRBBBBBB
Not solved

$ kyuubu --verify --from "R U" "U' R'"
Solved. Moves: 2

$ kyuubu -n 2 --solve "R U2 F'"
Hold it      x'
White layer  F'
White layer  F U F'
White layer  F R2 F'
Steps: 4. Moves: 7
```

| Option | What it does |
| --- | --- |
| `--scramble` | Print a scramble. This is what happens when nothing else is asked |
| `--apply` | Make the turns and show the cube: unfolded, then as its state |
| `--verify` | Say whether the turns solve the cube it starts from. Exit code 0 if they do, 1 if not |
| `--solve` | Show the layer-by-layer solve of the cube after the turns, step by step (2×2 and 3×3) |
| `-n`, `--size <n>` | The cube's side, 2 to 7, as `4` or `4x4`. 3 when left out |
| `-l`, `--length <n>` | How many turns a scramble has, 1 to 1000. The usual length for the size when left out |
| `-c`, `--count <n>` | How many scrambles, 1 to 100 |
| `-s`, `--seed <seed>` | The same seed gives the same scrambles. One seed serves the whole command, in order |
| `--faces` | Scramble with the outer faces only |
| `-f`, `--from <turns>` | The scramble the cube starts from |
| `--state <state>` | The cube to start from, as its `6 × n × n` letters |
| `--stdin` | Read the turns from standard input. Windows line endings are fine |
| `-j`, `--json` | Print JSON, with a `format` number |
| `--lang <en\|ja\|fr>` | English, Japanese or French. Otherwise `LC_ALL`, `LC_MESSAGES` or `LANG` decides, and where none is set (Windows), the system's language |
| `--no-color` | No colour. `NO_COLOR` is honoured too, and output that is piped is never coloured |
| `-h`, `--help`, `-v`, `--version` | |

| Exit code | Means |
| --- | --- |
| 0 | Done; under `--verify`, solved |
| 1 | Something asked for could not be done: a turn the cube cannot make, a state that is not a cube, a cube with no solve; under `--verify`, not solved |
| 2 | The command itself was wrong: an option it does not know, or one without its value |

Your shell reads `'` before Kyuubu does, so quote the turns:
`kyuubu --apply "R U R' U'"`. Turns may be one argument or several.

**From another program or another language**, the JSON is the way in: run
`kyuubu --json`, read standard output, and check the exit code.

```sh
printf "U'\nR'\n" | kyuubu --verify --from "R U" --stdin --json
```

In JavaScript there is no need for a process: `runCli(args, surroundings)` is
the whole command line as a pure function, returning `{ code, out, err }`.

## Export and import

A solve is its size, the scramble and the turns made after it. It is written
out three ways, each a pure function that returns a string; what is done with
it is yours.

```ts no-check
const solve = { size: 3, scramble: parseMoves("R U2 F'", 3)!, moves: parseMoves("F U2 R'", 3)!, ms: 12340, seed: "club night" };

toJSON(solve);        // { "format": 1, "generator": "kyuubu 1.16.2", "solves": [ … ] }
fromJSON(text);       // the solves back again, or null if it is not an export
toText(solve);        // a few lines for a chat or a note
fromText(text);       // the solve back again, or null
toCSV([solve]);       // for a spreadsheet
summarize(solve);     // { scramble: "R U2 F'", moves: "F U2 R'", solved: true, count: 3, start, state, size }
```

```text
3x3
scramble: R U2 F'
solve: F U2 R'
time: 12.34
seed: club night
```

```text
time,size,scramble,moves,count,solved,seconds,seed
,3,R U2 F',F U2 R',3,true,12.34,club night
```

The shape of the JSON, which is what to keep if you keep solves:

```json
{
  "format": 1,
  "generator": "kyuubu 1.16.2",
  "solves": [
    {
      "size": 3,
      "scramble": "R U2 F'",
      "moves": "F U2 R'",
      "state": "UUUUUUUUURRRRRRRRRFFFFFFFFFDDDDDDDDDLLLLLLLLLBBBBBBBBB",
      "solved": true,
      "count": 3,
      "ms": 12340,
      "seed": "club night"
    }
  ]
}
```

- **The JSON reads back in, and nothing in it is trusted.** `fromJSON` puts
  each solve together again from its size and its notation, and works out
  the cube, whether it is solved and the count of moves itself. `state`,
  `solved` and `count` are there for a reader without the package, and are
  ignored on the way in. A solve whose notation the cube cannot turn is left
  out. `ms` is milliseconds, and `at`, when there is one, is ISO 8601.
- **`format` goes up** only if a reader of the old shape would be wrong about
  the new one.
- **The text reads back too.** `fromText` takes the lines above in any order
  and either case, `3×3` for `3x3`, and a bare line of notation as a solve's
  moves on a 3×3.
- **The CSV is safe to open.** A cell that a spreadsheet would run as a
  formula (one starting with `=`, `+`, `-` or `@`) is given a leading
  apostrophe. Lines end CRLF, as RFC 4180 has them, and cells are quoted
  where they need to be.
- A cube's state on its own is already a string: keep `view.state`, and hand
  it back as the `state` option.
