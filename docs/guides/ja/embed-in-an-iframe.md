---
title: iframe で埋め込む
section: how-to
order: 20
description: 自分のスクリプトを動かせないページにも、埋め込みページの iframe 1つでキューブや直方体を置けます。
---

埋め込みページの iframe を使えば、自分でコードを書く必要はありません。パズルが1つ表示され、そのまま回せます。ページ側のスタイルの影響も受けません。

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Kyuubu in an iframe</title>
  </head>
  <body>
<iframe
  src="https://johnmorrisdotca.github.io/kyuubu/embed.html#puzzle=3x3x3&amp;theme=paper&amp;lang=en"
  title="Kyuubu: 3×3×3"
  width="320"
  height="360"
  loading="lazy"
  style="border: 0; max-width: 100%"
></iframe>
  </body>
</html>
```

## URL の指定

| キー | 値 | 指定しない場合 |
| --- | --- | --- |
| `puzzle` | 3辺の長さ。`3x3x3` や `3x2x3` のように書き、各辺は1〜7 | パズルの代わりにソルブを再生します |
| `theme` | `paper`、`standard`、`stickerless` | パッケージの色 |
| `u`、`d`、`f`、`b`、`r`、`l`、`plastic` | `theme` を指定しないときに使う好きな色（16進数6けた） | 標準の色 |
| `turnms` | 1/4回転にかける時間（ミリ秒） | `160` |
| `animate` | `0` にすると、キューブのスクランブルを一度に反映します | 回して見せます |
| `lang` | `en`、`ja`、`fr` | `en` |

## 注意

- iframe には `title` と大きさを指定します。高さは幅より 40 ピクセル大きくします。クレジット表示が入る分です。
- 同じページでソルブも再生できます。[キューブの埋め込みと共有](embed-and-share.md)を見てください。
