# Review instructions

Failure in this repo means breaking the 1.0.0 public contract (the 4 Style Settings control IDs, documented `cssClasses` / task markers, Tier 1 `--scrip-*` and Tier 2 base color tokens), regressing WCAG contrast (≥4.5:1 text / ≥3:1 UI), exceeding the 160 KiB `theme.css` budget, hand-editing `theme.css`, or expanding the Style Settings panel beyond 4 controls. Treat any of those as **Important**.

- Every claim about behavior must cite an exact file path and line number.
- If a CSS/token issue is part of a pattern across light/dark or print surfaces, flag the pattern so every surface gets fixed.
- When `src/` changes, verify `/*! @settings` remains intact, zero stray source comments were added, and `theme.css` was rebuilt.
- Skip `package-lock.json`, `theme.css` minified diff noise, and anything `npm run verify` already enforces.
- Style and naming suggestions are a **Nit**. Report five of those at most.
