<div align="center">

# Scriptorium

_長い思考のための、静かな机。_

[English](./README.md) | [简体中文](./README.zh-CN.md) | **日本語**

<a href="https://community.obsidian.md/themes/scriptorium"><img src="img/open-in-obsidian-button.svg" alt="Obsidian で Scriptorium を開く" width="150"></a>

<p>
  <img src="https://img.shields.io/github/v/release/ouatis/obsidian-scriptorium?style=flat-square&label=version&color=ad3e32" alt="Latest release">
  <img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Freleases.obsidian.md%2Fstats%2Ftheme&query=$.Scriptorium.download&style=flat-square&logo=obsidian&logoColor=white&label=downloads&color=6d665d&cacheSeconds=3600" alt="Gallery downloads">
  <img src="https://img.shields.io/github/license/ouatis/obsidian-scriptorium?style=flat-square&label=license&color=2f6754" alt="MIT License">
  <a href="https://community.obsidian.md/themes/scriptorium"><img src="https://img.shields.io/badge/Obsidian-1.5.8%2B-6d665d?style=flat-square&logo=obsidian&logoColor=white" alt="Obsidian 1.5.8 or newer"></a>
</p>

</div>

![同じノートが二つの紙に——左はライト、右はダーク。](screenshot.png)

長文の読書と執筆のための、温かくミニマルな Obsidian テーマです。

Scriptorium は本文を主役に保ちます。やわらかな紙の色、抑えたコントラスト、静かなワークスペースのクローム、枠を抑えたタグや埋め込み、そして CJK とラテン文字の混在ノートに合わせたタイポグラフィを備えています。

## インストール

1. Obsidian の Community Themes で `Scriptorium` を検索します。
2. **Install and use** をクリックします。
直接開く場合は [Obsidian で開く](obsidian://show-theme?name=Scriptorium)。

手動インストール: `theme.css` と `manifest.json` を `.obsidian/themes/Scriptorium/` にコピーし、Appearance -> Themes で `Scriptorium` を選択します。

## 設計

- **温かい紙と三墨**: [SIGIL](https://github.com/ouatis/hugo-theme-sigil) と色の役割を共有——朱（vermilion）をリンクやフォーカスなどの操作に、墨緑（ink-green）をナビゲーション・引用罫線・表見出し罫線・タグに、琥珀（amber）をハイライトに割り当てています。
- **IBM Plex と和欧混植**: [IBM Plex Sans JP](https://fonts.google.com/specimen/IBM+Plex+Sans+JP)、[IBM Plex Serif](https://fonts.google.com/specimen/IBM+Plex+Serif)、[IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono)（または [IBM Plex 公式リリース](https://github.com/IBM/plex/releases)）を導入すると自動適用。外観設定のフォントが常に優先され、未導入時やモバイルでもシステム欧文フォントが CJK より先に当たり、英文の視認性を保ちます。
- **パネルより机**: ナビゲーション、プロパティ、埋め込み、引用、callout、表の枠線と影を抑え、本文を中央に置きます。
- **写本顔料と Phosphor アイコン**: Obsidian 標準の 8 色を低彩度の写本顔料へ調色（ライト・ダークとも文字コントラスト 4.5:1 以上）し、UI と callout のアイコンを Phosphor の線言語で統一しています。
- **単一の軽量スタイルシート**: 外部依存も `backdrop-filter` もない単一 `theme.css` で配布し、CI の 160 KiB 予算が軽快な入力を守ります。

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
| タスクの `[!]` `[?]` `[>]` `[-]` | セマンティックチェックボックス：琥珀、墨緑、朱、打ち消し。それぞれ固有の字形（! ? > と空枠）付き——読書とライブプレビュー両方 |

## プラグイン対応

構造的な揃えのみ——[Dataview](https://github.com/blacksmithgu/obsidian-dataview) と [Quiet Outline](https://github.com/guopenghui/obsidian-quiet-outline) のペインとカードはテーマの面と罫線を引き継ぎます。再配色も再レイアウトもしません。

## 開発

可読ソースは役割別の `src/*.css` に分割され（`src/theme.css` から一括インポート）、調整可能なトークンは `src/tokens.css` に集約しています。`src/` を編集したら `npm run verify`（stylelint、esbuild による `theme.css` 生成、コメント/サイズ/README 検証、WCAG コントラスト監査、生成物差分確認）と `npm run test:css`（Playwright の計算スタイル検証）を実行してください。

Created by [@ouatis](https://github.com/ouatis/). Inspired by [Sanctum](https://github.com/jdanielmourao/obsidian-sanctum) and [Baseline](https://github.com/aaaaalexis/obsidian-baseline).

## ライセンス

[MIT](LICENSE)。

## デスクシリーズ

SigiL の**デスクシリーズ**の一部です。[Desk over panel](https://ouatis.com/2026/11/desk-over-panel/)（英語）の設計思想に沿い、いずれも単体で動作します。

[SIGIL](https://github.com/ouatis/hugo-theme-sigil)（ミニマルな Hugo テーマ） · [Desk Lamp](https://github.com/ouatis/obsidian-desklamp)（Obsidian 執筆フォーカスプラグイン） · [Faircopy](https://github.com/ouatis/obsidian-qinggao)（Obsidian 日中英混植整形・入力プラグイン） · [Collate](https://github.com/ouatis/obsidian-bigao)（Obsidian 分割校正プラグイン） · [Skill Switchboard](https://github.com/ouatis/obsidian-skill-switchboard)（Obsidian スキル管理・配布プラグイン） · [プロジェクト一覧](https://ouatis.com/ja/projects/) · [hi@ouatis.com](mailto:hi@ouatis.com)
