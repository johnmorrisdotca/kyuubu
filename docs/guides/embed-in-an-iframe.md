---
title: Embed in an iframe
section: how-to
order: 20
description: Put a cube or a cuboid on a page that cannot run your script, with one iframe of the embed page.
---

An iframe of the embed page needs no code of your own. It shows one puzzle, ready to turn, and keeps it apart from your page's styles.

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

## The address

| Key | Values | Without it |
| --- | --- | --- |
| `puzzle` | the three sides, `3x3x3` or `3x2x3`, each from 1 to 7 | the page plays a solve instead |
| `theme` | `paper`, `standard`, `stickerless` | the package's colours |
| `u`, `d`, `f`, `b`, `r`, `l`, `plastic` | a colour of your own as six hex digits, when there is no `theme` | the standard colour |
| `turnms` | milliseconds a quarter turn takes | `160` |
| `animate` | `0` to make a cube's scramble at once | animated |
| `lang` | `en`, `ja`, `fr` | `en` |

## Notes

- Give the iframe a `title` and a size. The frame's height is its width plus 40 pixels, which leaves room for the credit line.
- The same page plays a solve: see [Embed and share a cube](embed-and-share.md).
