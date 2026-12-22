# Architecture: the source tree

The file-by-file tree of Kyuubu's source, from [the README's Architecture section](../README.md#architecture--構成). A test holds this tree to the files under `src/`, so it cannot fall behind the code.

The cube, its notation, the solver and the famous solves are plain functions
over a string, with no DOM: the state is one letter a sticker, and every turn
returns a new string. Drawing is its own layer under `view/`, in plain DOM and
CSS with no canvas, and the player, the custom elements and the React
component are thin wrappers over it, each its own entry point, so a page loads
only what it uses.

```text
src/
├── algorithms.ts        the beginner's named algorithms, each with its names and tags, and the search over them
├── catalogue.ts         the tag search every finder shares: broader tags, folded text and ranking
├── cli.ts               the command line as a pure function: arguments in, text and an exit code out
├── cloth.ts             the five cloths a player's stage may be laid in
├── cube.ts              the turning cube as pure functions over a string, one letter a sticker
├── cuboid/               the cuboid: a box-shaped turning puzzle, a × b × c from 1 to 7 on a side
│   ├── dims.ts           the sides of a cuboid: reading, naming and comparing them
│   ├── draw-hands.ts     the pointer and the keys that turn a cuboid, and the queue of turns they make
│   ├── draw-scene.ts     where each sticker and the plastic of a cuboid sit
│   ├── draw-types.ts     the options and the numbers a cuboid on the screen is drawn from
│   ├── draw.ts           the "/cuboid/draw" entry: the cuboid drawn in CSS 3D, turned by drag, key and code
│   ├── element-define.ts the "/cuboid/element/define" entry: registers <kyuubu-cuboid> by being imported
│   ├── element.ts        the "/cuboid/element" entry: a solve on a cuboid as a <kyuubu-cuboid> custom element
│   ├── gestures.ts       from a hand to a turn on a cuboid: which layer a drag means, and the half-turn rule
│   ├── index.ts          the "/cuboid" entry: model, notation, scramble, shapes, words, gestures, replay plan
│   ├── model.ts          the cuboid as pure functions over a string: slots, legal turns, turns, solved
│   ├── notation.ts       the notation read and written for a cuboid, with the reason a move is refused
│   ├── play.ts           the "/cuboid/play" entry: a solve on a cuboid with play, step, speed and repeat
│   ├── play-types.ts     the player's options and handle, its stylesheet and its speed names
│   ├── presets.ts        the named shapes, each with its name and what is special about it
│   ├── replay.ts         a solve on a cuboid read, checked and timed for the replay the cube uses
├── replay-plan.ts       planning a replay from a solve, and the path of the scrub slider
├── replay-types.ts      the pace, plan, source, status and options of a replay
│   ├── slots.ts          the faces and the sticker slots of a cuboid of each size
│   ├── scramble.ts       a state drawn uniformly where the puzzle is small, a random walk where it is not
│   └── words.ts          the cuboid's own words, in English, Japanese and French
├── element-define.ts    the "/element/define" entry: registers the custom elements by being imported
├── element.ts           the "/element" entry: the player as a <kyuubu-cube> custom element
├── famous.data.ts       the record solves, each with its published source, newest first
├── famous.ts            the "/famous" entry: record solves of the 3×3, played back move for move
├── guide-panel.ts       the panel beside a cube: the next movement in notation and words, and an arrow on the cube
├── guide.ts             a solve to follow with your own hands, one movement at a time, with detours taken back
├── index.ts             the main entry: the cube, notation, solver, famous solves, and the player to mount
├── options.data.ts      the choices a builder page draws, and the ones it leaves out
├── options.ts           every choice the package offers, as a list a builder page is drawn from
├── move-list.ts         the moves of a scramble or a solve as buttons, the one just made marked and scrolled into view
├── move-name.ts         what a move turns, in a few plain words, in English, Japanese and French
├── notation.ts          the standard notation, for reading a move out and for the keys that make one
├── player.data.ts       the player's stylesheet
├── player-types.ts      the player's options, what mounting it returns, and its speed names
├── player.ts            the "/player" entry: a solve on a page, with play, pause, step and speed controls
├── random.ts            a seeded random source
├── react.tsx            the "/react" entry: the cube as a React component
├── reconstruction.ts    a solve as competitors write it down, with wide turns and rotations
├── reflect.ts           makes each attribute of a custom element a property too, as React, Vue and Svelte set them
├── record.ts            a solve kept as versioned JSON, plain text or CSV, and read back
├── replay.ts            a solve played back at the pace it was made
├── scale.ts             how big a cube is drawn, as a setting: small, medium or large
├── scramble-element.ts  <kyuubu-scramble>: a cube that keeps turning by itself, as a custom element
├── scramble.ts          how long a full scramble is for each size, and making one from a seed
├── scrambler.ts         a cube that turns one random layer, waits, and turns another, at a pace you choose
├── solve.ts             a layer-by-layer solve a person can follow, step by step, for any size
├── solve-cubies.ts      finding each cubie and its home on a cube of any size
├── solve-search.ts      the short searches that bring one piece home
├── solve-types.ts       the stages, parts, steps and algorithms of a solve
├── strings.ts           every word the package says to a person, in English, Japanese and French
├── tags.ts              the tags: their English, Japanese and French names, readings and search words
├── types.ts             the vocabulary of a turning cube of any size
├── version.ts           the package's version, as in package.json
├── words-fr.data.ts     the cube's words in French
├── words.ts             the words the cube itself says, in English, Japanese and French
└── view/  the cube drawn on the screen in plain DOM and CSS
    ├── geometry.ts  the screen's geometry: from the cube's model to CSS
    ├── gestures.ts  from a hand to a turn: which layer a drag or a wheel means
    ├── hint.ts      where to drag: the sticker and the direction that make a given turn
    ├── keys.ts      the keyboard, in the notation cubers write
    ├── view-arrow.ts the hint arrow: the element it is drawn in, and the arrow itself
    ├── view-hands.ts the pointer, the wheel and the keys, and the queue of turns they make
    ├── view-scene.ts where each sticker and the plastic sit
    ├── view-seams.ts the plastic that fills the gap a turn opens, and the seams a pointer takes hold of
    ├── view-types.ts colours, options and the numbers the cube is drawn from
    └── view.ts      the cube on the screen: every sticker placed by one matrix3d, with no canvas or framework
```

Tests live in `test/`, apart from the code, and `test/docs.test.js` runs the
README's examples. `bin/` is the few lines that hand the command line the real
process, `scripts/` builds the demo, bilingual documentation and API index, and checks the
package as npm packs it, `demo/` is the site published on GitHub Pages, and
`e2e/` taps it in real browsers.
