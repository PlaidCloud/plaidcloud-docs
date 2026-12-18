---
title: Passos de relatório
description: Passos de fluxo de trabalho que geram relatórios PDF formatados a partir de modelos Typst e dados tabulares.
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/index.md
---

Passos de fluxo de trabalho que geram relatórios PDF formatados a partir de modelos Typst e dados tabulares. Um modelo é uma pasta no repositório Git de relatórios da área de trabalho, escrita e pré-visualizada no editor de modelos.

## Passos

- [Report Single](/pt-pt/reference/workflow-steps/reports/report-single/)
- [Reports Batch](/pt-pt/reference/workflow-steps/reports/reports-batch/)
- [Relatório: Macro empacotada](/pt-pt/reference/workflow-steps/reports/report-packaged-macro/)

## Escrever modelos

- [Guia do programador de relatórios](/pt-pt/reference/workflow-steps/reports/typst-templates/) — o editor, o que um modelo recebe, os ficheiros no Git, o tema da área de trabalho, a biblioteca de relatórios, tipos de letra e limites, e um livro de receitas.

## Blocos de construção de relatórios

Os fluxos de trabalho de relatórios do Alteryx convertidos montam um documento a partir destes passos. Chart,
Image, Map, Table e Text geram cada um uma parte; Layout, Visual Layout e
Overlay organizam as partes; Render grava o resultado composto num PDF.

- [Report Chart](/pt-pt/reference/workflow-steps/reports/report-chart/)
- [Report Image](/pt-pt/reference/workflow-steps/reports/report-image/)
- [Report Layout](/pt-pt/reference/workflow-steps/reports/report-layout/)
- [Report Map](/pt-pt/reference/workflow-steps/reports/report-map/)
- [Report Overlay](/pt-pt/reference/workflow-steps/reports/report-overlay/)
- [Report Render](/pt-pt/reference/workflow-steps/reports/report-render/)
- [Report Table](/pt-pt/reference/workflow-steps/reports/report-table/)
- [Report Text](/pt-pt/reference/workflow-steps/reports/report-text/)
- [Report Visual Layout](/pt-pt/reference/workflow-steps/reports/report-visual-layout/)
