---
title: Plain HTML and CDNs
section: how-to
order: 18
description: Put a cube on a plain page with one module script from jsDelivr or unpkg.
---

A page needs no build step: one module script imports the view from a CDN and draws it in a box of the size you give it.

## jsDelivr

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Kyuubu from jsDelivr</title>
  </head>
  <body>
<div id="cube" style="width: 320px; height: 320px; position: relative"></div>
<script type="module">
  import { CUBE_THEMES, CubeView } from "https://cdn.jsdelivr.net/npm/@johnmorrisdotca/kyuubu@1/dist/index.js";

  new CubeView(document.getElementById("cube"), { size: 3, theme: CUBE_THEMES.paper });
</script>
  </body>
</html>
```

## unpkg

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Kyuubu from unpkg</title>
  </head>
  <body>
<div id="cube" style="width: 320px; height: 320px; position: relative"></div>
<script type="module">
  import { CUBE_THEMES, CubeView } from "https://unpkg.com/@johnmorrisdotca/kyuubu@1/dist/index.js";

  new CubeView(document.getElementById("cube"), { size: 3, theme: CUBE_THEMES.paper });
</script>
  </body>
</html>
```

## Notes

- Use `<script type="module">`. The package is ES modules.
- The address names the major version (`@1`), so a release that changes what you use is one you choose.
- The box needs a width, a height and `position: relative`.
- A cuboid is drawn by `CuboidView` from `dist/cuboid/draw.js`: choose one in the demo's "Put it in your page" and it writes the code.
- To play a solve back with one tag, see [Embed and share a cube](embed-and-share.md) and [Use a cuboid](use-a-cuboid.md).
