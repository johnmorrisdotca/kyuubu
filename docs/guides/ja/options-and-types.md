---
title: ビルダー、型、ダウンロード
section: how-to
order: 12
description: ビルダーで選べる全オプション、開発者向けの内容、記録一覧のダウンロードです。
---

## すべてのオプションでキューブを作る

[ビルダー](https://johnmorrisdotca.github.io/kyuubu/builder.html)は、このパッケージの選択肢をすべて並べたページです（大きさ、直方体の3辺の長さ、表示の大きさ、テーマ、面ごとの色、回る速さ、キー、回り続けるキューブの速さ、再生の設定、ガイド、言語）。選ぶたびにパズルがその場で変わり、そのパズルを作るコードを、カスタム要素、ESモジュール、iframe、React 19、Vue、Svelte、Angularの形で、それぞれコピーボタン付きで表示します。カスタム要素には、サイトのコード欄に貼るHTMLと、NotionやOBSなどに使うiframeのURLもあります。選んだ内容はアドレスに入るので、リンクでパズルを共有できます。省いた場合の動きと同じ選択は書きません。

直方体を作るには**手で回す直方体**を選び、幅、高さ、奥行きを`2x3x3`のように入れます。iframeのアドレスは`embed-cuboid.html#dims=2x3x3`です。`CuboidView`と`KyuubuCuboid`のコードでは`[2, 3, 3]`を使います。

このページには、オプションごとに手で書いた行はありません。パッケージ自身の選択肢の一覧`CUBE_OPTIONS`から描きます。各項目には、kebab-caseの`id`、`group`、`kind`（`number`、`boolean`、`choice`、`colour`、`text`、`moves`）、初期値、選択肢か範囲、パズルの作り方ごとの呼び名（`CubeView`は`names.view`、`CuboidView`は`names.cuboid`、`mountPlayer`は`names.player`、`<kyuubu-cube>`の属性と埋め込みのアドレスは`names.cube`、`<kyuubu-scramble>`の属性は`names.turning`）、英語・日本語・フランス語の1行の説明があります。`CUBE_OPTION_GROUPS`はグループの名前を、`CUBE_OPTIONS_LEFT_OUT`は選択肢ではないオプション（ページが渡す関数や、プログラムだけが持つ一覧）を載せない理由を示します。テストが、ビュー、プレーヤー、2つの要素のオプションをソースから読み、すべてが一覧にあるか理由付きで除かれるまで失敗するため、新しいオプションがビルダーから漏れることはありません（型は`CubeOption`、`OptionKind`、`OptionGroup`、`CubeMaker`です）。

操作部品、コードのタブ、コピーボタン、共有リンクは、どのパッケージも共通の`scripts/family-template.mjs`の`familyEmbedBuilder`が作ります。Kyuubuは、オプション一覧、グループ、作り方、現在のnpmのメジャーバージョン、文言を渡します。`demo/builder-code.js`はキューブ用のビューとプレーヤーの呼び出しを持ち、`demo/builder.js`は動くパズルを描きます。共通の操作部品を書き直さずに、パッケージごとのプレビューを渡せます。[ビルダーの決まり](../../embed-builder.md)（英語）をご覧ください。

## 開発者向けの内容

- **型のある結果。** すべてにTypeScriptの型があり、すべてのエクスポートに説明コメントがあります。
- **乱数は差し替えられます。** `randomScramble`は、0以上1未満の数を返す関数なら何でも受け取ります。`seededRandom("any text")`は、どこでも同じ数を返します。
- **依存パッケージはありません。** ESモジュールで、`require`でも読み込めます（Node 22以降）。`sideEffects: false`なので、バンドラーは読み込まない部分を取り除きます。
- **サイズ。** 仕組み、記法、スクランブルだけなら、バンドラーで削ると最小化で約4 kB（gzipで2 kB）です。解き方を含めると約10 kB（gzipで4 kB）です。ビューは約17 kB（gzipで6 kB）、全部で43 kB（gzipで16 kB）です。
- **動く場所。** CSS 3D変形とPointer Eventsを持つ、今のすべてのブラウザー。仕組み、解き方、コマンドラインはNode 22以降で動きます。

出力付きの例は[例](../../../README.md#examples--例)にあります。

## 記録一覧のダウンロード

デモは、解答の履歴をCSVとJSONのほか、Markdownの表や実行できるSQLとして保存します。MySQLの設定を含め、[形式とデータベースへの取り込み](../../list-downloads.md)（英語）をご覧ください。
