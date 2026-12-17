# AGENTS.md

给在这台机器上干活的 AI Agent(以及偶尔失忆的人类)。

## 这是什么

Scriptorium——暖纸色的 Obsidian 阅读与写作主题,已进入官方社区主题库
(community.obsidian.md/themes/scriptorium)。个人审美之作。

**定制面哲学:** 三层定制,都不改变默认渲染:
(1) Style Settings 面板只暴露 4 个阅读控件(阅读行宽、正文行高、段落间距、
标题字体栈),需安装同名社区插件;src 顶部的 `/*! @settings` 声明必须保留,
esbuild 把它当 legal comment 带进产物,丢了面板就是空的;
(2) 按文件 cssClasses 的 helper classes(cards/row-lines/col-lines/
table-lines/row-alt/table-tabular/table-nowrap/table-fixed/
table-compact)——能力藏在笔记里;(3) 其余可调项走 token 契约,
改 token 即改主题。`src/theme.css` 除那段声明外不带注释,
`snippet-example.css` 是带注释的 token 导览。新增可调项进 token,不扩面板。

**注释纪律:** 所有代码尽量不写注释;设计取舍与出处写进 commit 信息
(如 160 KiB 预算的理由在 4754a6c),不留在代码里。

## 构建与验证

```bash
npm run lint    # stylelint 检查 src/theme.css
npm run build   # esbuild 压缩 src/theme.css → theme.css(保留 /*! @settings)
npm run check:css  # 校验声明留在产物里、其余零注释、语法可解析
npm run audit:contrast  # 解析亮/暗令牌链，校验 WCAG 对比度矩阵（失败即 exit 1）
npm run test:css  # Playwright 浏览器计算样式断言（亮/暗、版心、字阶、字重、降动效、打印）
npm run verify  # 完整门禁：audit:deps → lint → build → check:css → check:readme → audit:contrast → theme.css 零漂移
npm run validate:release -- <version>  # 校验 tag / manifest / package / lockfile 版本一致
```

CI(lint.yml)跑 `npm run verify`（守住源与产物同步及对比度基线），并在独立 `computed-css` job 中运行 `npm run test:css`（Playwright 计算样式断言）。改了 src 忘了 build,CI 直接红。

## 地图

- `src/theme.css` + `src/*.css` —— **唯一事实来源**：`src/theme.css` 只保留顶部
  `/*! @settings` 声明(4 个控件)和 `@import` 顺序，样式按职责拆为
  `tokens` / `typography` / `chrome` / `callouts` / `icons` / `surfaces` / `print` / `helpers`
  8 个无注释模块（`esbuild --bundle` 打成根目录单文件 `theme.css`）。token 导览见 `snippet-example.css`。
- `theme.css` —— 构建产物,随商店分发。**不要手改**。
- `manifest.json` —— name/version/minAppVersion;version 与发布标签保持
  一致(package.json 的 version 字段是它的镜像)。
- 发版流程:用 `npm version patch --no-git-tag-version`（或 `minor`）同步 `package.json` / `package-lock.json` / `manifest.json`，运行 `npm run verify` 与 `npm run validate:release -- <version>`，提交并打与 manifest 版本一致的 tag 推送；`Release theme` 工作流会先跑只读 verify 与版本校验，通过后为 `theme.css` + `manifest.json` 生成 provenance 证明并创建 Release 挂载资产（Obsidian 审核要求）。
- `img/` —— README 引用的截图与徽章资产。

## 约定

- README 三语(en / README.zh-CN.md / README.ja.md)——改动同步三份。
- 发布 = 打标签;商店更新经由 obsidianmd/obsidian-releases。
- `screenshot.png` 保持精简(压缩后再提交,~600KB 内)。

## 设计理念（Desk over panel）

本项目遵循 **Desk over panel**（https://ouatis.com/2026/11/desk-over-panel/）设计理念：软件应像一张安静的书桌，而不是布满仪表与开关的控制台。

- **主次与静默**：正文与阅读表面永远处于最高层级，工具与界面装饰退居边缘。
- **有立场的默认品味**：Style Settings 面板只保留 4 个阅读关键控件，其余可调项走 token 契约，绝不扩充设置面板。
- **顺应母语与媒介**：为中英文混排、纸张色调与系统字体栈打磨排版层级，而非依赖厚重卡片或滤镜。
- **诚实与可逆**：用 CI 守住 160 KiB 体积预算与 WCAG 对比度底线；对第三方插件只做结构继承，不强行重绘。

具体到本主题的视觉与交互约束：

- 保持暖色纸张配色的克制。
- 表面保持干净：纹理服务于页面，而不是与正文争夺注意力。
- 优先使用排版层级，而非厚重的界面装饰。
- 自动隐藏行为保持有限、可预测，阅读时容易忽略。
- 强调色在正文尺寸的文本中承载语义时，谨慎使用。
- callout、嵌入和浮动 UI 保持同一材质语言，但不让日常操作界面看起来像层叠卡片。
- 标签保持安静：标注正文，而不与标题、链接竞争。
- 阅读舒适优先于装饰新奇。

## 设计规则与守卫（Design rules）

上述理念落为可核验的硬约束；每条规则绑定对应守卫。当本表与实际渲染不一致时，在同一次改动中修正错的那一边，防止文档与代码漂移。

| 规则 | 含义与边界 | 守卫 |
| --- | --- | --- |
| 暖纸与深墨双表面 | 亮色正文底色为暖纸 `#fcf8ef`，暗色为深墨 `#201c13`，暗色打印时 Mermaid 与代码自动切回浅色纸面。 | `audit:contrast`、`test:css` |
| 阅读版心与严格字阶 | 桌面阅读纸面受 `--size-max-width-reading-paper` 约束，正文行高 `1.8`，标题字号严格单调递增（`h1 > h2 > h3 > h4 > body`），标题走衬线栈、正文走无衬线栈。 | `test:css` |
| 常规标签页字重不漂移 | 常规横向标签页激活态与非激活态均保持 `500` 字重，靠底色与底部细线区分；仅堆叠标签（`.mod-stacked`）与文件树当前项（`.nav-file-title.is-active`）按显式例外使用 `600`。 | `test:css` |
| 表内数字等宽对齐 | 表格统一使用 `font-variant-numeric: tabular-nums`，避免数字列视觉跳动。 | `test:css` |
| 键盘焦点环与对比度 | `:focus-visible` 绘制 2px 实线强调色焦点环；亮/暗正文对比度 ≥ 4.5:1，非文本 UI 与任务图标 ≥ 3:1，暗色细线控制亮度防散光晕染。 | `audit:contrast`、`test:css` |
| 降动效完全收敛 | `prefers-reduced-motion: reduce` 下 `--duration-fast` / `--duration-moderate` 收敛至 `0.01ms`，并从状态栏与自动隐藏控件剥离几何过渡属性。 | `audit:contrast`、`test:css` |
| 4 控件与零漂移产物 | Style Settings 面板锁定 4 个阅读控件、`theme.css` 严守 160 KiB 预算且与 `src/` 同步，无多余注释与死 token。 | `lint`、`check:css`、`verify` |
