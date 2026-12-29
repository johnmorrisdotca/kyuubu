---
title: 機能とエントリーポイント
section: explanation
order: 16
description: 解き方、ヒント、再生、大きさ、回り続けるキューブ、直方体、エントリーポイント、最初に覚える呼び出しです。
---

## 人がたどれる解き方

`solveSteps`は、どの2×2や3×3にも使える初心者向けの層ごとの解き方です。名前、理由、使う手順の付いた段階にし、英語と日本語があります。キューブのガイドは、次に回すものを伝えて見せます。

オプション、例、表は[docs/REPLAY.md](../../REPLAY.md#a-solve-a-person-can-follow)（英語）にあります。

## キューブの上で手を示す

記法で書いた手を、キューブの上で示せます。回す面に回す向きの矢印を出し、文字だけでなく文章でも伝えるので、人が手で解答をたどれます。

オプション、例、表は[docs/REPLAY.md](../../REPLAY.md#show-me-on-the-cube)（英語）にあります。

## 解答を再生する

スクランブルと解いた手を、実際の速さでキューブに再生します。記録がどんなものだったかを1手ずつ見られます。手はボタンの一覧で確かめられ、1つのタグかiframeでどのサイトにも埋め込め、有名な記録の解答もすぐ開けます。

オプション、例、表は[docs/REPLAY.md](../../REPLAY.md#replay-a-solve)（英語）にあります。

## 小・中・大で描くキューブ

一覧やカードの列に置くキューブは、名前の付いた大きさ（`small`、`medium`、`large`）で描き、与えられた幅に合わせます。

オプション、例、表は[docs/DISPLAY.md](../../DISPLAY.md#a-cube-drawn-small-medium-or-large)（英語）にあります。

## 回り続けるキューブ

自分でゆっくり回るキューブです。トップの飾りや読み込み中の表示に使えます。動きを減らす設定の人には止まったままです。

オプション、例、表は[docs/DISPLAY.md](../../DISPLAY.md#a-cube-that-keeps-turning)（英語）にあります。

## 直方体

1×1×2から7×7×7までの箱形の回転パズルです。専用のエントリーポイント（`@johnmorrisdotca/kyuubu/cuboid`とその`/draw`、`/play`、`/element`）があり、キューブと同じように描いて回し、1つのタグでどの形の解答も再生できます。

オプション、例、表は[docs/CUBOIDS-USE.md](../../CUBOIDS-USE.md#cuboids)（英語）にあります。

## エントリーポイント

| 読み込み先 | 内容 |
| --- | --- |
| `@johnmorrisdotca/kyuubu` | 仕組み、記法、スクランブル、解き方、書き出しと読み込み、`CubeView`、ガイド、再生、文言 |
| `@johnmorrisdotca/kyuubu/react` | `CubeView`用の`Kyuubu`と`CuboidView`用の`KyuubuCuboid` |
| `@johnmorrisdotca/kyuubu/famous` | 記録の解答 |
| `@johnmorrisdotca/kyuubu/player` | `mountPlayer`。操作部品付きの解答 |
| `@johnmorrisdotca/kyuubu/element`, `/element/define` | `<kyuubu-cube>`と`<kyuubu-scramble>` |
| `@johnmorrisdotca/kyuubu/cuboid`, `/cuboid/draw`, `/cuboid/play`, `/cuboid/element`, `/cuboid/element/define` | 直方体の仕組み、ビュー、プレーヤー、タグ |

## 最初に覚える呼び出し

| 呼び出し | 内容 |
| --- | --- |
| `solvedCube(n)`, `turnAll(cube, n, moves)`, `cubeSolved(cube, n)` | キューブは文字列で、回転は副作用のない関数です |
| `parseMoves(text, n)`, `movesNotation(moves, n)`, `undoAll(moves)` | 記法の読み書き |
| `randomScramble(n, length, random)`, `seededRandom(seed)` | シードからのスクランブル |
| `solveSteps(cube, n)`, `stageName(stage, language?)` | 名前の付いた手順にした初心者向けの解き方 |
| `toJSON`, `toText`, `toCSV`, `fromJSON`, `fromText`, `summarize` | 解答の保存と読み戻し |
| `new CubeView(element, options)`と`<kyuubu-cube>` | ページに置くキューブ |
| `new Replay(cube, plan, options)`, `planReplay` | 解答の再生 |

## すべてのエクスポート

すべてのエクスポートの表（仕組み、記法、スクランブル、解き方、書き出しと読み込み、再生、プレーヤーと有名な解答、大きさ、手の表示、文言、`CubeView`、`<Kyuubu />`）は[docs/API.md](../../API.md)（英語）にあります。それぞれの型と説明コメントは[APIリファレンス](https://johnmorrisdotca.github.io/kyuubu/api.html)にあります。

## 今後の予定

- 4×4以上の解き方。3×3に帰着させます（今の大きいキューブは、回した手をすべて戻すことしかできません）
- 幅のある回転を使う、大きいキューブの競技式スクランブル（記法はすでに読めますが、まだ生成しません）
- 有名な解答の追加。掲示板に書き起こしがある2017年より前の記録と、ほかの種目
- 有名な解答の1手ごとの実測時間（プレーヤーは`stepMs`で対応済みですが、記録には全体の時間しかありません）
- マウスだけでなく、実際のタッチに沿うドラッグのテスト

最初のリリースの後に終わり、この一覧から外したもの: パックしたtarballで確かめたVue、Svelte、Angular、どのページやフレームワークでも使える`<kyuubu-cube>`要素、解答の再生と埋め込み、有名な記録の解答、書かれたままかリンクでの解答の貼り付け、矢印付きのキューブ上の手の表示、ほかの形（2×2×3、3×3×2などの直方体）。

わざと作らないもの: すべてのフレームワーク用の包みコンポーネント（Reactにはあります。ほかは要素か`new CubeView`1回で同じことができ、保守も増えません）、最短手数の解法（ほかに良いものがあり、キューブを学ぶ助けにもなりません）、インスペクションとペナルティ付きのタイマー（キューブではなくアプリです）、サーバーが必要なもの。Kyuubuは静的ページで動き、公開に費用はかかりません。

アイデアとプルリクエストを歓迎します。

## スマートフォンと大きいキューブ

**スマートフォンの処理能力と大きいキューブ。** 7×7はシールが294枚あり、回転の各フレームで1枚ずつ画面上の位置を決めます。処理速度を4分の1にしたChromium（スマートフォン程度）で、7×7を6回回した時の最も長い処理は21ミリ秒（3×3は9）、ドラッグした層では19です。最も長いのは、層のシールをキューブから取り出して戻す、回転の始めと終わりで、間のフレームは各数ミリ秒です。回転にこの何倍もの時間がかかるような変更をすると、`e2e/big.e2e.mjs`が失敗します。
