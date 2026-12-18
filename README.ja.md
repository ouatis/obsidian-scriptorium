<div align="center">

# Scriptorium

_長い思考のための、静かな机。_

[English](./README.md) | [简体中文](./README.zh-CN.md) | **日本語**

<a href="https://community.obsidian.md/themes/scriptorium"><img src="img/open-in-obsidian-button.svg" alt="Obsidian で Scriptorium を開く" width="150"></a>

<p>
  <img src="https://img.shields.io/github/v/release/ouatis/obsidian-scriptorium?style=flat-square&label=version&color=c24e18" alt="Latest release">
  <img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Freleases.obsidian.md%2Fstats%2Ftheme&query=$.Scriptorium.download&style=flat-square&logo=obsidian&logoColor=white&label=downloads&color=6d665d&cacheSeconds=3600" alt="Gallery downloads">
  <img src="https://img.shields.io/github/license/ouatis/obsidian-scriptorium?style=flat-square&label=license&color=406e40" alt="MIT License">
  <a href="https://community.obsidian.md/themes/scriptorium"><img src="https://img.shields.io/badge/Obsidian-1.5.8%2B-6d665d?style=flat-square&logo=obsidian&logoColor=white" alt="Obsidian 1.5.8 or newer"></a>
</p>

</div>

![同じノートが二つの紙に——左はライト、右はダーク。](screenshot.png)

長文の読書と執筆のための、温かくミニマルな Obsidian テーマです。

Scriptorium は本文を主役に保ちます。やわらかな紙の色、抑えたコントラスト、静かなワークスペースのクローム、よりフラットなタグと callout、そして CJK とラテン文字の混在ノートに合わせたタイポグラフィを備えています。

紙、光、つながり。Scriptorium は Desk Lamp、Skill Switchboard、Collate と静かな輪郭と視覚リズムを共有します。各製品は独立して動作し、テーマを使うためにプラグインを導入する必要はありません。

## インストール

1. Obsidian の Community Themes で `Scriptorium` を検索します。
2. **Install and use** をクリックします。
直接開く場合は [Obsidian で開く](obsidian://show-theme?name=Scriptorium)。

手動インストール: `theme.css` と `manifest.json` を `.obsidian/themes/Scriptorium/` にコピーし、Appearance -> Themes で `Scriptorium` を選択します。

## 設計

- Scriptorium は IBM Plex ファミリーで組まれています。[IBM Plex Sans JP](https://fonts.google.com/specimen/IBM+Plex+Sans+JP)、[IBM Plex Serif](https://fonts.google.com/specimen/IBM+Plex+Serif)、[IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono) を導入すると自動で適用されます（Google Fonts が利用できない場合は [IBM Plex 公式リリース](https://github.com/IBM/plex/releases)）。
- 外観設定で別のフォントを選ぶとそのフォントが優先され、IBM Plex、システムの欧文フォント（Segoe UI、San Francisco、Roboto）、CJK フォールバックの順に続きます。IBM Plex がなくても、英文は CJK フォントの欧文グリフではなく欧文フォントで組まれます。
- モバイルではデスクトップで導入したフォントは使えません。システムフォントがスタックの先頭になり、フォールバックが読み心地を保ちます。
- ドキュメント面は軽く保つ: 画像的な質感、影、アクセント色は意図的に抑えています。
- ナビゲーション、検索、メニュー、タグ、callout、embed は静かに保ち、本文を中央に置きます。
- テーマは単一の `theme.css` として配布され、外部依存も `backdrop-filter` もありません。CI のサイズ予算が軽量さを守り、タイピングは常に機敏です。
- クイックスイッチャー、グラフ、カレンダー、キャンバス、データベース、設定、検索などのインターフェースアイコンと callout アイコンは Phosphor の線言語で描きます。同形のアイコン、プラグインのアイコン、方向記号はネイティブのままです。
- キャンバスのカードとグループ、グラフのタグと添付ファイル、カラーハイライト、Mermaid、プラグインの文字に Obsidian が割り当てる 8 色を、彩度を抑えた写本の顔料に置き換えています。どの色もライトとダークの両方で文字として読めます（コントラスト比 4.5:1 以上）。

| ライトの読書 | ダークの読書 |
| --- | --- |
| ![ライトモードの読書ビュー: 暖かい色のキャンバスに浮かぶ角丸の紙カード。ノートタイトル、引用ブロック、チェック済みタスク、潮汐表を含む。](img/light-window.png) | ![ダークモードの読書ビュー: 同じ紙カードが暗いキャンバスに。タイトル、引用ブロック、チェック済みタスク、潮汐表も同じ。](img/dark-window.png) |

![同じノート、二つのデバイス——左はスマホ、右はデスクトップ。](img/promo-merged.png)

## カスタマイズ

2 つの opt-in 面と小さな設定パネルがあります。使わなければ表示はバイト単位で同一です。任意の [Style Settings](https://github.com/mgmeyers/obsidian-style-settings) プラグインを導入すると、4 つの読書コントロール（読書行幅、本文の行高、段落間隔、見出し書体）が並びます。ほかの調整は token 契約にあり、安全な上書き層とパレットランプの注釈付きガイドは [snippet-example.css](snippet-example.css) を参照してください。

ファイル単位のヘルパークラスは `cssClasses` frontmatter に書き、自由に組み合わせられます：

| クラス | 効果 |
| --- | --- |
| `cards` | Dataview の表をカードグリッドに（`cards-cols-1/3/4` で列数固定） |
| `row-lines` / `col-lines` / `table-lines` | セルの罫線：行・列・全グリッド |
| `row-alt` | 表の行の縞模様 |
| `table-tabular` | 数値列に tabular 数字 |
| `table-nowrap` | セル内で折り返さない |
| `table-fixed` | 列幅を均等に |
| `table-compact` | 小さく引き締めた表 |
| `wide` | ページと行幅を広げる——横長の表・図・長いコード向け |
| `plain` | 紙の枠、影、見出し下のエディトリアル罫線を外す |
| `indent` | 長文・書籍風の段落頭 2 字下げ（`2em`）と引き締めた段落間余白（見出し直後や引用内は除外、閲覧ビューのみ） |
| タスクの `[!]` `[?]` `[>]` `[-]` | セマンティックチェックボックス：琥珀、緑、銅、打ち消し。それぞれ固有の字形（! ? > と空枠）付き——読書とライブプレビュー両方 |

## プラグイン対応

構造的な揃えのみ——[Dataview](https://github.com/blacksmithgu/obsidian-dataview) と [Quiet Outline](https://github.com/guopenghui/obsidian-quiet-outline) のペインとカードはテーマの面と罫線を引き継ぎます。再配色も再レイアウトもしません。

## 開発

可読ソースは役割別の `src/*.css` モジュールに分かれており（`src/theme.css` から一括インポート）、調整可能なトークンは `src/tokens.css` にまとめています（注釈付きツアーは [snippet-example.css](snippet-example.css) を参照）。コード面のセレクタはペアで書きます——CodeMirror `.cm-*` と Prism `.token.*` が同じトークンを指す形です。面を追加するときはこの形をどうぞ。

`src/` 配下を編集した後は、次の検証・ビルドスクリプトを実行してください：

- `npm run lint` —— `src/**/*.css` に stylelint を実行
- `npm run build` —— esbuild で `src/theme.css` をバンドル・圧縮し `theme.css` を生成
- `npm run check:css` —— `@settings` 宣言の維持、余分なコメントがないこと、160 KiB 予算内であること、callout アイコンに `forced-colors` のフォールバックが残っていることを検証
- `npm run audit:contrast` —— ライト/ダーク両チェーンを解決し、WCAG しきい値を下回る組み合わせがあれば失敗

Created by [@ouatis](https://github.com/ouatis/). Inspired by [Sanctum](https://github.com/jdanielmourao/obsidian-sanctum) and [Baseline](https://github.com/aaaaalexis/obsidian-baseline).

## ライセンス

[MIT](LICENSE)。

## デスクシリーズ

SigiL の**デスクシリーズ**の一部です。[Desk over panel](https://ouatis.com/2026/11/desk-over-panel/)（英語）の設計思想に沿い、いずれも単体で動作します。

[SIGIL](https://github.com/ouatis/hugo-theme-sigil)（ミニマルな Hugo テーマ） · [Desk Lamp](https://github.com/ouatis/obsidian-desklamp)（Obsidian 執筆フォーカスプラグイン） · [Faircopy](https://github.com/ouatis/obsidian-qinggao)（Obsidian 日中英混植整形・入力プラグイン） · [Collate](https://github.com/ouatis/obsidian-bigao)（Obsidian 分割校正プラグイン） · [Skill Switchboard](https://github.com/ouatis/obsidian-skill-switchboard)（Obsidian スキル管理・配布プラグイン） · [プロジェクト一覧](https://ouatis.com/ja/projects/) · [hi@ouatis.com](mailto:hi@ouatis.com)
