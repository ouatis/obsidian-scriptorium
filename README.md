<div align="center">

# Scriptorium

_A quiet desk for long thoughts._

[Chinese](./README.zh-CN.md) | [Japanese](./README.ja.md)

<a href="https://community.obsidian.md/themes/scriptorium"><img src="img/open-in-obsidian-button.svg" alt="Open Scriptorium in Obsidian" width="150"></a>

<p>
  <img src="https://img.shields.io/github/v/release/ouatis/obsidian-scriptorium?style=flat-square&label=version&color=c24e18" alt="Latest release">
  <img src="https://img.shields.io/github/downloads/ouatis/obsidian-scriptorium/total?style=flat-square&logo=obsidian&logoColor=white&label=downloads&color=6d665d" alt="Downloads">
  <img src="https://img.shields.io/github/license/ouatis/obsidian-scriptorium?style=flat-square&label=license&color=406e40" alt="MIT License">
</p>

</div>

![One note, two modes — light on the left, dark on the right.](screenshot.png)

A warm, minimal Obsidian theme for long-form reading and writing.

Scriptorium keeps the writing surface primary: soft paper tones, restrained contrast, quiet workspace chrome, flatter tags and callouts, and typography tuned for mixed CJK and Latin notes.

Paper, light and connections: Scriptorium shares quiet shapes and a visual rhythm with Desk Lamp, Skill Switchboard and Collate. Each product works independently; the theme does not require any of the plugins.

## Install

1. Search for `Scriptorium` in Obsidian Community Themes.
2. Click **Install and use**.

Manual install: copy `theme.css` and `manifest.json` into `.obsidian/themes/Scriptorium/`, then select `Scriptorium` in Appearance -> Themes.

## Design

- Scriptorium is drawn in the IBM Plex family — install [IBM Plex Sans](https://fonts.google.com/specimen/IBM+Plex+Sans), [IBM Plex Serif](https://fonts.google.com/specimen/IBM+Plex+Serif) and [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono) (or the [full IBM Plex release](https://github.com/IBM/plex/releases)) and they apply automatically.
- Set a different font in Appearance and your choice leads the stack; IBM Plex and the CJK fallbacks follow.
- On mobile, installed fonts don't travel — the system fonts lead the stack and the reading stays comfortable on them.
- Document surfaces stay light: texture, shadow, and accent color are deliberately restrained.
- Navigation, search, menus, tags, callouts, and embeds stay quiet so prose remains central.
- The theme ships as a single `theme.css` with no external dependencies and no `backdrop-filter`; a CI size budget keeps it lean, so typing stays instant.
- Interface chrome icons (quick switcher, graph, calendar, canvas, database, settings, search and more) and callout icons are drawn in the Phosphor line language; same-shape icons, plugin icons and directional glyphs stay native.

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
| `indent` | Book-style first-line indentation (`2em`) with tighter paragraph spacing for long-form CJK prose |
| `[!]` `[?]` `[>]` `[-]` in tasks | Semantic task markers: amber, green, copper, and struck-muted chips, each with its own glyph (! ? > and an empty box) — in reading and live preview |

## Removed variables

Twenty-one custom properties were declared but read by nothing — not by this theme, not by Obsidian 1.15.1 — so they were removed on 2026-11-20. A snippet that sets one of them has had no visible effect for a long time; the only change is that the name is gone. They are listed by family so old snippets are easy to check:

| Family | Removed |
| --- | --- |
| Link tones | `--text-link`, `--text-link-hover`, `--text-link-active`, `--text-link-subtle` |
| Secondary surfaces | `--secondary-bg-light`, `--secondary-bg-medium`, `--secondary-bg-strong` |
| Menu text | `--menu-text-color`, `--menu-text-color-hover`, `--menu-background-hover` |
| Mark tones | `--text-mark`, `--text-mark-subtle`, `--text-mark-strong` |
| Inverse surface | `--background-inverse` |
| Search clear button | `--search-clear-button-color-hover` |
| Title rule | `--title-rule-color` |
| Scrollbar | `--scrollbar-size` |
| Table header | `--table-header-bg` |
| Link hover alias | `--text-a-hover` |
| Highlight background | `--text-highlight-bg-active` |
| Highlight ink | `--highlight-color` |

The mark tones were aliases of tokens that remain: `--highlight`, `--highlight-subtle`, and `--highlight-strong` still carry the highlighted-text colours, and `--text-highlight-bg` still carries the background.

### Removed 2026-11-29

Nine more properties were removed on 2026-11-29: this theme has no `var()` reference to them, and Obsidian 1.15.1 neither declares nor reads them. The members of the same ramps that Obsidian does read (`--color-accent-1`, `--color-accent-2`, `--color-secondary-2` to `--color-secondary-4`) stay.

| Family | Removed |
| --- | --- |
| Accent ramp | `--color-accent-3`, `--color-accent-4` |
| Accent dark ramp | `--color-accent-dark-1`, `--color-accent-dark-2`, `--color-accent-dark-3` |
| Secondary ramp | `--color-secondary-1` |
| Secondary dark ramp | `--color-secondary-dark-1`, `--color-secondary-dark-2`, `--color-secondary-dark-3` |

## Plugin support

Structural styling only — panes and cards from [Dataview](https://github.com/blacksmithgu/obsidian-dataview) and [Quiet Outline](https://github.com/guopenghui/obsidian-quiet-outline) inherit the theme's surfaces and borders. No plugin is re-colored or re-laid-out.

## Development

The readable source lives in `src/theme.css`, with all adjustable tokens hanging off the contract at the top of the file (and documented in [snippet-example.css](snippet-example.css)). Code-face selectors are written as pairs — CodeMirror `.cm-*` and Prism `.token.*` over the same tokens; copy that shape when adding a surface.

After editing `src/theme.css`, run the verification and build scripts:

- `npm run lint` — runs stylelint against `src/theme.css`
- `npm run build` — minifies `src/theme.css` into `theme.css` with esbuild
- `npm run check:css` — verifies the `@settings` block stays intact, no stray comments remain, and `theme.css` stays under the 160 KiB budget
- `npm run audit:contrast` — resolves both light/dark token chains and fails if any text/surface pair drops below WCAG thresholds

Created by [@ouatis](https://github.com/ouatis/). Inspired by [Sanctum](https://github.com/jdanielmourao/obsidian-sanctum) and [Baseline](https://github.com/aaaaalexis/obsidian-baseline).
