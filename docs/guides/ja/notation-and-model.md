---
title: 記法、仕組み、スクランブル
section: explanation
order: 13
description: 記法、操作、状態と手の仕組み、シード付きのスクランブル、種類での検索です。
---

## 記法

Kyuubuは、キューブの愛好家が使う記法を読み書きします。

| 書き方 | 意味 |
| --- | --- |
| `R` `L` `U` `D` `F` `B` | その面を4分の1回転。その面から見て時計回り |
| `R'` | 同じ面を反時計回り |
| `R2` | 半回転 |
| `2R`, `3U'` | その面から2番目や3番目の層だけ（大きいキューブ）。`9R`まで |
| `M` `E` `S` | 奇数のキューブの中央の層。`L`、`D`、`F`と同じ向きに回ります |
| `x` `y` `z` | キューブ全体。`R`、`U`、`F`と同じ向きに回ります |

`parseMoves(text, n)`は、その大きさのキューブで回せないものには`null`を返すため、使う前に入力を確かめられます。2×2の`M`、3×3の`4R`、手ではない文字などです。

`parseSolve(text, n)`は、競技者や解答を書き起こす人の書き方で解答を読みます。キーで入力できるものより多くを扱います。

| 書き方 | 意味 |
| --- | --- |
| `Rw`, `Rw'`, `Rw2` | 幅のある回転。面とその後ろの層を1つの手順として回します（WCA規則12a） |
| `3Rw` | 大きいキューブで3層分 |
| `r` `l` `u` `d` `f` `b` | 同じ幅のある回転の、書き起こしでの書き方 |
| `[r]` `[u]` `[f]`, `[l]` `[d]` `[b]` | その面と同じ向きにキューブ全体を回す |
| `R2'`, `R3` | `R2`と`R'` |
| `// cross` | コメント。行の終わりまで読み飛ばします |
| `(R U R' U')`, `(U R' U' R)2` | かっこは読み飛ばします。後ろの数字は中身の繰り返しです |
| `RUR'U'` | 古い書き起こしにある、空白なしで続けた手 |

読んだ手順を、それぞれの文字、層、手数に数えるかどうかと一緒に返します。読めない場合は、最初に読めなかったものを行と位置と一緒に返します。`readSolveLink(text)`はalg.cubing.netへのリンクからスクランブルと解答を読むので、アドレスをそのまま貼れます。

## 操作

キー（文字でその面を回し、Shiftで逆向き）、シールのドラッグ（その層が一緒に回ります）、ホイール、タッチで回します。一定の角度まで回さずに離した層は元に戻り、2つの層の境目をドラッグすると両方が回ります。

オプション、例、表は[docs/CONTROLS.md](../../CONTROLS.md#controls)（英語）にあります。

## 仕組み

**状態**は、シール1枚につき1文字で、`6 × n × n`文字です。面の順は`U R F D L B`で、各面は外から見た順に行ごとに読みます。文字は、そろったキューブでそのシールがある面を表すため、そろった2×2は`UUUURRRRFFFFDDDDLLLLBBBB`です。

**手**は`{ axis, layer, turns }`です。

- `axis`: `0`（x、右向き）、`1`（y、上向き）、`2`（z、手前向き）。
- `layer`: 軸の負の側から数えて`0`から`n − 1`。全体は`"all"`。
- `turns`: 右ねじの向きに4分の1回転を`1`、`2`、`3`回。

```ts no-check
parseMove("R", 3);      // { axis: 0, layer: 2, turns: 3 }
parseMove("2R'", 4);    // { axis: 0, layer: 2, turns: 1 }
parseMove("x", 3);      // { axis: 0, layer: "all", turns: 3 }
encodeCubeMoves(parseMoves("R U2 F'", 3)!);   // "x23y22z21": three characters a move, for a column
```

どの関数も新しい状態を返し、渡した状態は変えません。`cubeSolved`は各面が1色かどうかだけを調べるため、そろったキューブを手の中で丸ごと回しても、そろったままです。

## スクランブルとシード

```ts no-check
randomScramble(3, 25);                                  // 25 turns, from Math.random
randomScramble(3, 25, seededRandom("club night"));      // the same 25 turns everywhere
randomScramble(3, 25, seededRandom("club night"), { faces: true });   // outer faces only: no M, E or S
FULL_SCRAMBLE_LENGTHS[4];                               // 40: the usual length for a 4×4
```

スクランブルは同じ軸を続けて回さないため、前の手を打ち消したりまとめたりする手はありません。そろった状態で終わることもありません。`faces`を指定しない限り、3×3の中央を含め、どの層も回ります。

`seededRandom(seed)`は、同じ文字列なら、どの端末でも同じ数を返します。そこから作るスクランブルはテストで固定しています。シード`"club night"`は、いつも`B L' S' U'`で始まります。秘密の値には使えません。

## 種類から解答、形、手順を探す

有名な解答と直方体のページには検索欄があります。コードでは、同じ検索関数で、英語、日本語、フランス語の名前や種類から探せます。初心者向けの解き方の手順は`SOLVE_ALGORITHM_CATALOGUE`にあります。`findSolveAlgorithms`は、その一覧を名前、記号の並び、タグで探します。`findSolveAlgorithms("sune")`の結果には、Suneという名前の手順が入ります。

```ts
import { findSolveAlgorithms, tagCounts, TAGS } from "@johnmorrisdotca/kyuubu";
import { findCuboidPresets } from "@johnmorrisdotca/kyuubu/cuboid";
import { findFamousSolves } from "@johnmorrisdotca/kyuubu/famous";

const replays = findFamousSolves("world-record replay");
const flat = findCuboidPresets("薄型立方体パズル");
const halfTurns = findCuboidPresets("half-turn-only cuboid");
const sune = findSolveAlgorithms("algorithm sune");
console.log(replays.length, flat.length, halfTurns.length, sune.length);
console.log(TAGS.find(({ id }) => id === "cuboid")?.en, tagCounts(flat).get("cuboid"));
```

各項目の`tags`は、上位のタグも含むタグのIDを並べます。手順の1件は`SolveAlgorithmEntry`型です。表示名と読み方は`TAGS`を使います。1件は`KyuubuTag`型です。検索関数の2番目の引数は任意で、タグのIDか、どれか1つに合うIDの一覧を渡せます。タグだけで見るには`""`を渡し、結果を`tagCounts`に渡すと種類ごとの数が分かります。
