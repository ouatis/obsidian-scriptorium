# AGENTS.md — Scriptorium

Obsidian 暖纸色长文本阅读与写作主题（`community.obsidian.md/themes/scriptorium`）。遵循 **Desk over panel**（https://ouatis.com/2026/11/desk-over-panel/）：正文最高层级、暖纸/深墨双表面克制配色、4 控件有立场默认、160 KiB 体积预算与 WCAG 对比度底线。

## 构建与验证

```bash
npm run verify          # 完整门禁：audit:deps → lint → build → check:css → check:readme → audit:contrast → theme.css 零漂移
npm run test:css        # Playwright 浏览器计算样式断言（亮/暗、版心、字阶、标题线、字重、降动效、打印）
npm run validate:release -- <version>  # 校验 tag / manifest / package / lockfile 版本一致
```

CI（`lint.yml`）运行 `npm run verify` 并在独立 `computed-css` job 运行 `npm run test:css`。`src/theme.css` + `src/*.css` 是唯一真源，`theme.css` 是构建产物——**不要手改 `theme.css`**，改了 `src/` 必须重新 build 否则 CI 直接红。

## 不可破坏的架构与品味边界

- **三层定制哲学**：(1) Style Settings 面板锁定 **4 个阅读控件**（`file-line-width`、`scrip-line-height-prose`、`density-modifier`、`scrip-font-heading-stack`），`src/settings.css` 顶部的 `/*! @settings` legal comment 必须保留（丢了面板即空）；(2) 按文件 `cssClasses` 辅助类（`cards` / `row-lines` / `col-lines` / `table-lines` / `row-alt` / `table-tabular` / `table-nowrap` / `table-fixed` / `table-compact` / `wide` / `plain` / `indent`[仅阅读视图]）与语义任务标记（`[!]` `[?]` `[>]` `[-]`）；(3) 其余可调项走 token 契约（导览见 `snippet-example.css`），不扩面板。
- **零注释纪律**：除 `src/settings.css` 顶部 `/*! @settings` 外，所有源码均不写注释；设计取舍写入 commit 信息。
- **双语/三语与资产**：README 三语（`en` / `README.zh-CN.md` / `README.ja.md`）同步维护；`screenshot.png` 压缩控制在 ~600 KB 内；第三方插件只做结构继承，不强行重绘。

## 设计规则与守卫（与实际渲染漂移时同次修正）

| 规则 | 含义与边界 | 守卫 |
| --- | --- | --- |
| 暖纸与深墨双表面 | 亮色 `#fcf8ef`、暗色 `#201c13`；暗色打印时 Mermaid 与代码自动切回浅色纸面。 | `audit:contrast`、`test:css` |
| 阅读版心与严格字阶 | 桌面阅读纸面随 `--file-line-width`（默认 `40em`）与 `--size-max-width-reading-paper` 联动，正文行高随 `--scrip-line-height-prose` 联动（编辑 `1.72`／阅读 `1.8`），标题严格单调递增（`h1 > h2 > h3 > h4 > body`），标题衬线栈、正文无衬线栈。 | `test:css` |
| 标题线用墨色 | 笔记标题下的线取 `--scrip-ink-strong`；一级标题（阅读视图与实时预览）下的线取 `--scrip-heading-accent`，默认 `--scrip-ink-faint`，比笔记标题的线浅一级；两条都不用强调色，`plain` 辅助类会把两条都关掉。 | `test:css` |
| 标签页字重不漂移 | 横向与堆叠标签激活/非激活均为 `500` 字重；仅侧边栏当前项（`.is-active`）按显式例外用 `500`（`--font-medium`）配左侧 2px `--color-secondary` 强调条。 | `test:css` |
| 表内数字等宽对齐 | 表格统一 `font-variant-numeric: tabular-nums`。 | `test:css` |
| 键盘焦点环与对比度 | `:focus-visible` 2px 实线强调色环；正文对比度 ≥ 4.5:1，非文本 UI/任务图标 ≥ 3:1。 | `audit:contrast`、`test:css` |
| 降动效完全收敛 | `prefers-reduced-motion: reduce` 下 `--duration-fast` / `--duration-moderate` 收敛至 `0.01ms` 并剥离几何过渡。 | `audit:contrast`、`test:css` |
| 4 控件与零漂移产物 | 锁定 4 控件、`theme.css` ≤ 160 KiB 且与 `src/` 同步、无多余注释与死 token。 | `lint`、`check:css`、`verify` |

## 1.0.0 稳定契约与发版门禁

- **公开冻结面（1.x 内不破坏，重命名/移除须至 2.0.0）**：4 个 Style Settings 控件 ID、文档化 `cssClasses` 与语义任务标记、`snippet-example.css` 的 Tier 1 `--scrip-*` token（不含内部 `--scrip-icon-*`）、Tier 2 公开基色（`--white`、`--gray-*`、`--color-accent-rgb-*` 与 8 组 `--color-<name>-rgb` 手稿色）。`minAppVersion` 保持 `1.5.8`。
- **发版与观察期**：用 `npm version 1.0.0 --no-git-tag-version`（日常用 `patch|minor`）同步 `package.json` / `package-lock.json` / `manifest.json`，跑 `npm run verify`、`npm run test:css` 与 `npm run validate:release -- <version>` 后打与 manifest 一致的 tag。为在阳历年前与 SIGIL v1.0.0 同日发布并留足 3 天缓冲，2026-12-23 显式将本次发版前静默窗压缩定为 **5 天**（SIGIL 自 `12-22` 计 6 天）；同日合入 `fix:` `59c73af`（修复 `file-line-width` 与 `scrip-line-height-prose` 在阅读视图的联动，让被 app.css 盖掉的圆角与阴影变量回到主题值、删去对比度不足的 `interactive-hover`，并补齐 `test:css` 守卫），目标同步发版日为 **`2026-12-28`**（缓冲 `2026-12-29`–`2026-12-31`）。
- **发版前冻结**：本次 `fix:` 合入后起到打 `1.0.0` tag 为止，`main` 只收 `docs:` 与 `test:` 提交，会改变 `theme.css` 产物或渲染结果的改动一律等 tag 之后。CI 若因仓库外的原因变红（新的 npm 安全公告、Actions 版本下线），用最小改动按如实类型修复（如 `chore(deps):`）；只能用 `fix:` 时重新评估观察期。发版当天（压单根前）核对本次合入之后无非 `docs:`/`test:` 提交：`git log --no-merges --format=%s 59c73af..origin/main | grep -Ev '^(docs|test)(\([^)]*\))?: '`。
