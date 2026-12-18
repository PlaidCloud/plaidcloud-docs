---
title: 报表步骤
description: 根据 Typst 模板和表格数据渲染格式化 PDF 报表的工作流步骤。
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/index.md
---

根据 Typst 模板和表格数据渲染格式化 PDF 报表的工作流步骤。模板是工作区报表 Git 仓库中的一个文件夹，在模板编辑器中编写和预览。

## 步骤

- [Report Single 步骤](/zh-cn/reference/workflow-steps/reports/report-single/)
- [Reports Batch 步骤](/zh-cn/reference/workflow-steps/reports/reports-batch/)
- [报表：打包宏步骤](/zh-cn/reference/workflow-steps/reports/report-packaged-macro/)

## 编写模板

- [报表开发者指南](/zh-cn/reference/workflow-steps/reports/typst-templates/)——编辑器、模板接收的内容、Git 中的文件、工作区主题、报表库、字体和限制，以及实用示例。

## 报表构建块

转换后的 Alteryx 报表工作流通过这些步骤组装文档。Chart、Image、Map、Table 和 Text 各自渲染一个部分；Layout、Visual Layout 和 Overlay 负责排布各个部分；Render 将组合结果写入 PDF。

- [Report Chart 步骤](/zh-cn/reference/workflow-steps/reports/report-chart/)
- [Report Image 步骤](/zh-cn/reference/workflow-steps/reports/report-image/)
- [Report Layout 步骤](/zh-cn/reference/workflow-steps/reports/report-layout/)
- [Report Map 步骤](/zh-cn/reference/workflow-steps/reports/report-map/)
- [Report Overlay 步骤](/zh-cn/reference/workflow-steps/reports/report-overlay/)
- [Report Render 步骤](/zh-cn/reference/workflow-steps/reports/report-render/)
- [Report Table 步骤](/zh-cn/reference/workflow-steps/reports/report-table/)
- [Report Text 步骤](/zh-cn/reference/workflow-steps/reports/report-text/)
- [Report Visual Layout 步骤](/zh-cn/reference/workflow-steps/reports/report-visual-layout/)
