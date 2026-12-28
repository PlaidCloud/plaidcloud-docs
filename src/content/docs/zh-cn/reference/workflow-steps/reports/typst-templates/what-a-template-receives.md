---
title: What a Template Receives
description: Report Single 或 Reports Batch 步骤传给 Typst 模板的数据（源、变量、常量和批处理行），以及编辑器的行选择器如何显示它。
sidebar:
  order: 4
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/typst-templates/what-a-template-receives.md
---

模板从一个字典 `data` 开始，步骤会为每份报表构建它。请与库的其余部分一起导入：

```typ
#import "/plaid/v1/lib.typ": *
```

## `data` 中有什么

`data` 按名称包含：

| 内容 | 来源 | 在 `data` 中的形态 |
|---|---|---|
| 表源 | 设置为**多条记录（表）** 的源 | 数组，每行一个字典，包含所有行。 |
| 记录源 | 设置为**单条记录**的源 | 一个字典：第一行，源没有行时为空字典。 |
| 变量 | 运行所解析出的工作流和项目的变量 | 每个变量一项，以变量名为键。 |
| 常量 | Report Single 上的**报表常量（固定值）** | 每个常量一项，转换为您选择的**数据类型**，例如**文本**、**数值**或**整数**，或转换为以逗号分隔的列表。 |
| 批处理行 | Reports Batch：正在渲染的行，按其列名 | 该行每一列一项。 |

当其中两项同名时，常量或批处理列优先于记录源，记录源优先于表源，任何源都优先于变量。模板按您在步骤中给源起的名称读取源；这些名称的规则见[保存时的检查](/zh-cn/reference/workflow-steps/reports/report-single/#保存时的检查)。

## 读取字段

对可能缺失的字段，请写 `data.at("name", default: "")`。对不存在的字段写 `data.name` 会使渲染停止，编辑器会给出 *The data has no field "name"* 的说明，并提示检查拼写。没有行的记录源读取为空字典，因此用 `default:` 时其字段会留空。

```typ
#let customer = data.at("customer", default: (:))
#customer.at("name", default: "")

#for line in table-rows(data.at("lines", default: ())) [
  #line.at("description", default: "") — #money(line.at("amount", default: none), currency: "$") \
]
```

`table-rows` 返回表源中可构成表行的行，对其他任何值返回空数组，因此模板可以对任何值调用它。

源中的 null 读取为 `none`。数字和日期可能以文本形式到达模板，因此请用 `number`、`money`、`percent` 和 `date` 格式化它们，它们会像读取数字和日期一样读取数值文本和 `YYYY-MM-DD` 文本。无法读取的值会按原样显示，并发出警告。

## 每个批处理行一份报表

Reports Batch 步骤为其**批处理源表**的每一行渲染一个 PDF。在该 PDF 中，该行的各列是 `data` 的顶层字段，与变量和源并列。相同的值会填入**目标文件名**和**目标目录**中的 `{column}`，因此像 `statement_{customer_id}` 这样的名称会为每行写出一个文件。在 Report Single 上，常量以同样方式填入。

步骤会为每一行重新读取这些源，该行的值可用于每个源的 where 子句，因此源可以选取其自身客户的明细行。

## 字段面板和行选择器

编辑器根据表单中步骤设置的当前状态构建 `data`，无论是否已保存。

- **字段**列出每个源及其第一行的列和示例值，标记为 *(table)* 或 *(record)*，然后是**变量**和**常量**。在 Reports Batch 上，**常量**组显示批处理行的列。单击某一列即可插入读取它的代码：在循环内则插入循环的行变量。
- **预览**中的行选择器通过上一行和下一行按钮在批处理行之间移动。两个按钮之间的按钮显示 *Row 3 of 120*，该行的前两个文本值显示在其旁边。选择它会打开一个菜单：**最长的表**、**最长的文本**和**空表**会跳到批处理中最可能破坏版面的那一行（按批处理前 100 行判断），并显示其大小（**空表**不显示大小），否则显示*数据中没有*；**在行中查找文本...** 会跳到任何值中包含该文本的第一行，忽略大小写；**将此行用作示例数据**会把该行作为一个版本保存为模板文件夹中的 `sample.json`，这需要**保存**所需的权限。选择器下方说明某行的表为空的备注，只会针对选择器标出的第一个空行显示。Report Single 只有一行。
- 预览、**测试渲染**和**给我发送测试**最多读取每个表的 100 行。运行会读取所有行，因此在长表上很慢的模板可能通过预览，却仍会在运行的时间限制处停止。

如果找不到源的表，编辑器会列出一条警告，并将该源从数据中去掉。
