---
title: Accessibility
section: explanation
order: 17
description: Keyboard use, what a screen reader is told, reduced motion and what is not read out.
---

## Accessibility

- **The cube is one control.** Its box is a `role="application"` named "A 3×3
  cube" (3×3のキューブ in Japanese; the `label` option changes it), and with the
  default `keyboard: "focus"` it is a tab stop, so every turn can be made from
  the keyboard (see [Controls](notation-and-model.md#controls)) as well as by a pointer.
- **A solve is said, not only shown.** The guide's line is a polite live
  region, read out once for each move, in sentences ("Turn the right face
  towards you.") as well as notation; a turn it did not ask for is announced
  as an alert. The player's controls are real buttons with names, the speeds,
  Loop and Follow report whether they are pressed, and the scrubber has a name.
  The move just made is also said once, in a polite live region, and not for
  every move of a solve playing; the moves are buttons named with their code,
  their words and where they are, reached by one Tab stop and the arrow keys,
  Home and End, the one just made marked with `aria-current`.
- **Motion is optional.** A device that asks for reduced motion gets turns
  made at once, a cube that keeps turning stays still, and the guide's arrow
  does not move.
- **What it does not do.** Which colour is where is not read out: a person who
  cannot see the cube hears what to turn and what was turned, not the state of
  the faces.

`test/docs.test.js` checks each of these against the source.
