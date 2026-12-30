---
title: 报表开发者指南
description: 为 Report Single 或 Reports Batch 步骤编写 Typst 模板，将其保存在工作区的 reports Git 仓库中，并使用 PlaidCloud 的报表库和主题来绘制。
sidebar:
  order: 3
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/typst-templates/index.md
---

[Report Single 步骤](/zh-cn/reference/workflow-steps/reports/report-single/)或 [Reports Batch 步骤](/zh-cn/reference/workflow-steps/reports/reports-batch/)会根据用 [Typst](https://typst.app/)（一种文档标记语言）编写的模板渲染每个 PDF。模板是工作区 **reports** Git 仓库中的一个文件夹，因此每次保存都是一个可以比较和还原的版本。

本指南只涵盖 PlaidCloud 增加的内容：编辑器、模板接收的数据、Git 中的文件、工作区主题以及 `/plaid/v1` 库。PlaidCloud 使用 Typst 0.15.1 渲染。语言本身请参阅 Typst 自己的文档：[教程](https://typst.app/docs/tutorial/)、[参考](https://typst.app/docs/reference/)，以及其中的[脚本](https://typst.app/docs/reference/scripting/)和[表格](https://typst.app/docs/reference/model/table/)页面。Typst 网站显示的是其最新版本，因此当那里的页面与您所见不符时，请阅读[更新日志](https://typst.app/docs/changelog/0.15.1/)。

- [What a Template Receives](/zh-cn/reference/workflow-steps/reports/typst-templates/what-a-template-receives/)——`data`、变量、常量和行选择器。
- [Template Files in Git](/zh-cn/reference/workflow-steps/reports/typst-templates/files-in-git/)——文件夹、导入、图像、历史记录，以及谁可以保存。
- [The Workspace Theme](/zh-cn/reference/workflow-steps/reports/typst-templates/workspace-theme/)——徽标、颜色、字体、纸张和页脚。
- [The Report Library](/zh-cn/reference/workflow-steps/reports/typst-templates/library-reference/)——格式化、页面装饰、`keep-table`、`qr`、`barcode` 和图表。
- [Fonts, Limits and Warnings](/zh-cn/reference/workflow-steps/reports/typst-templates/fonts-limits-and-warnings/)——渲染器具备什么、在哪里停止，以及每条警告的含义。
- [Report Cookbook](/zh-cn/reference/workflow-steps/reports/typst-templates/cookbook/)——每个起始模板对应一个示例。

找不到模板所读取的文件只会产生警告，而不会报错：步骤会尽可能渲染，并以指明路径的警告结束。找不到模板本身也只会产生警告，但此时步骤不会渲染任何内容。模板在运行时构建的文件路径（例如来自某个字段）会以同样方式用替代内容代替。只有任何磁盘都无法容纳的路径（例如对文件来说过长的名称）才会中止渲染，模板把缺失数据文件的空替代内容当作含有数据来读取时也会如此。模板本身的错误（例如字段拼写错误）才是错误，会在编辑器中连同行号一起显示。

## 入门

1. 在 Report Single 或 Reports Batch 步骤中，打开**输出**选项卡。**报表模板**组包含**报表模板**列表，旁边是**编辑模板**和**新建模板…**。
2. 选择**新建模板…**。没有该权限时，此按钮会被禁用，并显示工具提示 *Changing report templates needs permission to contribute to the workspace's Git.*。
3. 在**新建报表模板**中，于**起始来源**下选择一个起始模板，在**工作区报表仓库中的文件夹**中输入要创建的文件夹，然后选择**创建并打开**。对话框会显示将要创建的文件，如 *Will create statement/main.typ*。已包含任何文件的文件夹会先询问 *statement already holds a template. Replace it?*，**替换**会删除其中的其他文件。
4. 编辑 `main.typ`。预览会在您停止输入片刻后重绘；**刷新预览**会立即重绘。
5. 选择**保存**，将已更改的文件以您的名义提交为一个版本。
6. 选择**测试渲染**下载一份真实的 PDF，或选择**给我发送测试**将其通过电子邮件发给自己。
7. 回到步骤中，在**报表模板**中选择该文件夹。

### 起始模板

除**来自此步骤的数据**外，每个起始模板都使用工作区主题，因此徽标、颜色和页脚已是正确的；**标签**只采用主题的字体和颜色，因为标签本身是一个小页面。对话框中每个起始模板的卡片（保留其图标的**来自此步骤的数据**除外）都会显示其第一页，使用示例数据并套用您的工作区主题绘制，主题更改后会重新绘制。[The Report Cookbook](/zh-cn/reference/workflow-steps/reports/typst-templates/cookbook/)展示了每一个背后的思路。

| 起始模板 | 功能 |
|---|---|
| **对账单** | 每个 PDF 一位客户：明细行、余额、条款。 |
| **发票** | 收单方、明细项、税额和应付总额。 |
| **信函** | 信头、地址块、合并的段落。 |
| **表格报表** | 带标题的表格，每页重复标题行。 |
| **封面页** | 可放在任何文档包前面的标题页。 |
| **管理报告** | 一个封面，随后是数据每个部分的汇总表；每个同时有数字列和文本列的表下方都有一个条形图。 |
| **标签** | 每行一个 100 × 60 mm 的标签，含文本和条形码。 |
| **空白** | 主题、一个标题和一行演示如何读取字段的内容。 |
| **来自此步骤的数据** | 将步骤数据的每个字段排版为初稿，使用自己的 A4 页面和 2 厘米页边距。 |

**来自此步骤的数据**仅在从步骤中打开对话框时出现，因为它读取该步骤的源、变量和常量。

### 打开或输入模板

**编辑模板**会打开列表中显示的模板。**报表模板**列表的第一项为空，显示*选择模板*；其后的各项是报表仓库中包含 `main.typ` 的文件夹。**输入路径…** 会打开**模板路径**，您可在其中输入模板的文件夹或其主文件（如 `statement/main.typ`），然后选择**使用此路径**。路径可以包含 `{name}` 变量，在步骤运行时填入，例如 `{year}/statement`。这样的路径不是单个模板，因此**编辑模板**会请您编辑它所解析到的文件夹。

## 编辑器

**报表模板**窗口包含您的文件、步骤的字段、预览和发现的问题。

| 部分 | 功能 |
|---|---|
| **保存**、**历史记录** | **保存**提交已更改的文件。[**历史记录**](/zh-cn/reference/workflow-steps/reports/typst-templates/files-in-git/#历史记录比较和还原)列出版本。 |
| **测试渲染**、**给我发送测试** | 将步骤的数据渲染为 PDF，供您下载，或仅发送到您的电子邮件。 |
| **工作区主题** | 打开[主题编辑器](/zh-cn/reference/workflow-steps/reports/typst-templates/workspace-theme/)。 |
| **插入** | 在光标处添加代码片段，也可用 Alt+I 打开：**二维码**、**条形码**、**图表**（**条形图**、**折线图**、**饼图**、**环形图**或**迷你图**）、**合计表**或**页眉和页脚**。代码片段会在步骤有字段时读取这些字段；码会采用第一个看起来像链接或 ID 的字段，否则采用第一个字段。 |
| **文件** | 模板的文件夹，含**新建文件**、**上传图片**和**下载**。工作区主题的文件也会列出，如 *_theme/theme.json (workspace theme)*。**下载**提供**模板和示例数据（.zip）**：已保存的文件夹，附带 `plaid/v1` 库和 `sample.json`，因此可用标准 Typst 命令行工具编译。 |
| **字段** | 步骤的源、**变量**和**常量**，带**搜索字段**。单击字段即可将其插入光标处。 |
| **预览** | 渲染的前几页，带行选择器。渲染没有错误时，标题旁会出现*已使用当前编译器检查*，悬停其上会显示 Typst 版本。 |
| **问题和警告** | 每个问题占一行，含其**类型**（**错误**或**警告**）、**位置**和**消息**。单击某一行可跳到文件中的对应位置。**使用 Weave 修复**作用于所选的错误。 |

### 使用 Weave 修复

在**问题和警告**下选择一个错误，然后选择**使用 Weave 修复**。Weave 会获得屏幕上的文件和该错误，其修正后的文件会作为一个撤消步骤替换编辑器中的文本，并附有说明更改的备注。不会保存任何内容：请审阅更改，然后选择**保存**。该按钮只对您已打开文件中的错误有效，对警告无效，并且需要**保存**所需的权限。如果在 Weave 处理期间您编辑了该文件，则不会应用它的修复。当工作区没有 Weave 时，会显示*Weave 在此工作区中不可用。*；任何其他失败，例如 AI 功能已关闭、达到支出上限或提供商出错，则会显示*Weave 无法修复此文件。*

### 预览、测试渲染和给我发送测试

三者都会运行您尚未保存的编辑，并按表单中当前的样子读取步骤自己的设置，无论是否已保存。

- 预览最多绘制前五页，页数更多时会显示 *Showing the first 3 of 12 pages.*
- **测试渲染**渲染一份真实的 PDF 并下载。不会向文档账户写入任何内容。
- **给我发送测试**按步骤的方式渲染该行，并只将 PDF 通过电子邮件发给您，发送到您的 PlaidCloud 账户上的地址。主题为 *Test: statement, row 1*，警告会列在邮件中。如果您的账户没有电子邮件地址，则会拒绝。

预览、**测试渲染**和**给我发送测试**读取每个表的前 100 行，并在 [Fonts, Limits and Warnings](/zh-cn/reference/workflow-steps/reports/typst-templates/fonts-limits-and-warnings/#限制) 所述的交互时间限制处停止。步骤的运行会读取每一行。

### 保存

**保存**将每个已更改的文件提交为一个版本。如果您打开文件夹之后有人保存过该文件夹，则会拒绝并显示 *The template changed since you opened it.*。警告随后会提供**重新加载并保留我的编辑**，它会读取对方的版本，并在编辑器中保留您的编辑。一次保存最多包含 200 个文件和 5 MB。
