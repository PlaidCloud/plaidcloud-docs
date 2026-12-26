---
title: Delete Old Files (passo)
description: Elimine ficheiros de uma conta de documentos mais antigos ou mais recentes do que uma idade escolhida, com uma pré-visualização dos ficheiros antes de remover o que quer que seja.
sidebar:
  order: 23
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/document/document-delete-old-files.md
---

## Descrição

Elimina ficheiros de uma conta de documentos com base na idade. Utilize-o para evitar que uma pasta de exportação ou de receção cresça sem limite — descarte as extrações de ontem ou limpe arquivos com mais de um ano.

## Configuração

### Ficheiros a eliminar

- **Ficheiro de origem** — a conta de documentos e a pasta onde trabalhar. **Usar pesquisa** limita o passo aos ficheiros cujos nomes correspondem ao seu texto. Para remover esse limite, esvazie a caixa de texto: desmarcar **Usar pesquisa** oculta-a, mas o passo continua a seguir o nome.
- **Modificado** — **Antes** elimina os ficheiros modificados pela última vez antes da data-limite, o sentido habitual de limpeza, e **Depois** elimina os modificados desde então. A data-limite é um número de **Minutos**, **Horas**, **Dias**, **Meses** ou **Anos** atrás. Um mês conta como 4 semanas e um ano como 52 semanas.
- **Recursivo** — desativado por predefinição. Ative-o para incluir as subpastas. A caixa **Incluir subpastas** que **Usar pesquisa** apresenta não tem efeito neste passo.
- **Pré-visualização** — lista os ficheiros que correspondem neste momento, cada um com a sua hora de **Última modificação** e o **Caminho do ficheiro**. Não elimina nada.

:::caution[Consulte a pré-visualização antes de executar o passo]
A execução do passo elimina sempre: não existe modo de ensaio, e a eliminação não é reversível. Um caminho errado com **Recursivo** ativado alcança mais do que seria de esperar, por isso verifique a **Pré-visualização** antes de agendar o passo. A **Pré-visualização** utiliza o caminho e o nome tal como os escreveu, e não preenche variáveis.
:::

## O que o passo não toca

- Pastas. Apenas são eliminados ficheiros.
- A conta inteira. Com **Recursivo** ativado, o topo de uma conta de documentos é recusado, a menos que o passo filtre por nome, para que uma variável de caminho que resulte vazia não possa apagar tudo.
- Um ficheiro cuja hora da última modificação a conta não indique.
- Um ficheiro cujo caminho também possa designar outro ficheiro. Quando há ficheiros com o mesmo nome numa pasta do Google Drive, por exemplo, nenhum deles é eliminado.
- Numa conta SFTP, os ficheiros de uma pasta à qual esta apenas tem uma ligação.

## Relacionado

- [Passos de documentos](/pt-pt/reference/workflow-steps/document/)
- [Delete Document File (passo)](/pt-pt/reference/workflow-steps/document/delete-document-file/)
- [Listagem de diretório](/pt-pt/reference/workflow-steps/document/directory-listing/)
