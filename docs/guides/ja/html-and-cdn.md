---
title: 素の HTML と CDN
section: how-to
order: 18
description: jsDelivr か unpkg のモジュールスクリプト1つで、素のページにキューブを置きます。
---

ビルドは要りません。モジュールスクリプト1つで CDN から表示用の部品を読み込み、大きさを決めた要素の中に描きます。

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

## 注意

- `<script type="module">` を使います。このパッケージは ES モジュールです。
- URL にはメジャーバージョン（`@1`）を書きます。そのため、使い方が変わる新版に勝手に切り替わることはありません。移るかどうかは自分で決められます。
- 要素には幅、高さ、`position: relative` が必要です。
- 直方体は `dist/cuboid/draw.js` の `CuboidView` で描きます。デモの「自分のページに入れる」で直方体を選ぶと、そのコードが表示されます。
- タグ1つでソルブを再生する方法は、[キューブの埋め込みと共有](embed-and-share.md)と[直方体を使う](use-a-cuboid.md)を見てください。
