---
title: Report Single 步骤
description: 使用模板、数据源和可配置的布局选项，通过 PlaidCloud 工作流步骤生成单个 PDF 报表。
sidebar:
  order: 1
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/report-single.md
---

## 说明



根据 Typst 模板渲染 PDF 报表，并用一个或多个 PlaidCloud 表中的数据填充。适用于正式、格式化的报表，例如发票、财务报表、监管申报文件和品牌化摘要。

模板是工作区报表 Git 仓库中的一个文件夹，定义布局（页面大小、字体、固定文本、表的位置），输入表提供可变数据。如果一个模板需要生成多份报表（例如每个客户一份），请参阅 [Reports Batch 步骤](/zh-cn/reference/workflow-steps/reports/reports-batch/)。

在**输出**选项卡的**报表模板**下选择模板，或选择**新建模板…** 从起始模板开始。**编辑模板**会打开编辑器，其中有预览、测试渲染和版本历史记录。编写模板请参阅[报表开发者指南](/zh-cn/reference/workflow-steps/reports/typst-templates/)，步骤传递给模板的数据请参阅 [What a Template Receives](/zh-cn/reference/workflow-steps/reports/typst-templates/what-a-template-receives/)。

找不到模板所读取的文件只会产生警告，而不会报错：步骤会尽可能渲染，并以指明路径的警告结束。找不到模板本身也只会产生警告，但此时步骤不会渲染任何内容。模板在运行时构建的文件路径会以同样方式用替代内容代替。只有任何磁盘都无法容纳的路径（例如对文件来说过长的名称）才会中止渲染，模板把数据文件的空替代内容当作含有数据来读取时也会如此。


## 模板读取的名称

模板通过名称读取**源**选项卡上的每个源，以及**报表常量（固定值）** 下的每个常量。新源会命名为 `new_source`、`new_source_2` 等，模板可以直接读取这些名称；请将其重命名为能说明其内容的名称。

数据源的筛选器和列表达式也可以用花括号指明常量，规则与批处理列相同。请参阅[在筛选器和表达式中使用行的值](/zh-cn/reference/workflow-steps/reports/reports-batch/#在筛选器和表达式中使用行的值)。


## 保存时的检查

每个源名称和常量名称必须满足：

- **已填写**：空白名称会被拒绝。
- **唯一**：两个源、两个常量，或一个源与一个常量不能同名，因为模板只能看到其中一个：*Source name 'sales' is also a constant name; rename one of them.*
- **模板可读取**：由字母、数字和下划线组成，并以字母或下划线开头：*Constant name 'fiscal year' can't be read by the template: use letters, digits and underscores, starting with a letter or underscore.*
- **不是模板保留字**：`True`、`False`、`None`、`true`、`false`、`none`、`not` 和 `self` 会被解读为数据以外的含义：*Source name 'self' is a word the template reserves, so it can't be read as a name.*

## 模板无法运行的内容

模板在自己的私有文件夹中绘制，因此无法越出其报表的范围：只能读取工作区报表仓库中的文件，不能写入文件，也不能下载软件包。只有 PlaidCloud 随附的内容才会加载，例如 `qr` 和 `barcode` 背后的条码包。

模板所请求的文件若不在仓库中，或路径无法存在于任何磁盘上，则会产生指明该路径的警告，并使用空的替代内容。请参阅 [Template Files in Git](/zh-cn/reference/workflow-steps/reports/typst-templates/files-in-git/#导入图像和数据文件)。


## 每次运行都会替换上一个 PDF

报表渲染之前，步骤会删除上一次运行在同一路径留下的文件。失败或从未启动的报表不会留下旧的 PDF，以免后续步骤将其当作本次运行的结果投递。无法删除的文件会被新文件覆盖。[Reports Batch](/zh-cn/reference/workflow-steps/reports/reports-batch/) 对每一行也是如此。

没有可渲染模板的步骤也会删除旧文件：未选择模板、无法用本次运行的变量解析其路径、它不是 Typst 模板，或它不在仓库中。步骤不会渲染任何内容，并以警告结束。由于没有新的 PDF 覆盖旧文件，如果旧文件无法删除，步骤就会失败。

## 运行提前停止时

当步骤的运行在完成前停止，且重试后再次停止时，例如内存不足，错误会给出原因，与 [Reports Batch 步骤](/zh-cn/reference/workflow-steps/reports/reports-batch/#行失败时)相同。


## 示例

暂无示例……
