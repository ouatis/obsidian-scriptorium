<div align="center">

# Scriptorium

_A quiet desk for long thoughts._

**English** | [简体中文](./README.zh-CN.md) | [日本語](./README.ja.md)

<a href="https://community.obsidian.md/themes/scriptorium"><img src="img/open-in-obsidian-button.svg" alt="Open Scriptorium in Obsidian" width="150"></a>

<p>
  <img src="https://img.shields.io/github/v/release/ouatis/obsidian-scriptorium?style=flat-square&label=version&color=ad3e32" alt="Latest release">
  <img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Freleases.obsidian.md%2Fstats%2Ftheme&query=$.Scriptorium.download&style=flat-square&logo=obsidian&logoColor=white&label=downloads&color=6d665d&cacheSeconds=3600" alt="Gallery downloads">
  <img src="https://img.shields.io/github/license/ouatis/obsidian-scriptorium?style=flat-square&label=license&color=2f6754" alt="MIT License">
  <a href="https://community.obsidian.md/themes/scriptorium"><img src="https://img.shields.io/badge/Obsidian-1.5.8%2B-6d665d?style=flat-square&logo=obsidian&logoColor=white" alt="Obsidian 1.5.8 or newer"></a>
</p>

</div>

![One note, two modes — light on the left, dark on the right.](screenshot.png)

A warm, minimal Obsidian theme for long-form reading and writing.

Scriptorium keeps the writing surface primary: soft paper tones, restrained contrast, quiet workspace chrome, borderless tags and embeds, and typography tuned for mixed CJK and Latin notes.

## Install

1. Search for `Scriptorium` in Obsidian Community Themes.
2. Click **Install and use**.
Or [open it in Obsidian](obsidian://show-theme?name=Scriptorium).

Manual install: copy `theme.css` and `manifest.json` into `.obsidian/themes/Scriptorium/`, then select `Scriptorium` in Appearance -> Themes.

## Design

- **Three inks on warm paper**: shares [SIGIL](https://github.com/ouatis/hugo-theme-sigil)'s palette roles — vermilion for interactive links and focus, ink-green for navigation, quote rules, table headers and tags, and amber for highlights.
- **IBM Plex & CJK/Latin pairing**: install [IBM Plex Sans](https://fonts.google.com/specimen/IBM+Plex+Sans), [IBM Plex Serif](https://fonts.google.com/specimen/IBM+Plex+Serif) and [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono) (or the [full IBM Plex release](https://github.com/IBM/plex/releases)) and they apply automatically. Custom Appearance fonts still lead the stack; without IBM Plex or on mobile, system Latin fonts precede CJK fallbacks so English stays crisp.
- **Desk over panel**: navigation, properties, embeds, quotes, callouts and tables stay light and border-restrained so prose remains central.
- **Manuscript pigments & Phosphor icons**: Obsidian's eight palette colours are re-mixed as muted manuscript pigments (≥ 4.5:1 as text in both modes), paired with Phosphor line-art chrome and callout icons.
- **Single lean stylesheet**: ships as one `theme.css` with no external dependencies, no `backdrop-filter`, and a CI 160 KiB size budget so typing stays instant.

| Light reading | Dark reading |
| --- | --- |
| ![Light mode reading view: a rounded paper card on a warm canvas, holding the note title, a quote block, a checked task and a tide table.](img/light-window.png) | ![Dark mode reading view: the same paper card on a dark canvas, with the same title, quote block, checked task and tide table.](img/dark-window.png) |

![One note, two devices — a phone on the left, a desktop window on the right.](img/promo-merged.png)

## Customization

Two opt-in surfaces and a small settings panel — notes render identically without them. With the optional [Style Settings](https://github.com/mgmeyers/obsidian-style-settings) plugin installed, four reading-critical controls appear: reading line width, prose line height, paragraph spacing, and the heading typeface. Everything else adjustable lives in the token contract; [snippet-example.css](snippet-example.css) is the annotated tour of safe override tiers and palette ramps.

Per-file helper classes go in the `cssClasses` frontmatter key and compose:

| Class | Effect |
| --- | --- |
| `cards` | Dataview tables become card grids (`cards-cols-1/3/4` fixes columns) |
| `row-lines` / `col-lines` / `table-lines` | Cell borders: rows, columns, full grid |
| `row-alt` | Striped table rows |
| `table-tabular` | Tabular figures for numeric columns |
| `table-nowrap` | No wrapping in cells |
| `table-fixed` | Equalized column widths |
| `table-compact` | Smaller, tighter tables |
| `wide` | Wider page and line measure — for wide tables, diagrams, and long code |
| `plain` | Drops the paper frame, its shadow, and the editorial rules under titles |
| `indent` | Book-style first-line indentation (`2em`) with tighter paragraph spacing for long-form CJK prose (reading view only) |
| `[!]` `[?]` `[>]` `[-]` in tasks | Semantic task markers: amber, ink-green, vermilion, and struck-muted chips, each with its own glyph (! ? > and an empty box) — in reading and live preview |

## Plugin support

Structural styling only — panes and cards from [Dataview](https://github.com/blacksmithgu/obsidian-dataview) and [Quiet Outline](https://github.com/guopenghui/obsidian-quiet-outline) inherit the theme's surfaces and borders. No plugin is re-colored or re-laid-out.

## Development

Source lives in modular `src/*.css` files (imported by `src/theme.css`), with all adjustable tokens in `src/tokens.css`. After editing `src/`, run `npm run verify` (lint, esbuild bundle to `theme.css`, comment/size/README checks, WCAG contrast audit, and clean-build diff) and `npm run test:css` (Playwright computed-style assertions).

Created by [@ouatis](https://github.com/ouatis/). Inspired by [Sanctum](https://github.com/jdanielmourao/obsidian-sanctum) and [Baseline](https://github.com/aaaaalexis/obsidian-baseline).

## License

[MIT](LICENSE).

## Desk Series

Part of SigiL's **Desk Series** — quiet instruments built under [Desk over panel](https://ouatis.com/2026/11/desk-over-panel/). Each tool does one job and works independently.

[SIGIL](https://github.com/ouatis/hugo-theme-sigil) (Minimal Hugo theme) · [Desk Lamp](https://github.com/ouatis/obsidian-desklamp) (Obsidian focus-mode plugin) · [Faircopy](https://github.com/ouatis/obsidian-qinggao) (Obsidian CJK Markdown formatting plugin) · [Collate](https://github.com/ouatis/obsidian-bigao) (Obsidian split-view proofreading plugin) · [Skill Switchboard](https://github.com/ouatis/obsidian-skill-switchboard) (Obsidian Agent Skills sync plugin) · [All projects](https://ouatis.com/en/projects/) · [hi@ouatis.com](mailto:hi@ouatis.com)
