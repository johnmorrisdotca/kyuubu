---
title: Builder, types and downloads
section: how-to
order: 12
description: Every option in the builder, what a developer gets, and the record-list downloads.
---

## Build one with every option

The [builder](https://johnmorrisdotca.github.io/kyuubu/builder.html) is a
page with every choice the package offers (size, cuboid dimensions, scale, theme, a colour for
each face, turn speed, keys, the pace of a cube that keeps turning, the
replay's settings, the guide, the language), a live puzzle that changes as each
is chosen, and the exact code for that puzzle as a custom element, an ES module,
an iframe, React 19, Vue, Svelte and Angular, each with a Copy button. The
custom elements also have plain HTML for a website code block and the iframe
URL on its own for hosts such as Notion and OBS. The
choices are in the address, so a link shares the puzzle. It writes nothing for a
choice that is what the package does when it is left out.

For a cuboid, choose **A cuboid to turn** and enter the width, height and depth
as `2x3x3`. The iframe uses `cuboid-embed.html#dims=2x3x3`. The code for
`CuboidView` and `KyuubuCuboid` uses `[2, 3, 3]`.

The page has no row of its own for any option. It is drawn from `CUBE_OPTIONS`,
the package's own list of its choices: each has a kebab-case `id`, a `group`, a
`kind` (`number`, `boolean`, `choice`, `colour`, `text` or `moves`), its default,
its choices or range, what each way of making a puzzle calls it (`names.view` for
`CubeView`, `names.cuboid` for `CuboidView`, `names.player` for `mountPlayer`, `names.cube` for the attributes of
`<kyuubu-cube>` and the embed's address, `names.turning` for those of
`<kyuubu-scramble>`), and one plain line in English, Japanese and French. `CUBE_OPTION_GROUPS`
names the groups, and `CUBE_OPTIONS_LEFT_OUT` says why each option that is
not a choice (a function the page gives, a list only a program has) is not in it.
A test reads the options of the view, the player and both elements out of the
source and fails until each is a row or is left out with its reason, so a new
option cannot be added to the package and missed by the builder (types
`CubeOption`, `OptionKind`, `OptionGroup`, `CubeMaker`).

The controls, code tabs, copy buttons and shared links come from
`familyEmbedBuilder` in `scripts/family-template.mjs`, which every package shares.
Kyuubu supplies its option list, groups, makers, current npm major and words.
`demo/builder-code.js` keeps the cube-specific view and player calls, and
`demo/builder.js` renders the live puzzle. A package can supply its own preview
without rewriting the shared controls. See [the builder contract](../embed-builder.md).

## What a developer gets

- **Typed results.** TypeScript types for everything, with a doc comment on
  every export.
- **A random source you can replace.** `randomScramble` takes any function
  that returns a number from 0 up to 1. `seededRandom("any text")` is one
  that gives the same numbers everywhere.
- **No dependencies**, ES modules that also load under `require` (Node 22 and
  later), and `sideEffects: false`, so a bundler drops what you do not import.
- **Sizes.** The model, notation and scrambles alone are about 4 kB minified
  (2 kB gzipped) once a bundler has shaken the rest out. With the solver it
  is about 10 kB (4 kB gzipped). The view is about 17 kB (6 kB gzipped), and
  everything together 43 kB (16 kB gzipped).
- **Where it runs.** Every current browser with CSS 3D transforms and Pointer
  Events. The model, the solver and the command line run in Node 22 and
  later.

The cookbook, with the output of each example, is under [Examples](../../README.md#examples--例).

## Record-list downloads

The demo saves solve histories as Markdown tables or executable SQL beside CSV and JSON. See [formats and database import](../list-downloads.md), including the MySQL settings.
