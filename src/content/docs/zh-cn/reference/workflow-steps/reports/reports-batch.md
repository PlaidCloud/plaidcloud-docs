---
title: Reports Batch 步骤
description: 通过 PlaidCloud 工作流步骤生成批量 PDF 报表，使用不同的数据输入，由模板生成多份报表。
sidebar:
  order: 2
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/reports-batch.md
---

## 说明



根据单个 Typst 模板，由控制表驱动，渲染多份 PDF 报表。控制表的每一行生成一份报表，该行的列值用作该报表渲染时的参数。

常见用途：客户对账单（每个客户一份 PDF）、各业务单元财务报表（每个业务单元一份 PDF）、发票（每个订单一份 PDF）。如需一次性生成单份报表，请参阅 [Report Single 步骤](/zh-cn/reference/workflow-steps/reports/report-single/)。

模板是工作区报表 Git 仓库中的一个文件夹。在**输出**选项卡的**报表模板**下选择模板，或选择**新建模板…** 从起始模板开始。**编辑模板**会打开编辑器，其中的行菜单可预览任意批处理行。编写模板请参阅[报表开发者指南](/zh-cn/reference/workflow-steps/reports/typst-templates/)，批处理行如何传递给模板请参阅 [What a Template Receives](/zh-cn/reference/workflow-steps/reports/typst-templates/what-a-template-receives/#每个批处理行一份报表)。

找不到模板所读取的文件只会产生警告，而不会报错：每一行都会尽可能渲染，步骤以指明路径的警告结束。找不到模板本身也只会产生警告，但此时步骤不会渲染任何内容。模板在运行时构建的文件路径会以同样方式用替代内容代替。只有任何磁盘都无法容纳的路径（例如对文件来说过长的名称）才会中止渲染，模板把数据文件的空替代内容当作含有数据来读取时也会如此。


## 模板读取的名称

模板通过名称读取**列**选项卡上的每个源，以及**源**选项卡上**批处理记录值数据源**映射中的每个目标列。没有常量部分：每个批处理行为其报表提供模板所需的值。新源会命名为 `new_source`、`new_source_2` 等，模板可以直接读取这些名称。


## 在筛选器和表达式中使用行的值

数据源的筛选器和列表达式可以用花括号指明批处理列，使每份报表读取自己的行，例如 `table.customer == "{customer}"`。值可以是什么取决于其占位符所在的位置：

- **在引号内**，可以是任意文本，包括含有引号和反斜杠的文本。缺失的值（NULL）会以单词 `None` 的形式放入。
- **在引号外**，必须是按 Python 写法书写的单个数字（`5`，而不是 `05` 或 `5,000`）、`True`、`False`、`None`，或由文本和数字组成的列表。缺失的值（NULL）会以 `None` 的形式放入，空文本会被拒绝。请将日期或任何其他文本放在引号内。
- **要按名称选择列**，请写 `get_column(table, "{measure}")`，而不是 `table.{measure}`。

如果某行的值不能放在其所在位置，该行会失败，并显示指明数据源、列和值的消息。其他行仍会照常渲染。


## 保存时的检查

每个源名称和批处理列名称必须已填写、唯一，并且模板可读取，规则与 [Report Single 步骤](/zh-cn/reference/workflow-steps/reports/report-single/)相同，只是用批处理列代替常量：*Batch column name 'unit id' can't be read by the template: use letters, digits and underscores, starting with a letter or underscore.*

如果已选择批处理源表但批处理映射为空，保存时会根据该表填充映射，效果与“填充”相同。


## 模板无法运行的内容

模板只能读取工作区报表仓库中的文件，不能写入文件，也不能下载软件包，与 [Report Single](/zh-cn/reference/workflow-steps/reports/report-single/#模板无法运行的内容)相同。


## 空批处理表

当批处理源表没有任何行时，步骤会成功完成，并给出指明该批处理表的警告，不会生成任何报表。

## 行失败时

某一行的报表失败时，不会阻止其他行继续渲染 PDF。步骤随后以错误结束，错误按行号、文件名（可生成时）和原因逐一列出每个失败的行，例如 *1 report rows not rendered: row 3 (…): …; 2 report rows not rendered: row 14 (…): …; row 39 (…): …*。步骤分多个部分渲染批处理，错误中的每个数量只涵盖其中一个部分，而不是整个批处理。行号从 0 开始，按步骤读取批处理表的顺序编号。过长的错误可能被截断，因此不一定列出每个失败的行。

在渲染某一行的报表之前，步骤会删除该行上次运行在同一路径留下的文件，因此失败的行不会留下旧的 PDF 供后续步骤当作本次运行的结果投递。如果没有可渲染的模板，则会删除每一行的旧文件，且不渲染任何内容。请参阅 [每次运行都会替换上一个 PDF](/zh-cn/reference/workflow-steps/reports/report-single/#每次运行都会替换上一个-pdf)。

当运行的某一部分在完成前停止，且重试后再次停止时，例如内存不足或无法启动，错误会给出该原因；内存不足时还会给出内存限制。错误还会说明这部分运行正在渲染多少行，并给出其中最多前三行的行号。其中一些行可能已经有了 PDF。


## 示例

暂无示例……
