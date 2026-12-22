---
title: コマンドライン、書き出しと読み込み
section: how-to
order: 14
description: kyuubuコマンドの全オプションと、解答をJSON、テキスト、CSVで保存する方法です。
---

## コマンドライン

パッケージをインストールすると、`kyuubu`コマンドが使えます。必要なのはNode 22以降だけで、Linux、macOS、Windowsで同じように動きます。

```sh
npm install -g @johnmorrisdotca/kyuubu    # or use npx, as above
```

```text
$ kyuubu --seed table
D' R2 U' F2 L' S L F' R E' B' R2 D S' R' E' B2 L' B' D2 F' E S U' M'

$ kyuubu -n 2 --seed table
D' R2 U' F2 L' B' L F' R D' B'

$ kyuubu --apply "R U R' U'"
      U U L
      U U F
      U U F
B L L F F D R R U B R R
L L L F F U B R R B B B
L L L F F F U R R B B B
      D D R
      D D D
      D D D
state: UULUUFUUFRRUBRRURRFFDFFUFFFDDRDDDDDDBLLLLLLLLBRRBBBBBB
Not solved

$ kyuubu --verify --from "R U" "U' R'"
Solved. Moves: 2

$ kyuubu -n 2 --solve "R U2 F'"
Hold it      x'
White layer  F'
White layer  F U F'
White layer  F R2 F'
Steps: 4. Moves: 7
```

| オプション | 内容 |
| --- | --- |
| `--scramble` | スクランブルを表示します。何も指定しないときもこれです |
| `--apply` | 手を回し、キューブを展開図と状態の文字列で表示します |
| `--verify` | 手で開始のキューブがそろうかを調べます。そろえば終了コード0、そろわなければ1 |
| `--solve` | 手を回した後のキューブを、層ごとの手順で解いて表示します（2×2と3×3） |
| `-n`, `--size <n>` | 一辺の大きさ。2から7で、`4`か`4x4`と書きます。省くと3 |
| `-l`, `--length <n>` | スクランブルの手数、1から1000。省くと大きさに合った長さ |
| `-c`, `--count <n>` | スクランブルの数、1から100 |
| `-s`, `--seed <seed>` | 同じシードなら同じスクランブル。1つのシードがコマンド全体で順に使われます |
| `--faces` | 外側の面だけでスクランブルします |
| `-f`, `--from <turns>` | 開始のキューブを作るスクランブル |
| `--state <state>` | 開始のキューブを`6 × n × n`文字で指定します |
| `--stdin` | 手を標準入力から読みます。Windowsの改行でもかまいません |
| `-j`, `--json` | `format`番号の付いたJSONを出力します |
| `--lang <en\|ja\|fr>` | 英語、日本語、フランス語。指定しないと`LC_ALL`、`LC_MESSAGES`、`LANG`で決め、どれもないとき（Windows）はシステムの言語です |
| `--no-color` | 色を付けません。`NO_COLOR`にも従い、パイプした出力には色を付けません |
| `-h`, `--help`, `-v`, `--version` | ヘルプとバージョン |

| 終了コード | 意味 |
| --- | --- |
| 0 | 完了。`--verify`ではそろった |
| 1 | 頼まれたことができません。回せない手、キューブではない状態、解けないキューブ。`--verify`ではそろっていない |
| 2 | コマンドが間違っています。知らないオプションや、値のないオプション |

`'`はKyuubuより先にシェルが読むため、手は引用符で囲みます（`kyuubu --apply "R U R' U'"`）。手は1つの引数でも、いくつかに分けてもかまいません。

**ほかのプログラムや言語から**使うときはJSONです。`kyuubu --json`を実行し、標準出力を読み、終了コードを確かめます。

```sh
printf "U'\nR'\n" | kyuubu --verify --from "R U" --stdin --json
```

JavaScriptではプロセスは不要です。`runCli(args, surroundings)`はコマンドライン全体を副作用のない関数にしたもので、`{ code, out, err }`を返します。

## 書き出しと読み込み

解答は、大きさ、スクランブル、その後の手でできています。3つの形式に書き出せます。どれも文字列を返す副作用のない関数で、その文字列の扱いは自由です。

```ts no-check
const solve = { size: 3, scramble: parseMoves("R U2 F'", 3)!, moves: parseMoves("F U2 R'", 3)!, ms: 12340, seed: "club night" };

toJSON(solve);        // { "format": 1, "generator": "kyuubu 1.15.0", "solves": [ … ] }
fromJSON(text);       // the solves back again, or null if it is not an export
toText(solve);        // a few lines for a chat or a note
fromText(text);       // the solve back again, or null
toCSV([solve]);       // for a spreadsheet
summarize(solve);     // { scramble: "R U2 F'", moves: "F U2 R'", solved: true, count: 3, start, state, size }
```

```text
3x3
scramble: R U2 F'
solve: F U2 R'
time: 12.34
seed: club night
```

```text
time,size,scramble,moves,count,solved,seconds,seed
,3,R U2 F',F U2 R',3,true,12.34,club night
```

解答を保存するなら、残すのはこのJSONの形です。

```json
{
  "format": 1,
  "generator": "kyuubu 1.15.0",
  "solves": [
    {
      "size": 3,
      "scramble": "R U2 F'",
      "moves": "F U2 R'",
      "state": "UUUUUUUUURRRRRRRRRFFFFFFFFFDDDDDDDDDLLLLLLLLLBBBBBBBBB",
      "solved": true,
      "count": 3,
      "ms": 12340,
      "seed": "club night"
    }
  ]
}
```

- **JSONは読み戻せ、中身はそのまま信用しません。** `fromJSON`は大きさと記法から解答を作り直し、キューブ、そろったかどうか、手数を自分で計算します。`state`、`solved`、`count`はパッケージを使わない読み手のためのもので、読み込むときは無視します。キューブで回せない記法の解答は除きます。`ms`はミリ秒、`at`があればISO 8601です。
- **`format`の番号が上がる**のは、古い形を読むプログラムが新しい形を誤って読む場合だけです。
- **テキストも読み戻せます。** `fromText`は上の行を順番も大文字小文字も問わず読み、`3x3`は`3×3`でもよく、記法だけの1行は3×3の解答の手として読みます。
- **CSVは安全に開けます。** 表計算ソフトが数式として実行するセル（`=`、`+`、`-`、`@`で始まるもの）には、先頭にアポストロフィを付けます。行末はRFC 4180のとおりCRLFで、必要なセルは引用符で囲みます。
- キューブの状態はそれだけで文字列です。`view.state`を保存し、`state`オプションに渡せば戻せます。
