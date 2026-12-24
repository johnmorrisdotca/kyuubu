---
title: Vite と webpack
section: how-to
order: 19
description: パッケージをインストールして、Vite や webpack のプロジェクトでキューブを回します。
---

インストールします。

```sh
npm install @johnmorrisdotca/kyuubu
```

## Vite

HTML ファイルです。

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

スクリプトです。Vite は設定なしでこのファイルをビルドします。

```ts no-check
import { CUBE_THEMES, CubeView } from "@johnmorrisdotca/kyuubu";

// <div id="cube" style="width: 320px; height: 320px; position: relative"></div>
new CubeView(document.getElementById("cube"), { size: 3, theme: CUBE_THEMES.paper });
```

## webpack

エントリーファイルです。要素はスクリプトで作るので、HTML に書いておく必要はありません。

```js no-check
import { CUBE_THEMES, CubeView } from "@johnmorrisdotca/kyuubu";

const box = document.createElement("div");
box.style.cssText = "width: 320px; height: 320px; position: relative";
document.body.append(box);
new CubeView(box, { size: 3, theme: CUBE_THEMES.paper });
```

設定ファイルです。

```js no-check
import { fileURLToPath } from "node:url";

export default {
  mode: "production",
  entry: "./src/index.js",
  output: { path: fileURLToPath(new URL("./dist", import.meta.url)), filename: "main.js" },
};
```
