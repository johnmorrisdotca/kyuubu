---
title: Theming
section: how-to
order: 15
description: Cloths, sticker and hint colours, custom properties and the three built-in looks.
---

## Theming

The player's stage takes one of the family's five cloths, the same set as the boards on itsutsu.com: `cloth="blue"` on `<kyuubu-cube>`, or `cloth: "blue"` when you mount it. `--kyuubu-player-felt` is the property it sets; `KYUUBU_CLOTHS`, `isCloth`, `clothVars` and the type `Cloth` hold the colours.

Every colour, and the shape of a sticker, can be set three ways: as an
option when the cube is made, as a CSS custom property on the cube's element
or any ancestor, or later with `setTheme`. An option wins over a custom
property.

| Custom property | Option | Default | Is |
| --- | --- | --- | --- |
| `--kyuubu-up` | `colours.U` | `#f7f7f2` | The up face: white |
| `--kyuubu-right` | `colours.R` | `#c8102e` | The right face: red |
| `--kyuubu-front` | `colours.F` | `#009b48` | The front face: green |
| `--kyuubu-down` | `colours.D` | `#ffd500` | The down face: yellow |
| `--kyuubu-left` | `colours.L` | `#ff5800` | The left face: orange |
| `--kyuubu-back` | `colours.B` | `#0046ad` | The back face: blue |
| `--kyuubu-plastic` | `plastic` | `#111` | The plastic between stickers and inside the cube |
| `--kyuubu-sticker-inset` | `theme.stickerInset` | `6%` | How far a sticker sits in from the edge of its square |
| `--kyuubu-sticker-radius` | `theme.stickerRadius` | `14%` | How round a sticker's corners are |
| `--kyuubu-corner-radius` | `theme.cornerRadius` | `15px` | How round the cube's own corners are, on a cube 300px across (it scales with the cube); `0` is square, as is `rounded: false` |

A hint on the cube (`showHint`, and so the guide) is coloured by its own
properties, which work the same in light and dark, since the cube is drawn
the same on both:

| Custom property | Default | Is |
| --- | --- | --- |
| `--kyuubu-hint-colour` | `#fff` | The arrow, and the ring round every sticker of the layer to turn |
| `--kyuubu-hint-edge` | `rgba(17, 17, 17, 0.85)` | The edge round the arrow, so that it shows on a white sticker too |
| `--kyuubu-hint-dim` | `brightness(0.62) saturate(0.7)` | The CSS filter on every sticker the hint does not light; `none` dims nothing |
| `--kyuubu-hint-opacity` | `0.96` | How solid the arrow is |

`CUBE_THEMES` holds three looks: `standard`, `stickerless` (colour to the
edge of every piece) and `paper`, which is the one the demo site wears:

```ts no-check
import { CUBE_THEMES, CubeView } from "@johnmorrisdotca/kyuubu";

const view = new CubeView(element, { size: 3, theme: CUBE_THEMES.paper });
view.setTheme({ colours: { U: "#fffdf7" }, plastic: "#1f2320" });   // later, without redrawing
```

```css
/* The same look from a stylesheet, which can follow light and dark. */
.my-cube {
  --kyuubu-up: #fffdf7; --kyuubu-right: #b5452c; --kyuubu-front: #2f7a4f;
  --kyuubu-down: #e0b43b; --kyuubu-left: #d97a2b; --kyuubu-back: #2b5f8f;
  --kyuubu-plastic: #1f2320;
}
```

The cube has no background of its own: it sits on whatever is behind its
element. `DEFAULT_COLOURS`, `DEFAULT_PLASTIC` and `FACE_PROPERTIES` (which
property colours which face) are exported.
