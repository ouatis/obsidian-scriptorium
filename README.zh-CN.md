<div align="center">

# Scriptorium 主题

_一张安静的书桌。_

[English](./README.md) | **简体中文** | [日本語](./README.ja.md)

<a href="https://community.obsidian.md/themes/scriptorium"><img src="img/open-in-obsidian-button.svg" alt="在 Obsidian 中打开 Scriptorium" width="150"></a>

<p>
  <img src="https://img.shields.io/github/v/release/ouatis/obsidian-scriptorium?style=flat-square&label=version&color=ad3e32" alt="Latest release">
  <img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Freleases.obsidian.md%2Fstats%2Ftheme&query=$.Scriptorium.download&style=flat-square&logo=obsidian&logoColor=white&label=downloads&color=6d665d&cacheSeconds=3600" alt="Gallery downloads">
  <img src="https://img.shields.io/github/license/ouatis/obsidian-scriptorium?style=flat-square&label=license&color=2f6754" alt="MIT License">
  <a href="https://community.obsidian.md/themes/scriptorium"><img src="https://img.shields.io/badge/Obsidian-1.5.8%2B-6d665d?style=flat-square&logo=obsidian&logoColor=white" alt="Obsidian 1.5.8 or newer"></a>
</p>

</div>

![同一篇笔记，两种纸面——左亮右暗。](screenshot.png)

一款温暖、简洁的 Obsidian 主题，面向长文阅读与写作。

Scriptorium 让正文保持主位：柔和纸色、克制对比、安静的工作区界面、去框化的标签与内嵌，以及针对中英文混排调过的字体层级。

## 安装

1. 在 Obsidian 社区主题中搜索 `Scriptorium`。
2. 点击“安装并启用”。
也可以在 Obsidian 里直接打开：[安装 Scriptorium](obsidian://show-theme?name=Scriptorium)。

手动安装：将 `theme.css` 和 `manifest.json` 放入 `.obsidian/themes/Scriptorium/`，再在“外观 -> 主题”中选择 `Scriptorium`。

## 设计

- **暖纸三墨**：与 [SIGIL](https://github.com/ouatis/hugo-theme-sigil) 共享色彩分工——朱砂负责交互、链接与焦点，青墨绿负责导航定位、引文细线、表头底线与标签，琥珀用于文本高亮。
- **IBM Plex 与中英混排**：安装 [IBM Plex Sans SC](https://fonts.google.com/specimen/IBM+Plex+Sans+SC)、[IBM Plex Serif](https://fonts.google.com/specimen/IBM+Plex+Serif) 与 [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono)（或 [IBM Plex 官方发布包](https://github.com/IBM/plex/releases)）即自动生效。外观自选字体始终领先；未装桌面字体或移动端时，系统西文字体先于中文回退，英文不借用中文字形。
- **书桌高于面板**：导航、属性栏、内嵌、引用、callout 与表格均克制画框与阴影，让正文稳居视觉中心。
- **手稿颜料与 Phosphor 图标**：Obsidian 原生八色重调为低饱和手稿颜料（亮暗作文字均 ≥ 4.5:1），界面与 callout 图标统一采用 Phosphor 线稿语言。
- **单一轻量产物**：仅发布一个 `theme.css`，无外部依赖、无 `backdrop-filter`，由 CI 160 KiB 体积预算守住打字跟手。

| 亮色阅读 | 暗色阅读 |
| --- | --- |
| ![亮色阅读视图：暖色画布上托着一张圆角纸卡，含笔记标题、引文块、已勾选任务与潮汐表格。](img/light-window.png) | ![暗色阅读视图：同一张纸卡落在暗色画布上，标题、引文块、已勾选任务与潮汐表格一致。](img/dark-window.png) |

![同一篇笔记，两种设备——左手机，右桌面。](img/promo-merged.png)

## 定制

两个 opt-in 入口和一个小设置面板；不用时渲染逐字节一致。安装可选的 [Style Settings](https://github.com/mgmeyers/obsidian-style-settings) 插件后，面板会暴露 4 个阅读控件：阅读行宽、正文行高、段落间距、标题字体栈。其余可调项都在 token 契约里，安全覆盖层级与色阶斜坡的带注释导览见 [snippet-example.css](snippet-example.css)。

按文件的 helper classes 写进 `cssClasses` frontmatter，可自由组合：

| 类名 | 效果 |
| --- | --- |
| `cards` | Dataview 表格变卡片网格（`cards-cols-1/3/4` 固定列数） |
| `row-lines` / `col-lines` / `table-lines` | 单元格边线：行、列、全网格 |
| `row-alt` | 表格隔行条纹 |
| `table-tabular` | 数字列用等宽数字 |
| `table-nowrap` | 单元格不换行 |
| `table-fixed` | 等宽列 |
| `table-compact` | 更小更紧的表格 |
| `wide` | 更宽的页面与行宽——给宽表、图表和长代码用 |
| `plain` | 去掉纸张边框、投影与标题下的编辑线 |
| `indent` | 中文长文书稿式首行缩进（`2em`）并收紧段距，标题与引用后首段不缩进（仅阅读视图） |
| 任务语法 `[!]` `[?]` `[>]` `[-]` | 语义复选框：琥珀、青墨绿、朱砂、删除线淡墨，每种各有自己的字形（! ? > 与空框）——阅读与实时预览都生效 |

## 插件适配

只做结构性对齐——[Dataview](https://github.com/blacksmithgu/obsidian-dataview) 与 [Quiet Outline](https://github.com/guopenghui/obsidian-quiet-outline) 的面板与卡片继承主题的表面与边线，不重新着色、不重新排版。

## 开发

源码按职责拆在 `src/*.css`（由 `src/theme.css` 统一导入），可调令牌集中在 `src/tokens.css`。修改 `src/` 后运行 `npm run verify`（stylelint、esbuild 打包 `theme.css`、注释/体积/README 校验、WCAG 对比度审计与产物一致性检查）与 `npm run test:css`（Playwright 计算样式断言）。

由 [@ouatis](https://github.com/ouatis/) 制作。受 [Sanctum](https://github.com/jdanielmourao/obsidian-sanctum) 与 [Baseline](https://github.com/aaaaalexis/obsidian-baseline) 启发。

## 许可证

[MIT](LICENSE)。

## 书桌系列

属于 SigiL 的**书桌系列**——遵循 [Desk over panel](https://ouatis.com/2026/11/desk-over-panel/)（英文）的克制工具群，每件只做一件事、均可独立使用。

[SIGIL](https://github.com/ouatis/hugo-theme-sigil)（极简 Hugo 主题） · [Desk Lamp](https://github.com/ouatis/obsidian-desklamp)（Obsidian 写作聚焦插件） · [Faircopy](https://github.com/ouatis/obsidian-qinggao)（Obsidian 中英文混排与输入插件） · [Collate](https://github.com/ouatis/obsidian-bigao)（Obsidian 原生分屏审校插件） · [Skill Switchboard](https://github.com/ouatis/obsidian-skill-switchboard)（Obsidian 技能维护与分发插件） · [全部项目](https://ouatis.com/projects/) · [hi@ouatis.com](mailto:hi@ouatis.com)
