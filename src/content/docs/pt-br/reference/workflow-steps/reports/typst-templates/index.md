---
title: Guia do desenvolvedor de relatórios
description: Escreva um modelo Typst para uma etapa Report Single ou Reports Batch, mantenha-o no repositório Git de relatórios do seu espaço de trabalho e desenhe-o com a biblioteca e o tema de relatórios do PlaidCloud.
sidebar:
  order: 3
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/typst-templates/index.md
---

Uma etapa [Report Single](/pt-br/reference/workflow-steps/reports/report-single/) ou [Reports Batch](/pt-br/reference/workflow-steps/reports/reports-batch/) renderiza cada PDF a partir de um modelo escrito em [Typst](https://typst.app/), uma linguagem de marcação para documentos. O modelo é uma pasta no repositório Git **reports** do seu espaço de trabalho, de modo que cada salvamento é uma versão que você pode comparar e restaurar.

Este guia cobre apenas o que o PlaidCloud acrescenta: o editor, os dados que um modelo recebe, os arquivos no Git, o tema do espaço de trabalho e a biblioteca `/plaid/v1`. O PlaidCloud renderiza com o Typst 0.15.1. Para a linguagem em si, use a documentação do próprio Typst: o [tutorial](https://typst.app/docs/tutorial/), a [referência](https://typst.app/docs/reference/) e as páginas sobre [scripting](https://typst.app/docs/reference/scripting/) e [tabelas](https://typst.app/docs/reference/model/table/). O site do Typst mostra a versão mais recente, portanto, quando uma página de lá não corresponder ao que você vê, leia o [registro de alterações](https://typst.app/docs/changelog/0.15.1/).

- [What a Template Receives](/pt-br/reference/workflow-steps/reports/typst-templates/what-a-template-receives/) — `data`, variáveis, constantes e o seletor de linhas.
- [Template Files in Git](/pt-br/reference/workflow-steps/reports/typst-templates/files-in-git/) — a pasta, as importações, as imagens, o histórico e quem pode salvar.
- [The Workspace Theme](/pt-br/reference/workflow-steps/reports/typst-templates/workspace-theme/) — logotipo, cores, fontes, papel e rodapé.
- [The Report Library](/pt-br/reference/workflow-steps/reports/typst-templates/library-reference/) — formatação, elementos de página, `keep-table`, `qr`, `barcode` e gráficos.
- [Fonts, Limits and Warnings](/pt-br/reference/workflow-steps/reports/typst-templates/fonts-limits-and-warnings/) — o que o renderizador tem, onde ele para e o que significa cada aviso.
- [Report Cookbook](/pt-br/reference/workflow-steps/reports/typst-templates/cookbook/) — uma receita para cada modelo inicial.

Um arquivo que o modelo lê e que não existe é um aviso, não um erro: a etapa renderiza o que puder e termina com um aviso que nomeia o caminho. Um modelo que não existe também é um aviso, mas nesse caso a etapa não renderiza nada. Um caminho de arquivo que o modelo monta durante a execução, por exemplo a partir de um campo, é substituído da mesma forma. Apenas um caminho que nenhum disco pode conter, como um nome longo demais para um arquivo, interrompe a renderização, e o mesmo ocorre com um modelo que lê dentro do substituto vazio de um arquivo de dados ausente como se ele contivesse dados. Um erro no próprio modelo, como um campo com erro de grafia, é um erro, mostrado com a sua linha no editor.

## Primeiros passos

1. Em uma etapa Report Single ou Reports Batch, abra a guia **Saída**. O grupo **Modelo de relatório** contém a lista **Modelo de relatório**, com **Editar modelo** e **Novo modelo…** ao lado.
2. Selecione **Novo modelo…**. O botão fica desativado, com a dica *Changing report templates needs permission to contribute to the workspace's Git.*, quando você não tem essa permissão.
3. Em **Novo modelo de relatório**, escolha um modelo inicial em **Começar de**, digite a pasta a criar em **Pasta no repositório de relatórios do workspace** e selecione **Criar e abrir**. A caixa de diálogo mostra o arquivo que ela criará, como *Will create statement/main.typ*. Uma pasta que já contém algum arquivo pergunta primeiro *statement already holds a template. Replace it?*, e **Substituir** exclui os outros arquivos dela.
4. Edite `main.typ`. A pré-visualização é redesenhada um instante depois que você para de digitar; **Atualizar pré-visualização** a redesenha na hora.
5. Selecione **Salvar** para confirmar os arquivos alterados em uma versão com o seu nome.
6. Selecione **Renderização de teste** para baixar um PDF real, ou **Enviar um teste para mim** para enviá-lo por e-mail a você mesmo.
7. De volta à etapa, escolha a pasta em **Modelo de relatório**.

### Modelos iniciais

Todo modelo inicial, exceto **Dos dados deste passo**, usa o tema do espaço de trabalho, de modo que o logotipo, as cores e o rodapé já estão certos; **Rótulo** usa apenas as fontes e as cores do tema, porque um rótulo é a própria página pequena. O cartão de cada modelo inicial na caixa de diálogo, exceto **Dos dados deste passo**, que mantém o ícone, mostra a primeira página dele, desenhada com dados de exemplo no tema do seu espaço de trabalho, e uma alteração no tema as redesenha. [The Report Cookbook](/pt-br/reference/workflow-steps/reports/typst-templates/cookbook/) mostra a ideia por trás de cada um.

| Modelo inicial | O que ele oferece |
|---|---|
| **Extrato** | Um cliente por PDF: linhas, saldo, condições. |
| **Fatura** | Destinatário da cobrança, itens, imposto e total devido. |
| **Carta** | Papel timbrado, bloco de endereço, parágrafos mesclados. |
| **Relatório tabular** | Uma tabela com título que repete o cabeçalho em todas as páginas. |
| **Página de capa** | Uma página de título para colocar na frente de qualquer pacote. |
| **Relatório gerencial** | Uma capa e, depois, uma tabela de resumo para cada seção dos dados, com um gráfico de barras sob cada tabela que tem uma coluna numérica e uma coluna de texto. |
| **Rótulo** | Um rótulo de 100 × 60 mm para cada linha, com texto e um código de barras. |
| **Em branco** | O tema, um título e uma linha que mostra como ler um campo. |
| **Dos dados deste passo** | Dispõe todos os campos dos dados da etapa como um primeiro rascunho, em uma página A4 própria com margens de 2 cm. |

**Dos dados deste passo** aparece apenas quando você abre a caixa de diálogo a partir de uma etapa, porque ele lê as origens, as variáveis e as constantes dessa etapa.

### Abrir ou digitar um modelo

**Editar modelo** abre o modelo que a lista mostra. A primeira entrada da lista **Modelo de relatório** está vazia e mostra *Escolha um modelo*; as entradas seguintes são as pastas do repositório de relatórios que contêm um `main.typ`. **Digitar um caminho…** abre **Caminho do modelo**, em que você informa a pasta do modelo ou o arquivo principal dele, como `statement/main.typ`, e seleciona **Usar este caminho**. Um caminho pode conter variáveis `{name}`, preenchidas quando a etapa é executada, por exemplo `{year}/statement`. Esse caminho não é um único modelo, portanto **Editar modelo** pede que você edite a pasta para a qual ele é resolvido.

## O editor

A janela **Modelo de relatório** contém os seus arquivos, os campos da etapa, uma pré-visualização e os problemas encontrados.

| Parte | O que ela faz |
|---|---|
| **Salvar**, **Histórico** | **Salvar** confirma os arquivos alterados. [**Histórico**](/pt-br/reference/workflow-steps/reports/typst-templates/files-in-git/#histórico-comparação-e-restauração) lista as versões. |
| **Renderização de teste**, **Enviar um teste para mim** | Renderizam os dados da etapa em um PDF que você baixa, ou que é enviado por e-mail somente para você. |
| **Tema do workspace** | Abre o [editor de tema](/pt-br/reference/workflow-steps/reports/typst-templates/workspace-theme/). |
| **Inserir** | Adiciona um trecho no cursor, que também se abre com Alt+I: **Código QR**, **Código de barras**, **Gráfico** (**Gráfico de barras**, **Gráfico de linhas**, **Gráfico de pizza**, **Gráfico de rosca** ou **Minigráfico**), **Tabela de totais** ou **Cabeçalho e rodapé**. Um trecho lê os campos da etapa quando ela os tem; um código usa o primeiro campo que parece um link ou um ID e, caso contrário, o primeiro campo. |
| **Arquivos** | A pasta do modelo, com **Novo arquivo**, **Enviar imagem** e **Baixar**. Os arquivos do tema do espaço de trabalho também são listados, como *_theme/theme.json (workspace theme)*. **Baixar** oferece **Modelo e dados de exemplo (.zip)**: a pasta salva com a biblioteca `plaid/v1` e `sample.json`, de modo que ela compila com a ferramenta de linha de comando padrão do Typst. |
| **Campos** | As origens da etapa, **Variáveis** e **Constantes**, com **Pesquisar campos**. Clique em um campo para inseri-lo no cursor. |
| **Pré-visualização** | As primeiras páginas da renderização, com o seletor de linhas. *Verificado com o compilador atual* aparece ao lado do título quando a renderização não teve erro, e passar o mouse sobre ele mostra a versão do Typst. |
| **Problemas e avisos** | Uma linha por problema, com o seu **Tipo** (**Erro** ou **Aviso**), **Local** e a sua **Mensagem**. Abra uma linha para ir ao lugar dela no arquivo. **Corrigir com o Weave** atua sobre o erro selecionado. |

### Corrigir com o Weave

Selecione um erro em **Problemas e avisos** e, em seguida, **Corrigir com o Weave**. O Weave recebe o arquivo na tela e o erro, e o arquivo corrigido por ele substitui o texto do editor como uma única etapa de desfazer, com uma observação que explica a alteração. Nada é salvo: revise a alteração e, em seguida, selecione **Salvar**. O botão funciona apenas para um erro no arquivo que você tem aberto, não para um aviso, e exige a permissão de que **Salvar** precisa. Se você editar o arquivo enquanto o Weave trabalha, a correção dele não é aplicada. *O Weave não está disponível neste workspace.* aparece quando o espaço de trabalho não tem o Weave; qualquer outra falha, como recursos de IA desativados, um limite de gastos ou um erro do provedor, mostra *O Weave não conseguiu corrigir este arquivo.*

### Pré-visualização, renderização de teste e enviar um teste para mim

Os três executam as suas edições não salvas e leem as configurações da própria etapa como estão no formulário, salvas ou não.

- A pré-visualização desenha até as cinco primeiras páginas, com *Showing the first 3 of 12 pages.* quando há mais.
- **Renderização de teste** renderiza um PDF real e o baixa. Nada é gravado em uma conta de documentos.
- **Enviar um teste para mim** renderiza a linha como a etapa fará e envia o PDF por e-mail somente para você, para o endereço da sua conta do PlaidCloud. O assunto é *Test: statement, row 1*, e os avisos são listados no e-mail. Sem um endereço de e-mail na sua conta, ele recusa.

A pré-visualização, **Renderização de teste** e **Enviar um teste para mim** leem as primeiras 100 linhas de cada tabela e param no limite de tempo interativo de [Fonts, Limits and Warnings](/pt-br/reference/workflow-steps/reports/typst-templates/fonts-limits-and-warnings/#limites). Uma execução da etapa lê todas as linhas.

### Salvar

**Salvar** confirma todos os arquivos alterados como uma única versão. Ele recusa com *The template changed since you opened it.* quando alguém salvou a pasta depois que você a abriu. O aviso então oferece **Recarregar, mantendo minhas edições**, que lê a versão da outra pessoa e mantém as suas edições no editor. Um salvamento contém no máximo 200 arquivos e 5 MB.
