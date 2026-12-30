---
title: Guia do programador de relatórios
description: Escreva um modelo Typst para um passo Report Single ou Reports Batch, mantenha-o no repositório Git de relatórios da sua área de trabalho e desenhe-o com a biblioteca de relatórios e o tema do PlaidCloud.
sidebar:
  order: 3
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/typst-templates/index.md
---

Um passo [Report Single](/pt-pt/reference/workflow-steps/reports/report-single/) ou [Reports Batch](/pt-pt/reference/workflow-steps/reports/reports-batch/) gera cada PDF a partir de um modelo escrito em [Typst](https://typst.app/), uma linguagem de marcação para documentos. O modelo é uma pasta no repositório Git de **relatórios** da sua área de trabalho, pelo que cada gravação é uma versão que pode comparar e restaurar.

Este guia abrange apenas o que o PlaidCloud acrescenta: o editor, os dados que um modelo recebe, os ficheiros no Git, o tema da área de trabalho e a biblioteca `/plaid/v1`. O PlaidCloud gera com o Typst 0.15.1. Para a própria linguagem, utilize a documentação do Typst: o [tutorial](https://typst.app/docs/tutorial/), a [referência](https://typst.app/docs/reference/) e as respetivas páginas sobre [scripting](https://typst.app/docs/reference/scripting/) e [tabelas](https://typst.app/docs/reference/model/table/). O site do Typst mostra a versão mais recente, pelo que, quando uma página aí não corresponde ao que vê, leia o [registo de alterações](https://typst.app/docs/changelog/0.15.1/).

- [What a Template Receives](/pt-pt/reference/workflow-steps/reports/typst-templates/what-a-template-receives/) — `data`, variáveis, constantes e o seletor de linhas.
- [Template Files in Git](/pt-pt/reference/workflow-steps/reports/typst-templates/files-in-git/) — a pasta, importações, imagens, histórico e quem pode guardar.
- [The Workspace Theme](/pt-pt/reference/workflow-steps/reports/typst-templates/workspace-theme/) — logótipo, cores, tipos de letra, papel e rodapé.
- [The Report Library](/pt-pt/reference/workflow-steps/reports/typst-templates/library-reference/) — formatação, elementos de página, `keep-table`, `qr`, `barcode` e gráficos.
- [Fonts, Limits and Warnings](/pt-pt/reference/workflow-steps/reports/typst-templates/fonts-limits-and-warnings/) — o que o motor de composição tem, onde pára e o que significa cada aviso.
- [Report Cookbook](/pt-pt/reference/workflow-steps/reports/typst-templates/cookbook/) — uma receita para cada modelo inicial.

Um ficheiro que o modelo lê e que não exista é um aviso, não um erro: o passo gera o que consegue e termina com um aviso que indica o caminho. Um modelo que não exista também é um aviso, mas nesse caso o passo não gera nada. Um caminho de ficheiro que o modelo constrói durante a execução, por exemplo a partir de um campo, é substituído da mesma forma. Apenas um caminho que nenhum disco consegue conter, como um nome demasiado longo para um ficheiro, interrompe a geração, tal como um modelo que lê o conteúdo do substituto vazio de um ficheiro de dados em falta como se contivesse dados. Um erro no próprio modelo, como um campo com erro ortográfico, é um erro, apresentado com a respetiva linha no editor.

## Primeiros passos

1. Num passo Report Single ou Reports Batch, abra o separador **Saída**. O grupo **Modelo de relatório** contém a lista **Modelo de relatório**, com **Editar modelo** e **Novo modelo…** ao lado.
2. Selecione **Novo modelo…**. O botão fica desativado, com a descrição *Changing report templates needs permission to contribute to the workspace's Git.*, quando não tem essa permissão.
3. Em **Novo modelo de relatório**, escolha um modelo inicial em **Começar a partir de**, escreva a pasta a criar em **Pasta no repositório de relatórios do workspace** e selecione **Criar e abrir**. A caixa de diálogo mostra o ficheiro que vai criar, como *Will create statement/main.typ*. Uma pasta que já contenha algum ficheiro pergunta primeiro *statement already holds a template. Replace it?* e **Substituir** elimina os outros ficheiros dessa pasta.
4. Edite `main.typ`. A pré-visualização é redesenhada um instante depois de parar de escrever; **Atualizar pré-visualização** redesenha-a de imediato.
5. Selecione **Guardar** para submeter os ficheiros alterados numa só versão, em seu nome.
6. Selecione **Processamento de teste** para transferir um PDF real, ou **Enviar-me um teste** para o enviar por correio eletrónico a si próprio.
7. De volta ao passo, escolha a pasta em **Modelo de relatório**.

### Modelos iniciais

Todos os modelos iniciais, exceto **Dos dados deste passo**, utilizam o tema da área de trabalho, pelo que o logótipo, as cores e o rodapé já estão certos; **Etiqueta** só utiliza os tipos de letra e as cores do tema, porque uma etiqueta é a sua própria pequena página. O cartão de cada modelo inicial na caixa de diálogo, exceto **Dos dados deste passo**, que mantém o seu ícone, mostra a sua primeira página, desenhada com dados de exemplo no tema da área de trabalho, e uma alteração ao tema volta a desenhá-los. [The Report Cookbook](/pt-pt/reference/workflow-steps/reports/typst-templates/cookbook/) mostra a ideia por trás de cada um.

| Modelo inicial | O que lhe dá |
|---|---|
| **Extrato** | Um cliente por PDF: linhas, saldo, condições. |
| **Fatura** | Destinatário da faturação, linhas de artigos, imposto e total a pagar. |
| **Carta** | Papel timbrado, bloco de morada, parágrafos em série. |
| **Relatório tabular** | Uma tabela com título que repete o cabeçalho em todas as páginas. |
| **Página de rosto** | Uma página de título para colocar à frente de qualquer dossiê. |
| **Relatório de gestão** | Uma capa e, depois, uma tabela de resumo para cada secção dos dados, com um gráfico de barras sob cada tabela que tenha uma coluna numérica e uma coluna de texto. |
| **Etiqueta** | Uma etiqueta de 100 × 60 mm para cada linha, com texto e um código de barras. |
| **Em branco** | O tema, um título e uma linha que mostra como ler um campo. |
| **Dos dados deste passo** | Dispõe todos os campos dos dados do passo como primeiro rascunho, na sua própria página A4 com margens de 2 cm. |

**Dos dados deste passo** só aparece quando abre a caixa de diálogo a partir de um passo, porque lê as origens, as variáveis e as constantes desse passo.

### Abrir ou escrever um modelo

**Editar modelo** abre o modelo que a lista mostra. A primeira entrada da lista **Modelo de relatório** está vazia e diz *Escolha um modelo*; as entradas seguintes são as pastas do repositório de relatórios que contêm um `main.typ`. **Escrever um caminho…** abre **Caminho do modelo**, onde introduz a pasta do modelo ou o seu ficheiro principal, como `statement/main.typ`, e seleciona **Utilizar este caminho**. Um caminho pode conter variáveis `{name}`, preenchidas quando o passo é executado, por exemplo `{year}/statement`. Um caminho assim não é um único modelo, pelo que **Editar modelo** pede-lhe que edite a pasta a que ele corresponde.

## O editor

A janela **Modelo de relatório** contém os seus ficheiros, os campos do passo, uma pré-visualização e os problemas encontrados.

| Parte | O que faz |
|---|---|
| **Guardar**, **Histórico** | **Guardar** submete os ficheiros alterados. [**Histórico**](/pt-pt/reference/workflow-steps/reports/typst-templates/files-in-git/#histórico-comparação-e-restauro) lista as versões. |
| **Processamento de teste**, **Enviar-me um teste** | Geram os dados do passo num PDF que transfere, ou que é enviado só para si por correio eletrónico. |
| **Tema do workspace** | Abre o [editor de temas](/pt-pt/reference/workflow-steps/reports/typst-templates/workspace-theme/). |
| **Inserir** | Acrescenta um fragmento no cursor, que também se abre com Alt+I: **Código QR**, **Código de barras**, **Gráfico** (**Gráfico de barras**, **Gráfico de linhas**, **Gráfico circular**, **Gráfico em anel** ou **Gráfico de tendência**), **Tabela de totais** ou **Cabeçalho e rodapé**. Um fragmento lê os campos do passo quando este tem algum; um código utiliza o primeiro campo que parece uma ligação ou um ID e, caso contrário, o primeiro campo. |
| **Ficheiros** | A pasta do modelo, com **Novo ficheiro**, **Carregar imagem** e **Transferir**. Os ficheiros do tema da área de trabalho também são listados, como *_theme/theme.json (workspace theme)*. **Transferir** oferece **Modelo e dados de exemplo (.zip)**: a pasta guardada com a biblioteca `plaid/v1` e o `sample.json`, para que compile com a ferramenta de linha de comandos padrão do Typst. |
| **Campos** | As origens do passo, **Variáveis** e **Constantes**, com **Pesquisar campos**. Clique num campo para o inserir no cursor. |
| **Pré-visualização** | As primeiras páginas da geração, com o seletor de linhas. *Verificado com o compilador atual* aparece junto ao título quando a geração não teve erros, e passar o rato por cima mostra a versão do Typst. |
| **Problemas e avisos** | Uma linha por problema, com o respetivo **Tipo** (**Erro** ou **Aviso**), **Localização** e **Mensagem**. Abra uma linha para saltar para o seu lugar no ficheiro. **Corrigir com o Weave** atua sobre o erro selecionado. |

### Corrigir com o Weave

Selecione um erro em **Problemas e avisos** e, em seguida, **Corrigir com o Weave**. O Weave recebe o ficheiro que está no ecrã e o erro, e o seu ficheiro corrigido substitui o texto do editor como um único passo de anulação, com uma nota a explicar a alteração. Nada é guardado: reveja a alteração e depois selecione **Guardar**. O botão só funciona para um erro no ficheiro que tem aberto, não para um aviso, e exige a permissão que **Guardar** exige. Se editar o ficheiro enquanto o Weave trabalha, a correção do Weave não é aplicada. *O Weave não está disponível neste workspace.* aparece quando a área de trabalho não tem Weave; qualquer outra falha, como as funcionalidades de IA desativadas, um limite de despesa ou um erro do fornecedor, mostra *O Weave não conseguiu corrigir este ficheiro.*

### Pré-visualização, processamento de teste e enviar-me um teste

Os três executam as suas edições não guardadas e leem as definições do próprio passo tal como estão no formulário, guardadas ou não.

- A pré-visualização desenha até às primeiras cinco páginas, com *Showing the first 3 of 12 pages.* quando há mais.
- **Processamento de teste** gera um PDF real e transfere-o. Nada é escrito numa conta de documentos.
- **Enviar-me um teste** gera a linha como o passo o fará e envia o PDF por correio eletrónico só para si, para o endereço da sua conta PlaidCloud. O assunto é *Test: statement, row 1*, e os avisos são listados no correio eletrónico. Sem um endereço de correio eletrónico na sua conta, recusa.

A pré-visualização, **Processamento de teste** e **Enviar-me um teste** leem as primeiras 100 linhas de cada tabela e param no limite de tempo interativo indicado em [Fonts, Limits and Warnings](/pt-pt/reference/workflow-steps/reports/typst-templates/fonts-limits-and-warnings/#limites). Uma execução do passo lê todas as linhas.

### Guardar

**Guardar** submete todos os ficheiros alterados como uma só versão. Recusa com *The template changed since you opened it.* quando alguém guardou a pasta depois de a abrir. O aviso oferece então **Recarregar, mantendo as minhas edições**, que lê a versão dessa pessoa e mantém as suas edições no editor. Uma gravação contém no máximo 200 ficheiros e 5 MB.
