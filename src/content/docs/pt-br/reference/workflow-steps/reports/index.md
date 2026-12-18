---
title: Etapas de relatório
description: Etapas de fluxo de trabalho que geram relatórios em PDF formatados a partir de modelos Typst e dados tabulares.
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/index.md
---

Etapas de fluxo de trabalho que geram relatórios em PDF formatados a partir de modelos Typst e dados tabulares. Um modelo é uma pasta no repositório Git de relatórios do seu espaço de trabalho, escrita e pré-visualizada no editor de modelos.

## Etapas

- [Report Single](/pt-br/reference/workflow-steps/reports/report-single/)
- [Reports Batch](/pt-br/reference/workflow-steps/reports/reports-batch/)
- [Relatório: Macro empacotada](/pt-br/reference/workflow-steps/reports/report-packaged-macro/)

## Escrevendo Modelos

- [Guia do desenvolvedor de relatórios](/pt-br/reference/workflow-steps/reports/typst-templates/) — o editor, o que um modelo recebe, os arquivos no Git, o tema do espaço de trabalho, a biblioteca de relatórios, fontes e limites, e um livro de receitas.

## Blocos de Construção de Relatórios

Os fluxos de trabalho de relatórios do Alteryx convertidos montam um documento a partir destas etapas. Chart,
Image, Map, Table e Text geram cada um uma parte; Layout, Visual Layout e
Overlay organizam as partes; Render grava o resultado composto em um PDF.

- [Report Chart](/pt-br/reference/workflow-steps/reports/report-chart/)
- [Report Image](/pt-br/reference/workflow-steps/reports/report-image/)
- [Report Layout](/pt-br/reference/workflow-steps/reports/report-layout/)
- [Report Map](/pt-br/reference/workflow-steps/reports/report-map/)
- [Report Overlay](/pt-br/reference/workflow-steps/reports/report-overlay/)
- [Report Render](/pt-br/reference/workflow-steps/reports/report-render/)
- [Report Table](/pt-br/reference/workflow-steps/reports/report-table/)
- [Report Text](/pt-br/reference/workflow-steps/reports/report-text/)
- [Report Visual Layout](/pt-br/reference/workflow-steps/reports/report-visual-layout/)
