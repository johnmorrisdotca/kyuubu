---
title: Vite and webpack
section: how-to
order: 19
description: Install the package and turn a cube in a Vite or webpack project.
---

Install it.

```sh
npm install @johnmorrisdotca/kyuubu
```

## Vite

The page.

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Kyuubu with Vite</title>
  </head>
  <body>
    <div id="cube" style="width: 320px; height: 320px; position: relative"></div>
    <script type="module" src="./main.ts"></script>
  </body>
</html>
```

The script. Vite builds this entry with no configuration.

```ts no-check
import { CUBE_THEMES, CubeView } from "@johnmorrisdotca/kyuubu";

// <div id="cube" style="width: 320px; height: 320px; position: relative"></div>
new CubeView(document.getElementById("cube"), { size: 3, theme: CUBE_THEMES.paper });
```

## webpack

The entry. It makes its box with the DOM, so no HTML is needed.

```js no-check
import { CUBE_THEMES, CubeView } from "@johnmorrisdotca/kyuubu";

const box = document.createElement("div");
box.style.cssText = "width: 320px; height: 320px; position: relative";
document.body.append(box);
new CubeView(box, { size: 3, theme: CUBE_THEMES.paper });
```

The configuration.

```js no-check
import { fileURLToPath } from "node:url";

export default {
  mode: "production",
  entry: "./src/index.js",
  output: { path: fileURLToPath(new URL("./dist", import.meta.url)), filename: "main.js" },
};
```
