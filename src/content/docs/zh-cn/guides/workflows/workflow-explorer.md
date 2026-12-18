---
title: 工作流探索器
description: 使用 PlaidCloud 工作流探索器查看工作流详情、步骤配置、执行历史和依赖关系信息。
sidebar:
  order: 1.1
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/guides/workflows/workflow-explorer.md
---

要查看工作流中的详细信息，请在项目中找到它，然后双击将其在探索器中打开。

![工作流探索器](/images/workflow_explorer.png)

在这里可以管理工作流步骤，包括创建或修改现有的工作流步骤、更改顺序、执行步骤等。

## 创建步骤

单击**创建步骤**并选择步骤类型。该菜单将步骤类型归入与高级工作流画布上的[步骤面板](/zh-cn/guides/workflows/advanced-workflows/#步骤面板)相同的文件夹，项目的**步骤**选项卡也在**新建** → **新建步骤**下提供同一菜单。如果列表中选中了一个步骤，则新的 Table Extract、Table Inner Join、Table Outer Join、Table Anti Join、Table Cross Join 或 Table Lookup 步骤会以该步骤所写入的表为起点：该表成为新步骤的源（联接或查找时为左表），并且各列会按照**检查源**的方式自动填充。表单底部的说明会提示这一点。如果新步骤应读取其他内容，请更改源。在您保存该步骤之前不会保存任何内容。

## 调整步骤各部分的大小

在步骤表单的**常规**选项卡上、源筛选器位于结果筛选器上方的**筛选器**选项卡上、Allocation Split 步骤的**驱动筛选器**上、Table Inner Join、Table Outer Join、Table Anti Join 和 Table Lookup 步骤的**输出**选项卡上、Table Create with Data 步骤的**设置**选项卡上，以及“提取 SQL”、“TM1：查询多维数据集”和 User Defined Transform 等步骤的**源**选项卡上，设置位于一个主表或编辑器的上方，二者之间有一个分隔条。拖动分隔条可以给表或编辑器更多空间，或给设置更多空间。双击分隔条可恢复默认。

您设置的大小会保存在此浏览器中。主表或编辑器至少在屏幕上保留六行。当窗口太矮时，分隔条上方的设置会先在较小的区域内滚动，只有在这样仍容纳不下六行时，选项卡才会滚动。联接的字段映射与其行同高，为 2 到 6 行，超出后会滚动。
