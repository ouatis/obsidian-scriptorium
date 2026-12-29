# Contributing to Scriptorium

Issues and pull requests are welcome in English or Simplified Chinese.

Scriptorium follows **Desk over panel**: warm paper and dark ink surfaces, three-ink role discipline, four Style Settings controls, zero external requests, and a single lean `theme.css` within the 160 KiB CI budget. Before proposing new settings or palette roles, open an issue to discuss scope.

## Reporting issues

Include your Obsidian version, operating system, light/dark mode, active snippets or conflicting plugins, and a screenshot of the visual issue. For security concerns, see [SECURITY.md](./SECURITY.md).

## Development setup

Requires Node.js 22+.

```bash
npm ci
npm run verify
npm run test:css
```

Edit modular CSS under `src/` (never hand-edit the bundled `theme.css`). `npm run verify` runs dependency audit, Stylelint, esbuild bundling, CSS/token/README checks, and WCAG + APCA contrast gates; `npm run test:css` runs Playwright computed-style assertions.

## Boundaries and review expectations

- Read [AGENTS.md](./AGENTS.md) and [REVIEW.md](./REVIEW.md) before modifying tokens, typography, or layout rules.
- Preserve the `1.x` frozen public surface (the 4 Style Settings control IDs, documented `cssClasses` and task markers, Tier 1/2 tokens in `snippet-example.css`, and `minAppVersion: 1.5.8`).
- Keep `README.md`, `README.zh-CN.md`, and `README.ja.md` in sync when changing documented behavior.

## License

Contributions are licensed under the MIT License (see [LICENSE](./LICENSE)).
