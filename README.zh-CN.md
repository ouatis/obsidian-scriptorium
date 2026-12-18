<div align="center">

# Scriptorium 主题

_一张安静的书桌。_

[English](./README.md) | **简体中文** | [日本語](./README.ja.md)

<a href="https://community.obsidian.md/themes/scriptorium"><img src="img/open-in-obsidian-button.svg" alt="在 Obsidian 中打开 Scriptorium" width="150"></a>

<p>
  <img src="https://img.shields.io/github/v/release/ouatis/obsidian-scriptorium?style=flat-square&label=version&color=c24e18" alt="Latest release">
  <img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Freleases.obsidian.md%2Fstats%2Ftheme&query=$.Scriptorium.download&style=flat-square&logo=obsidian&logoColor=white&label=downloads&color=6d665d&cacheSeconds=3600" alt="Gallery downloads">
  <img src="https://img.shields.io/github/license/ouatis/obsidian-scriptorium?style=flat-square&label=license&color=406e40" alt="MIT License">
  <a href="https://community.obsidian.md/themes/scriptorium"><img src="https://img.shields.io/badge/Obsidian-1.5.8%2B-6d665d?style=flat-square&logo=obsidian&logoColor=white" alt="Obsidian 1.5.8 or newer"></a>
</p>

</div>

![同一篇笔记，两种纸面——左亮右暗。](screenshot.png)

一款温暖、简洁的 Obsidian 主题，面向长文阅读与写作。

Scriptorium 让正文保持主位：柔和纸色、克制对比、安静的工作区界面、更平的标签与 callout，以及针对中英文混排调过的字体层级。

纸页、光与连接：Scriptorium 与小台灯、技能接线台、比稿（Collate）共享安静的轮廓和视觉节奏。四件产品各自独立，使用主题不需要安装任何插件。

## 安装

1. 在 Obsidian 社区主题中搜索 `Scriptorium`。
2. 点击“安装并启用”。
也可以在 Obsidian 里直接打开：[安装 Scriptorium](obsidian://show-theme?name=Scriptorium)。

手动安装：将 `theme.css` 和 `manifest.json` 放入 `.obsidian/themes/Scriptorium/`，再在“外观 -> 主题”中选择 `Scriptorium`。

## 设计

- Scriptorium 以 IBM Plex 家族排印——安装 [IBM Plex Sans SC](https://fonts.google.com/specimen/IBM+Plex+Sans+SC)（中英混排）、[IBM Plex Serif](https://fonts.google.com/specimen/IBM+Plex+Serif) 与 [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono) 即自动生效；Google Fonts 不可达时可用 [IBM Plex 官方发布包](https://github.com/IBM/plex/releases)。
- 在外观设置里选择自己的字体会领先字体栈，其后依次是 IBM Plex、系统西文字体（Segoe UI、San Francisco、Roboto）与中文回退。没装 IBM Plex 时，英文仍由西文字体排印，不会借用中文字体里的西文字形。
- 移动端装不了桌面字体，字体栈由系统字体领先，回退链保证手机上的阅读依然舒适。
- 阅读面保持轻：纹理、阴影和强调色都刻意压低。
- 导航、搜索、菜单、标签、callout 和 embed 尽量安静，让正文居中。
- 主题以单一 `theme.css` 发布，无外部依赖、无 `backdrop-filter`；CI 体积预算守住轻量，打字始终跟手。
- 主界面常用图标（快速切换、图谱、日历、白板、数据库、设置、搜索等）与 callout 图标以 Phosphor 线稿绘制；同形图标、插件图标与方向微符保持原生。
- Obsidian 分给白板卡片与分组、图谱标签与附件、彩色高亮、Mermaid 和插件文字的八种颜色，换成压低饱和度的手稿颜料；每一种在亮暗两种模式下当文字都看得清（对比度不低于 4.5:1）。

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
| 任务语法 `[!]` `[?]` `[>]` `[-]` | 语义复选框：琥珀、苔绿、铜橙、删除线淡墨，每种各有自己的字形（! ? > 与空框）——阅读与实时预览都生效 |

## 插件适配

只做结构性对齐——[Dataview](https://github.com/blacksmithgu/obsidian-dataview) 与 [Quiet Outline](https://github.com/guopenghui/obsidian-quiet-outline) 的面板与卡片继承主题的表面与边线，不重新着色、不重新排版。

## 开发

可读源码按职责拆在 `src/*.css` 模块中（由 `src/theme.css` 统一导入），所有可调项定义在 `src/tokens.css`（完整导览见 [snippet-example.css](snippet-example.css)）。代码面选择器成对书写——CodeMirror `.cm-*` 与 Prism `.token.*` 指向同一组 token；新增表面时照这个形状抄。

修改 `src/` 下文件后，运行以下脚本构建与校验：

- `npm run lint` —— 对 `src/**/*.css` 运行 stylelint
- `npm run build` —— 使用 esbuild 将 `src/theme.css` 打包压缩生成 `theme.css`
- `npm run check:css` —— 校验 `@settings` 声明保留、无多余注释、产物在 160 KiB 体积预算内，且 callout 图标保留 `forced-colors` 兜底
- `npm run audit:contrast` —— 解析亮暗两套令牌链，任一对文本/表面组合跌破 WCAG 阈值即失败

由 [@ouatis](https://github.com/ouatis/) 制作。受 [Sanctum](https://github.com/jdanielmourao/obsidian-sanctum) 与 [Baseline](https://github.com/aaaaalexis/obsidian-baseline) 启发。

## 许可证

[MIT](LICENSE)。

## 书桌系列

属于 SigiL 的**书桌系列**——遵循 [Desk over panel](https://ouatis.com/2026/11/desk-over-panel/)（英文）的克制工具群，每件只做一件事、均可独立使用。

[SIGIL](https://github.com/ouatis/hugo-theme-sigil)（极简 Hugo 主题） · [Desk Lamp](https://github.com/ouatis/obsidian-desklamp)（Obsidian 写作聚焦插件） · [Faircopy](https://github.com/ouatis/obsidian-qinggao)（Obsidian 中英文混排与输入插件） · [Collate](https://github.com/ouatis/obsidian-bigao)（Obsidian 原生分屏审校插件） · [Skill Switchboard](https://github.com/ouatis/obsidian-skill-switchboard)（Obsidian 技能维护与分发插件） · [全部项目](https://ouatis.com/projects/) · [hi@ouatis.com](mailto:hi@ouatis.com)
