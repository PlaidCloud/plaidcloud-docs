---
title: Adicionar o Weave a um aplicativo Panel ou Dash
description: Permita que as pessoas que abrem um aplicativo Panel de servidor ou um aplicativo Dash perguntem ao Weave sobre os dados dele — o autor adiciona um componente, ou o shell Mission Control do aplicativo já traz o Weave integrado como um painel lateral, e os editores do projeto do aplicativo escolhem o que o Weave pode ler e quanto ele pode ser usado.
sidebar:
  order: 5
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/guides/panel-apps/weave-in-apps.md
---

Um aplicativo Panel de servidor ou um aplicativo Dash pode ter uma caixa de chat do Weave. Os visualizadores fazem perguntas sobre os dados do aplicativo em linguagem natural, e o Weave responde a partir do que o proprietário do aplicativo permite. Duas pessoas fazem isso funcionar:

| Quem | O que faz | Onde |
|---|---|---|
| O autor do aplicativo | Adiciona a caixa de chat ao aplicativo, a menos que o aplicativo seja criado no shell Mission Control, que já a traz integrada | O código do aplicativo |
| Alguém com acesso de edição ao projeto do aplicativo e a função para editar aplicativos | Ativa o Weave para o aplicativo e escolhe o que ele pode ler e quanto pode ser usado | A seção **Weave** da janela de edição do aplicativo |

Um aplicativo criado no shell Mission Control da PlaidCloud não exige trabalho do autor: o chat dele é um painel que já está lá. Consulte [Ask Weave em um aplicativo criado no shell Mission Control](#ask-weave-em-um-aplicativo-criado-no-shell-mission-control).

O Weave não responde até que o chat esteja no aplicativo (adicionado pelo autor ou integrado ao shell) e a seção **Weave** do aplicativo esteja ativada. Com a nova imagem base (Panel 0.11.8 ou posterior, Dash 0.3.10 ou posterior), a caixa de chat permanece oculta em um aplicativo cuja seção **Weave** está desativada. O Weave em um aplicativo é para aplicativos Panel de servidor e aplicativos Dash. Um aplicativo somente de navegador (WASM) não tem a seção **Weave**, e uma pré-visualização do Studio também não, pois ela não mostra chat: o servidor recusa as configurações do Weave para uma delas com *A preview is managed by Studio and cannot use Weave.*

## Ask Weave em um aplicativo criado no shell Mission Control

O shell Mission Control é `plaidcloud_panel.shell`, que um aplicativo inicia com `serve()` no `app.py` dele. Ele dá ao aplicativo o **Mission Control**, o **Setup** e as páginas próprias, e tem o Ask Weave em todas as páginas, como um painel à direita. O autor do aplicativo não adiciona nada e não deve adicionar um segundo chat. Um aplicativo que monta o próprio layout com `pcp.App` não é criado no shell e ainda adiciona `WeaveChat`. Um aplicativo novo do Studio começa de `pcp.App`, então ele também adiciona `WeaveChat`. O painel, a conversa restaurada e **New conversation** exigem a imagem base do Panel 0.12.4 ou posterior, e o logotipo do Weave no botão exige a 0.12.5.

- **Abri-lo.** Clique no logotipo do Weave no cabeçalho do aplicativo, ou pressione **Ctrl+J** (**Cmd+J** em um Mac), para abrir o painel **Ask Weave**. O cursor vai para a caixa em que você digita. Pressione as mesmas teclas, ou clique no logotipo, para fechá-lo. O **Mission Control** não tem um cartão **Ask Weave**.
- **Onde o Weave está desativado.** O botão e o painel não aparecem, e Ctrl+J ou Cmd+J faz o que o seu navegador faz. Ative o Weave como descrito em [Ativar o Weave para o aplicativo](#ativar-o-weave-para-o-aplicativo).
- **O tamanho dele.** O painel tem 400 pixels de largura. Em uma janela com mais de 1100 pixels de largura, ele empurra a página para o lado. Com 1100 pixels de largura ou menos, ele cobre a página, **Esc** ou um clique fora dele o fecha, e você não pode usar a página nem o menu à esquerda atrás dele enquanto está aberto. Com 768 pixels ou menos, é uma folha que ocupa toda a largura da janela, fechada das mesmas formas.
- **Onde ele abre.** O painel começa fechado. Em uma tela com mais de 768 pixels de largura, ele reabre como você o deixou, o que a PlaidCloud salva para cada pessoa nesse aplicativo. Em um celular, ele sempre começa fechado.
- **Sua última conversa.** Quando você abre o aplicativo de novo, o painel mostra a sua última conversa nesse aplicativo, até as últimas 20 mensagens, e uma resposta que ainda estava sendo escrita continua. É somente a sua própria conversa nesse aplicativo, e somente depois de você ter aceitado o aviso sobre como o Weave usa seus dados. Ela é lembrada por 90 dias após a sua última pergunta no aplicativo. Se o aplicativo foi movido para outro projeto, ou você excluiu a conversa do chat do Weave na própria PlaidCloud, ela não volta. As respostas dela voltam como texto, sem as fontes nem as consultas.
- **Recomeçar.** O botão de ícone **New conversation** no cabeçalho do painel limpa a conversa, e a sua próxima pergunta inicia uma nova. Uma conversa que você limpou não volta quando você abre o aplicativo de novo. O botão não faz nada enquanto o Weave ainda está respondendo à sua última pergunta, e avisa isso; também não faz nada enquanto o aviso sobre como o Weave usa seus dados aguarda aceitação, ou quando o chat não pode ser usado.
- **Mudar de página.** A conversa pertence ao painel, não a uma página, então ela permanece quando você vai para outra página, quando você pressiona **Refresh** e quando uma execução termina. Cada pergunta diz ao Weave em qual página você está.
- **Impressão.** O botão e o painel não são impressos.

Os botões e as mensagens do próprio painel estão em alemão ou francês quando o idioma do navegador do visualizador o pede, como em [O que os visualizadores veem](#o-que-os-visualizadores-veem). Um aplicativo Dash não é alterado por nada disso.

## Adicionar o chat a um aplicativo Panel

A caixa de chat é `WeaveChat`, no módulo `plaidcloud_panel.weave` da imagem base do Panel (versão 0.11.6 ou posterior; o seletor de modelo exige a 0.11.7 ou posterior, a caixa que se oculta sozinha onde o Weave está desativado exige a 0.11.8, o ícone de cópia da resposta exige a 0.11.9, e a seta de envio que permanece desabilitada após uma resposta enquanto a caixa está vazia, a mensagem para um visualizador sem acesso aos dados e o nome do ícone de cópia em alemão e francês exigem a 0.11.11). Um aplicativo que não importa o módulo permanece inalterado, e o mesmo vale para um criado no [shell Mission Control](#ask-weave-em-um-aplicativo-criado-no-shell-mission-control), em que o chat já está no painel.

```python
import panel as pn
import plaidcloud_panel.weave as weave

pn.extension()

region = pn.widgets.Select(name="Region", options=["East", "West"])
chat = weave.WeaveChat(app_view=lambda: {"filters": {"region": region.value}})

pn.Row(region, chat).servable()
```

- `app_view` é opcional: um dict, ou uma função que retorna um, dizendo o que o visualizador está vendo. Consulte [Informe ao Weave o que o visualizador vê](#informe-ao-weave-o-que-o-visualizador-vê).
- `title`, quando você o define, é um cabeçalho acima da conversa. Não há nenhum por padrão.
- `inline=True` faz a caixa preencher o contêiner dela. Sem isso, a caixa tem 420 pixels de largura e 600 de altura.
- `widgets` substitui a linha de entrada da caixa. Um aplicativo que passa os próprios `widgets` não tem seletor de modelo, seja o que for que as configurações do aplicativo permitam. Consulte [Modelos premium](#modelos-premium).

Crie o chat uma vez por página, no script do aplicativo. Um segundo `WeaveChat` na mesma página é uma segunda caixa de chat em um único aplicativo.

Na imagem base 0.12.4 ou posterior, um `WeaveChat` que você mesmo coloca também mostra a última conversa do visualizador no aplicativo quando a página abre, com as mesmas condições do [painel](#ask-weave-em-um-aplicativo-criado-no-shell-mission-control). Ele não tem um botão **New conversation** próprio; você pode chamar `new_conversation()` do chat a partir de um botão seu.

## Adicionar o chat a um aplicativo Dash

A caixa de chat é `weave_chat`, no módulo `plaidcloud_dash_weave` da imagem base do Dash (versão 0.3.8 ou posterior; o seletor de modelo e o botão de cópia exigem a 0.3.9 ou posterior, que traz o Dash 3.4 ou posterior; a caixa que se oculta sozinha onde o Weave está desativado exige a 0.3.10, o botão de envio que permanece na parte inferior direita exige a 0.3.11, e a mensagem para um visualizador sem acesso aos dados exige a 0.3.12). A partir da 0.3.9, o chat exige o Dash 3.4 ou posterior; um aplicativo que fixa o Dash abaixo da 3.4 nos próprios requisitos deve remover a fixação. Chame-a uma vez, quando o módulo do aplicativo for importado: ela registra callbacks do Dash, portanto uma segunda chamada com o mesmo id os duplicaria.

```python
from dash import Dash, dcc, html
import plaidcloud_dash_weave as weave

app = Dash(__name__)
server = app.server

app.layout = html.Div([
    dcc.Store(id="view"),
    # your components, which write what the viewer is looking at to the "view" Store
    weave.weave_chat("weave", app_view_store="view"),
])
```

- O primeiro argumento é o id da caixa de chat.
- `app_view_store` é opcional: o id de um `dcc.Store` que guarda o que o visualizador está vendo. Consulte [Informe ao Weave o que o visualizador vê](#informe-ao-weave-o-que-o-visualizador-vê). Uma data no Store já precisa ser texto.
- A página guarda apenas as últimas 20 mensagens da conversa.

## Incorporar a nova imagem base

Um aplicativo recebe `WeaveChat`, `weave_chat` e o painel Ask Weave do shell Mission Control da imagem base dele, portanto um aplicativo compilado em uma imagem anterior precisa ser compilado na nova. Faça um push no branch do aplicativo ou clique no ícone **Recompilar** na linha dele. Um aplicativo recebe a imagem base atual da plataforma na próxima vez que é compilado ou publicado; um aplicativo em execução não é recompilado por causa dela. Consulte [Como usar um aplicativo Panel](/pt-br/guides/panel-apps/using/#como-recompilar-um-aplicativo-de-servidor) e [Como usar um aplicativo Dash](/pt-br/guides/dash-apps/using/#como-recompilar-um-aplicativo-dash).

## Informe ao Weave o que o visualizador vê

A visão é apenas uma dica, para que "esta região" ou "as linhas selecionadas" signifique algo. Ela tem três partes opcionais:

- `tab` — o nome da guia ou da página em que o visualizador está.
- `filters` — o nome de cada filtro e o valor dele, ou a lista de valores.
- `selection` — uma lista dos valores que o visualizador selecionou.

Um valor é texto, um número, um booleano ou nada. Em um aplicativo Panel, uma data ou hora também funciona, assim como valores NumPy e pandas e decimais. Em um aplicativo Dash, uma data já precisa ser texto. Qualquer outra coisa é omitida, com um aviso no log do aplicativo.

Mantenha a visão no que uma pergunta precisa. O Weave mantém apenas uma quantidade limitada dela: texto longo é cortado, assim como uma lista longa de filtros e uma lista longa de valores. Uma visão grande demais é recusada, e o chat diz ao visualizador para avisar o autor do aplicativo.

Se a função que retorna a visão gerar um erro, a pergunta é enviada sem a visão.

## Ativar o Weave para o aplicativo

O Weave fica desativado para um aplicativo até que alguém com acesso de edição ao projeto dele, e a função para editar aplicativos, o ative. As configurações pertencem a um aplicativo que já existe, portanto publique o aplicativo primeiro e atribua-o a um projeto. Um aplicativo que não pertence a nenhum projeto não pode usar o Weave.

Um aplicativo instalado pelo [Catálogo de aplicativos](/pt-br/guides/projects/app-catalog/#o-que-a-instalação-faz) chega com o Weave ativado quando seu pacote traz as configurações do Weave do publicador, exceto os limites. Uma versão publicada antes de os pacotes as trazerem é instalada com o Weave desativado. O Weave também permanece desativado quando nada dessas configurações sobra depois de associadas às do novo projeto, ou quando a instalação avisa que não conseguiu ativar o Weave. As etapas a seguir as alteram.

1. Abra **Aplicativos** e clique no ícone de **lápis** na linha do aplicativo.
2. Na seção **Weave**, marque **Permitir que os visualizadores perguntem ao Weave sobre este aplicativo**.
3. Escolha o que o Weave pode ler e defina os limites, conforme descrito a seguir.
4. Clique em **Salvar configurações do Weave**. A seção diz *Configurações do Weave salvas.*

A seção é salva separadamente. **Atualizar** não a salva e não recompila o aplicativo por causa dela, e **Atualizar** recusa com *As configurações do Weave têm alterações não salvas. Salve-as primeiro.* até que você salve ou desfaça suas edições.

Para desativar o Weave, desmarque a caixa de seleção e salve. Isso também limpa as configurações do Weave do aplicativo.

Mover o aplicativo para outro projeto, com o ícone de lápis e régua (Atribuir ao projeto…) na linha dele em **Aplicativos**, também desativa o Weave e limpa as configurações dele. Ative-o novamente para o novo projeto.

### Quem pode alterar as configurações

Somente alguém com acesso de edição ao projeto do aplicativo e a função para editar aplicativos pode ver e alterar as configurações, e somente enquanto o projeto não estiver bloqueado nem na lixeira. As configurações do Weave do aplicativo são enviadas somente a essa pessoa. Para todos os outros, a seção **Weave** fica oculta.

O bloqueio do próprio aplicativo não afeta a seção. Um aplicativo de servidor ou Dash bloqueado abre somente para leitura a partir do ícone de **lápis**, e quem pode alterar as configurações do Weave dele ainda pode salvá-las. Somente essa pessoa vê *As configurações do Weave são salvas separadamente e o bloqueio não as afeta.* Consulte [Como bloquear um aplicativo](/pt-br/guides/panel-apps/using/#como-bloquear-um-aplicativo).

### O que o Weave pode ler

| Campo | O que define |
|---|---|
| **Finalidade** | Para que serve o aplicativo, em até 500 caracteres. O Weave recusa uma pergunta que não tenha nada a ver com ela, nem com as tabelas, métricas e caminhos de análise que o aplicativo contém. |
| **Caminhos de análise** | Os caminhos de análise do projeto que o Weave pode usar. A tabela de cada caminho também está no escopo. |
| **Tabelas** | Mais tabelas do projeto que o Weave pode ler. |
| **Métricas** | As métricas do projeto que o Weave pode usar. Deixe vazio para permitir toda métrica que leia apenas as tabelas no escopo. Uma métrica criada a partir de outras métricas só conta quando essas também estão no escopo. |

Cada lista tem no máximo 100 itens. As listas mostram o projeto do próprio aplicativo: uma tabela, métrica ou caminho de outro projeto não pode ser adicionado. Cada lista abre em um campo de filtro: digite para restringi-la aos itens cujo nome contém o seu texto e clique em um item para adicioná-lo ou removê-lo. O clique altera somente esse item, e os itens que o filtro oculta mantêm a seleção.

O escopo só restringe. Cada visualizador continua vendo somente o que o próprio acesso ao projeto e a segurança em nível de linha permitem, e nada aqui amplia isso. O Weave em um aplicativo pode ler e consultar dados, e não altera nada. O Weave não pode executar uma consulta própria em uma tabela fora do escopo, nem descrevê-la. Uma métrica que você escolhe pode ler as próprias tabelas.

Um item salvo que foi excluído depois, ou movido para fora do projeto, deixa de ser oferecido ao Weave. Um item que você não consegue ver — um que o seu acesso oculta, ou um que foi excluído ou movido depois — permanece salvo, e a seção informa quantos são (por exemplo, *1 item salvo que você não vê foi mantido.*). Uma lista que a sua função não pode ler fica desabilitada e vazia, com a dica de ferramenta *Sua função não pode listá-los. Os itens salvos são mantidos.* Tudo o que estava salvo nela continua salvo.

### Prompts iniciais

**Perguntas iniciais (até 6)** são as perguntas que o chat oferece como botões: até seis, cada uma com no máximo 120 caracteres. **Sugerir a partir dos dados** preenche os campos vazios com as perguntas iniciais do resumo do Data Foundation do projeto, deixando de fora as que têm mais de 120 caracteres e as que já estão em um campo. Quando todos os campos estão preenchidos, a seção diz *Todas as perguntas iniciais estão preenchidas. Limpe uma para obter uma sugestão.* Um projeto sem resumo, ou com um resumo sem perguntas iniciais, diz *Este projeto não tem perguntas sugeridas.*

### Limites

Os dois limites são opcionais, e um limite em branco mantém em vigor os limites do próprio espaço de trabalho. Um valor só pode manter o aplicativo abaixo deles.

| Campo | Limite |
|---|---|
| **Perguntas por visualizador por hora** | Um número inteiro de 1 a 30. 30 é o máximo que qualquer pessoa pode perguntar ao Weave em uma hora, somando os aplicativos e o aplicativo móvel, portanto as perguntas de um visualizador em todos eles compartilham esse valor. |
| **Orçamento mensal deste aplicativo (USD)** | Um valor positivo, no máximo o limite mensal de IA do espaço de trabalho, se ele tiver um. Quando o espaço de trabalho pode usar modelos premium, o máximo é esse limite mais o orçamento premium dele. Ele é contado no mês do calendário em UTC, e uma resposta premium conta pelo valor cobrado do espaço de trabalho por ela. |

Um visualizador que atinge o limite por hora do próprio aplicativo vê *You've reached the hourly limit for Weave questions in this app. Try again later.* Um visualizador que atinge o limite compartilhado de 30 perguntas por hora vê *You've reached the hourly limit for Weave questions. Try again later.* Um aplicativo que usou todo o orçamento mensal informa aos visualizadores *Weave is paused for this app this month. Contact the app's owner.*

### Modelos premium

A PlaidCloud ainda não oferece modelos premium, portanto nenhum visualizador vê um seletor até que ofereça. Consulte [Modelos de IA](/pt-br/guides/ai-assistant/weave-ai-models/).

**Os visualizadores podem escolher um modelo premium** fica marcado em um aplicativo até que você o desmarque. Enquanto estiver marcado, um visualizador que pode usar um modelo premium pode escolhê-lo para uma pergunta, como descrito em [O que os visualizadores veem](#o-que-os-visualizadores-veem). Desmarque e salve, e os visualizadores do aplicativo recebem somente o modelo incluído do Weave, seja o que for que peçam.

O uso premium em um aplicativo conta para o orçamento premium do espaço de trabalho, definido em [Modelos de IA](/pt-br/guides/ai-assistant/weave-ai-models/), e para o orçamento mensal deste aplicativo. A observação sob a caixa de seleção que diz isso aparece somente enquanto a caixa está marcada. Um visualizador vê somente os modelos que tem permissão para usar, portanto um espaço de trabalho sem modelos premium, ou um visualizador sem nenhum ativado para ele, não mostra seletor de qualquer forma. Tampouco mostra seletor um espaço de trabalho cuja autorização de cobrança premium está ausente ou não corresponde aos termos e preços atuais da PlaidCloud.

## O que os visualizadores veem

Qualquer pessoa conectada que seja membro do projeto do aplicativo e tenha a permissão `analyze.connection.read` pode perguntar ao Weave nele. O chat os recebe com a finalidade do aplicativo e os prompts iniciais dele. Um membro sem essa permissão vê *You don't have access to the data behind Weave in this app. Ask the app owner.* no lugar; com uma imagem base anterior ao Panel 0.11.11 ou ao Dash 0.3.12, vê *Something went wrong. Try again.* ou *Weave didn't load. Reload the page to try again.*

Com a imagem base reformulada (Panel 0.11.9 ou posterior, Dash 0.3.11 ou posterior), o chat tem a aparência de um painel de chat simples. As perguntas do visualizador aparecem em um balão cinza à direita, e as respostas do Weave ocupam toda a largura. A caixa em que o visualizador digita tem a seta de envio dentro dela, na parte inferior direita, e os prompts iniciais ficam acima dela como pílulas. Em um aplicativo Panel (0.11.11 ou posterior), a seta permanece desabilitada enquanto a caixa está vazia, também logo após uma resposta. Um aplicativo Panel que passa os próprios `widgets` mantém a linha de entrada do próprio Panel.

Os botões e as mensagens do próprio chat, citados nesta página, estão em inglês. A exceção é um aplicativo Panel, em que ficam em alemão ou francês quando o idioma do navegador do visualizador, ou `?lang=de` ou `?lang=fr` na URL da página, o pede. O chat de um aplicativo Dash está sempre em inglês.

- **Antes da primeira pergunta.** A menos que já o tenham aceitado, por exemplo no aplicativo móvel, o chat mostra o aviso sobre como o Weave usa os dados deles, com um botão **Accept**. Um visualizador o aceita uma vez para cada versão do aviso. Consulte [Como o Weave usa seus dados](/pt-br/guides/ai-assistant/weave-data-use/).
- **Enquanto o Weave trabalha.** A caixa mostra o progresso dele e um botão **Stop waiting**. O Weave continua executando essa pergunta por até cerca de 250 segundos, então a pergunta seguinte pode encontrar *Weave is busy. Try again in a moment.*
- **A resposta.** Ela lista as fontes e quando os dados foram atualizados pela última vez, e **Show query** exibe cada consulta que o Weave executou. Um ícone de cópia na resposta copia o texto dela: em um aplicativo Panel como Markdown, em um aplicativo Dash como é exibido. O teclado o alcança com Tab, e Enter ou Espaço o aciona. Em um aplicativo Dash, a dica de ferramenta e o nome dele para leitores de tela mudam para **Copied** por cerca de dois segundos depois. Em um aplicativo Panel (0.11.11 ou posterior), a dica de ferramenta e o nome dele para leitores de tela estão em alemão ou francês quando o chat está.
- **Escolha de um modelo.** Quando o aplicativo permite e o espaço de trabalho tem modelos premium que o visualizador pode usar, um seletor na caixa em que ele digita os lista depois de **Default**, que é o modelo incluído do Weave. A escolha acompanha cada pergunta. Um visualizador sem modelo para escolher não vê seletor.
- **Quando o modelo escolhido não foi executado.** O Weave responde com o modelo incluído e um aviso acima da resposta diz o motivo, por exemplo *The workspace's premium AI budget for this month is used, so Weave used the included model. A workspace administrator can raise the budget.*
- **Desativado.** Se um administrador do espaço de trabalho desativou o chat do Weave em [Recursos de IA](/pt-br/guides/ai-assistant/weave-ai-features/), a caixa diz *Weave is turned off for this workspace.*
- **Fora do assunto.** O Weave responde *That's outside what this app's Weave can help with.* e, se o aplicativo tiver prompts iniciais, os lista depois de *Try asking, for example:*.

## Veja como um aplicativo é usado

Quando o Weave está ativado, a seção **Weave** mostra uma linha como *Últimos 30 dias: 12 perguntas, 2 recusadas. Este mês: US$ 0,84 gastos.* acima de **Salvar configurações do Weave**. As perguntas são as que o Weave respondeu. Uma pergunta recusada é aquela que o Weave rejeitou por não ter relação com o aplicativo, e ela é contada somente ali, então essa linha significa 12 respondidas e 2 recusadas. O gasto é o do mês do calendário em UTC, o mês ao qual o orçamento mensal é limitado.

O relatório de atividade do espaço de trabalho lista cada pergunta respondida feita por um membro como **Asked Weave in an app**, com o nome do aplicativo, e não lista as recusadas. Consulte [Get Workspace Usage](/pt-br/reference/workflow-steps/general/get-workspace-usage/).

## Próximos passos

- [Lendo dados e o usuário conectado](/pt-br/guides/panel-apps/accessing-data/) — como um aplicativo Panel lê dados como o visualizador dele.
- [Leitura de dados e do usuário conectado em um aplicativo Dash](/pt-br/guides/dash-apps/accessing-data/) — o mesmo para o Dash.
- [Como usar um aplicativo Panel](/pt-br/guides/panel-apps/using/) — status da compilação, bloqueio e edição de um aplicativo.
