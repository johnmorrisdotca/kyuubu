---
title: テーマ
section: how-to
order: 15
description: 布の色、シールとヒントの色、カスタムプロパティ、3つの見た目です。
---

## テーマ

プレーヤーの台には、itsutsu.comの盤と同じ5色の布から1つを選べます。`<kyuubu-cube>`では`cloth="blue"`、マウントするときは`cloth: "blue"`です。設定するプロパティは`--kyuubu-player-felt`で、色は`KYUUBU_CLOTHS`、`isCloth`、`clothVars`と型`Cloth`にあります。

すべての色とシールの形は3通りで設定できます。キューブを作るときのオプション、キューブの要素か親の要素のCSSカスタムプロパティ、後からの`setTheme`です。オプションはカスタムプロパティより優先します。

| カスタムプロパティ | オプション | 初期値 | 対象 |
| --- | --- | --- | --- |
| `--kyuubu-up` | `colours.U` | `#f7f7f2` | 上の面（白） |
| `--kyuubu-right` | `colours.R` | `#c8102e` | 右の面（赤） |
| `--kyuubu-front` | `colours.F` | `#009b48` | 前の面（緑） |
| `--kyuubu-down` | `colours.D` | `#ffd500` | 下の面（黄） |
| `--kyuubu-left` | `colours.L` | `#ff5800` | 左の面（オレンジ） |
| `--kyuubu-back` | `colours.B` | `#0046ad` | 後ろの面（青） |
| `--kyuubu-plastic` | `plastic` | `#111` | シールの間と内側のプラスチック |
| `--kyuubu-sticker-inset` | `theme.stickerInset` | `6%` | マスの端からシールまでの幅 |
| `--kyuubu-sticker-radius` | `theme.stickerRadius` | `14%` | シールの角の丸み |
| `--kyuubu-corner-radius` | `theme.cornerRadius` | `15px` | 幅300pxのキューブでの角の丸み（大きさに合わせて変わります）。`0`と`rounded: false`は角張った形 |

キューブ上のヒント（`showHint`とガイド）は専用のプロパティで色を付けます。キューブの描き方は明るい表示でも暗い表示でも同じなので、ヒントも同じように見えます。

| カスタムプロパティ | 初期値 | 対象 |
| --- | --- | --- |
| `--kyuubu-hint-colour` | `#fff` | 矢印と、回す層のすべてのシールの枠 |
| `--kyuubu-hint-edge` | `rgba(17, 17, 17, 0.85)` | 白いシールの上でも見えるようにする矢印の縁 |
| `--kyuubu-hint-dim` | `brightness(0.62) saturate(0.7)` | ヒントが示さないシールのCSSフィルター。`none`は暗くしません |
| `--kyuubu-hint-opacity` | `0.96` | 矢印の濃さ |

`CUBE_THEMES`には3つの見た目があります。`standard`、`stickerless`（各ピースの端まで色）、デモサイトで使う`paper`です。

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

キューブには背景がなく、要素の後ろにあるものの上に表示されます。`DEFAULT_COLOURS`、`DEFAULT_PLASTIC`、`FACE_PROPERTIES`（面の色を決めるプロパティ）もエクスポートしています。
