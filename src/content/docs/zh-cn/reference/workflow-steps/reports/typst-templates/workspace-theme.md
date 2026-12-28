---
title: The Workspace Theme
description: 设置工作区中每个使用主题的 Typst 报表模板共用的徽标、公司名称、颜色、字体、纸张大小、页边距和页脚，以及模板如何读取它们。
sidebar:
  order: 6
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/typst-templates/workspace-theme.md
---

工作区主题是报表仓库中的一个文件 `_theme/theme.json`。每个以 `#show: themed` 开头的模板都从中获取页眉、页脚、字体、纸张和页边距，因此更改会在每份此类报表下次渲染时生效。除**标签**和**来自此步骤的数据**（它们自行设置页面）外，每个起始模板都是这样做的。

通过模板编辑器中的**工作区主题**打开它。**工作区报表主题**窗口左侧显示字段，右侧是**示例页**。*Used by 4 templates. They pick up changes on their next render.* 统计的是包含 `main.typ` 的模板文件夹，无论是否使用 `themed`。在**显示时使用**下选择**内置示例**或某个文件夹（如 *statement (with no data)*），即可在您自己的模板上查看主题。

## 字段

| 分组 | 字段 | `theme.json` 键 | 默认 |
|---|---|---|---|
| **品牌** | **徽标** | `logo` | 无。`_theme` 文件夹中图像的文件名。 |
| **品牌** | **公司名称** | `company` | 空。显示在页眉右侧。 |
| **颜色** | **主色** | `primary` | `#1f4e79`。标题和公司名称。 |
| **颜色** | **强调色** | `accent` | `#c55a11`。用于模板绘制的线条和高亮。 |
| **颜色** | **图表颜色** | 无 | 不是字段：一排八个色板，预览报表库图表所用的颜色，每个系列一种。系列 1 和 2 会随您更改**主色**和**强调色**而变化；系列 3 到 8 是固定的。 |
| **颜色** | **文本** | `text` | `#222222`。正文文字。 |
| **类型和页面** | **标题** | `heading_font` | DejaVu Sans |
| **类型和页面** | **正文** | `body_font` | DejaVu Sans |
| **类型和页面** | **纸张** | `paper` | `a4`。编辑器提供 `a4`、`us-letter`、`us-legal`、`a3` 和 `a5`。 |
| **类型和页面** | **页边距** | `margins` | `20mm` |
| **页脚** | **页脚文字** | `footer_text` | 空。显示在页脚左侧。 |
| **页脚** | **页码** | `page_numbers` | 开启：页脚右侧显示 *Page 2 of 3*。 |

- 模板中的图表用**主色**绘制第一个系列，用**强调色**绘制第二个系列，其余六个系列使用固定颜色，因此更改主题也会为图表重新着色。传入自己的 `colors` 的图表会保留这些颜色；请参阅[图表](/zh-cn/reference/workflow-steps/reports/typst-templates/library-reference/#图表)。
- **上传徽标**会立即将图像作为一个版本添加到 `_theme`，并用其名称填充**徽标**。*Save the theme to use it.*
- **直接编辑 theme.json** 可切换到文件的文本（用于没有对应字段的键），也可切换回来。`page_label` 和 `page_of` 没有字段：它们是 *Page 2 of 3* 中的 `Page` 和 `of` 这两个词，供用另一种语言书写它们的工作区使用。当文件不是有效的 JSON、不是对象，或含有字段无法显示的值时，文件会以文本方式打开。
- **放弃**会丢弃您的编辑。**保存主题**会将 `theme.json` 提交为一个版本。
- 颜色写作 `#rgb` 或 `#rrggbb`。**纸张**是 Typst 认识的纸张尺寸名称。**页边距**是单个长度，例如 `20mm` 或 `0.75in`。类型与默认值不同的键（例如给 `company` 设置数字）在保存时会被拒绝：*theme.json: "paper" must be a paper size Typst knows, such as a4 or us-letter.* 库不认识的键会被保留并忽略。
- 无论字体是什么，中文、日文和韩文文本都会回退到 Noto Sans CJK，字体列表见 [Fonts, Limits and Warnings](/zh-cn/reference/workflow-steps/reports/typst-templates/fonts-limits-and-warnings/#字体)。
- 保存主题需要与保存模板相同的权限，详见 [Template Files in Git](/zh-cn/reference/workflow-steps/reports/typst-templates/files-in-git/#谁可以读取和保存)。

没有保存主题时，使用默认值。推送到仓库的主题若含有错误的值，不会使报表失败：渲染会略去该值并发出警告，如 *_theme/theme.json: "paper" must be a paper size Typst knows, such as a4 or us-letter, so the default is used*。不是 JSON 对象的文件会发出警告 *_theme/theme.json is not a JSON object, so the default theme is used*。

## 模板如何使用主题

`#show: themed` 会根据主题排布每一页：

- 页眉左侧是高 10 mm 的徽标，右侧是主色的公司名称。
- 页脚左侧是页脚文字；开启**页码**时，右侧是页码，字号 8 pt。
- 正文使用正文字体，标题使用标题字体且为主色，二者都带 Noto Sans CJK 回退。正文为 10 pt，使用文本颜色。
- 比其栏位更宽的公司名称或页脚文字会在其内部断开。页边距会增大以容纳页眉或页脚；当某一项占用的高度会超过页面高度的三分之一时，会被截为一行并加省略号。**页边距**设置的上限为页面较短边的三分之一。

`theme` 也可供模板使用，是一个字典，保存的值叠加在默认值之上，因此模板可以用相同的颜色绘制：

```typ
#import "/plaid/v1/lib.typ": *
#show: themed

#text(size: 22pt, weight: "bold", fill: rgb(theme.primary))[Statement]
#line(length: 100%, stroke: 1.5pt + rgb(theme.accent))
```

不调用 `themed` 的模板会自行设置页面，仍可读取 `theme`。若要覆盖某一部分，请在 `#show: themed` 之后放入您自己的 `#set page(...)`，如**表格报表**起始模板用 `#set page(flipped: true)` 所做的那样。
