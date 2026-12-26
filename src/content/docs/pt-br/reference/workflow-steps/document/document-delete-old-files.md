---
title: Delete Old Files
description: Exclua arquivos de uma conta de documentos mais antigos ou mais recentes que uma idade escolhida, com uma pré-visualização dos arquivos antes de qualquer remoção.
sidebar:
  order: 23
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/document/document-delete-old-files.md
---

## Descrição

Exclui arquivos de uma conta de documentos com base na idade. Use-a para impedir que uma pasta de exportação ou de recebimento cresça sem limite: descarte os extratos de ontem ou limpe arquivos com mais de um ano.

## Configuração

### Arquivos a excluir

- **Arquivo de origem** — a conta de documentos e a pasta em que trabalhar. **Usar pesquisa** limita a etapa aos arquivos cujos nomes correspondem ao seu texto. Para remover esse limite, esvazie a caixa de texto: desmarcar **Usar pesquisa** a oculta, mas a etapa continua filtrando pelo nome.
- **Modificado** — **Antes** exclui os arquivos modificados pela última vez antes da data de corte, a direção usual de limpeza, e **Depois** exclui os modificados desde então. A data de corte é um número de **Minutos**, **Horas**, **Dias**, **Meses** ou **Anos** atrás. Um mês conta como 4 semanas e um ano como 52 semanas.
- **Recursivo** — desativado por padrão. Ative para incluir as subpastas. A caixa **Incluir subpastas** que **Usar pesquisa** exibe não tem efeito nesta etapa.
- **Pré-visualização** — lista os arquivos que correspondem agora, cada um com o horário de **Última modificação** e o **Caminho do arquivo**. Não exclui nada.

:::caution[Use a Pré-visualização antes de executar a etapa]
Executar a etapa sempre exclui: não existe modo de simulação, e a exclusão não é reversível. Um caminho errado com **Recursivo** ativado alcança mais arquivos do que você espera, portanto confira a **Pré-visualização** antes de agendar a etapa. A **Pré-visualização** usa o caminho e o nome como você os digitou e não preenche variáveis.
:::

## O que a etapa não toca

- Pastas. Somente arquivos são excluídos.
- A conta inteira. Com **Recursivo** ativado, o nível superior de uma conta de documentos é recusado, a menos que a etapa filtre por nome, de modo que uma variável de caminho que resulte vazia não possa apagar tudo.
- Um arquivo cujo horário da última modificação a conta não informa.
- Um arquivo cujo caminho também poderia se referir a outro arquivo. Quando arquivos em uma pasta do Google Drive têm o mesmo nome, por exemplo, nenhum deles é excluído.
- Em uma conta SFTP, os arquivos de uma pasta para a qual esta apenas tem um link.

## Relacionados

- [Etapas de documento](/pt-br/reference/workflow-steps/document/)
- [Delete Document File](/pt-br/reference/workflow-steps/document/delete-document-file/)
- [Listagem de diretório](/pt-br/reference/workflow-steps/document/directory-listing/)
