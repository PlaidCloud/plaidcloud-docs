---
title: Adicionar o Weave a um aplicativo Panel ou Dash
description: Permita que as pessoas que abrem um aplicativo Panel de servidor ou um aplicativo Dash perguntem ao Weave sobre os dados dele — o autor adiciona um componente, e os editores do projeto do aplicativo escolhem o que o Weave pode ler e quanto ele pode ser usado.
sidebar:
  order: 5
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/guides/panel-apps/weave-in-apps.md
---

Um aplicativo Panel de servidor ou um aplicativo Dash pode ter uma caixa de chat do Weave. Os visualizadores fazem perguntas sobre os dados do aplicativo em linguagem natural, e o Weave responde a partir do que o proprietário do aplicativo permite. Duas pessoas fazem isso funcionar:

| Quem | O que faz | Onde |
|---|---|---|
| O autor do aplicativo | Adiciona a caixa de chat ao aplicativo | O código do aplicativo |
| Alguém com acesso de edição ao projeto do aplicativo | Ativa o Weave para o aplicativo e escolhe o que ele pode ler e quanto pode ser usado | A seção **Weave** da janela de edição do aplicativo |

Nada aparece até que as duas etapas sejam concluídas: uma caixa de chat em um aplicativo cuja seção **Weave** está desativada diz *O Weave não está ativado para este aplicativo.* O Weave em um aplicativo é para aplicativos Panel de servidor e aplicativos Dash. Um aplicativo somente de navegador (WASM) não tem a seção **Weave**.

## Adicionar o chat a um aplicativo Panel

A caixa de chat é `WeaveChat`, no módulo `plaidcloud_panel.weave` da imagem base do Panel (versão 0.11.6 ou posterior). Um aplicativo que não importa o módulo permanece inalterado.

```python
import panel as pn
import plaidcloud_panel.weave as weave

pn.extension()

region = pn.widgets.Select(name="Region", options=["East", "West"])
chat = weave.WeaveChat(app_view=lambda: {"filters": {"region": region.value}})

pn.Row(region, chat).servable()
```

- `app_view` é opcional: um dict, ou uma função que retorna um, dizendo o que o visualizador está vendo. Consulte [Informe ao Weave o que o visualizador vê](#informe-ao-weave-o-que-o-visualizador-vê).
- `title` dá o título da caixa. Ele é **Weave**, a menos que você defina outro.
- `inline=True` faz a caixa preencher o contêiner dela. Sem isso, a caixa tem 420 pixels de largura e 600 de altura.

Crie o chat uma vez por página, no script do aplicativo. Um segundo `WeaveChat` na mesma página é uma segunda caixa de chat em um único aplicativo.

## Adicionar o chat a um aplicativo Dash

A caixa de chat é `weave_chat`, no módulo `plaidcloud_dash_weave` da imagem base do Dash (versão 0.3.8 ou posterior). Chame-a uma vez, quando o módulo do aplicativo for importado: ela registra callbacks do Dash, portanto uma segunda chamada com o mesmo id os duplicaria.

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

Um aplicativo recebe `WeaveChat` ou `weave_chat` da imagem base dele, portanto um aplicativo compilado em uma imagem anterior precisa ser compilado na nova. Faça um push no branch do aplicativo ou escolha **Recompilar** na linha dele. Consulte [Como usar um aplicativo Panel](/pt-br/guides/panel-apps/using/#como-recompilar-um-aplicativo-de-servidor) e [Como usar um aplicativo Dash](/pt-br/guides/dash-apps/using/#como-recompilar-um-aplicativo-dash).

## Informe ao Weave o que o visualizador vê

A visão é apenas uma dica, para que "esta região" ou "as linhas selecionadas" signifique algo. Ela tem três partes opcionais:

- `tab` — o nome da guia ou da página em que o visualizador está.
- `filters` — o nome de cada filtro e o valor dele, ou a lista de valores.
- `selection` — uma lista dos valores que o visualizador selecionou.

Um valor é texto, um número, um booleano ou nada. Em um aplicativo Panel, uma data ou hora também funciona, assim como valores NumPy e pandas e decimais. Em um aplicativo Dash, uma data já precisa ser texto. Qualquer outra coisa é omitida, com um aviso no log do aplicativo. O Weave mantém:

| Parte | Mantido |
|---|---|
| `tab` | Os primeiros 100 caracteres |
| Um valor de texto ou o nome de um filtro | Os primeiros 200 caracteres |
| `filters` | Os primeiros 50 filtros |
| Valores de um filtro e `selection` | Os primeiros 100 de cada |
| A visão inteira | No máximo 8 KB. Uma visão maior é recusada, e o chat diz *Este aplicativo enviou ao Weave configurações que ele não consegue ler. Avise o autor do aplicativo.* |

Se a função que retorna a visão gerar um erro, a pergunta é enviada sem a visão.

## Ativar o Weave para o aplicativo

O Weave fica desativado para um aplicativo até que alguém com acesso de edição ao projeto dele o ative. As configurações pertencem a um aplicativo que já existe, portanto publique o aplicativo primeiro e atribua-o a um projeto. Um aplicativo que não pertence a nenhum projeto não pode usar o Weave.

1. Abra **Aplicativos** e clique no ícone de **lápis** na linha do aplicativo.
2. Na seção **Weave**, marque **Permitir que os visualizadores perguntem ao Weave sobre este aplicativo**.
3. Escolha o que o Weave pode ler e defina os limites, conforme descrito a seguir.
4. Clique em **Salvar configurações do Weave**. A seção diz *Configurações do Weave salvas.*

A seção é salva separadamente. **Atualizar** não a salva e não recompila o aplicativo por causa dela, e **Atualizar** recusa com *As configurações do Weave têm alterações não salvas. Salve-as primeiro.* até que você salve ou desfaça suas edições.

Para desativar o Weave, desmarque a caixa de seleção e salve. Isso também limpa as configurações do Weave do aplicativo.

### Quem pode alterar as configurações

Somente alguém com acesso de edição ao projeto do aplicativo pode alterar as configurações, e somente enquanto o projeto não estiver bloqueado nem na lixeira. As configurações do Weave do aplicativo são enviadas somente a essa pessoa. Para todos os outros, a seção fica desabilitada e diz *Você não pode alterar as configurações do Weave deste aplicativo.*

O bloqueio do próprio aplicativo não afeta a seção. Um aplicativo de servidor ou Dash bloqueado abre somente para leitura a partir do ícone de **lápis**, com *As configurações do Weave são salvas separadamente e o bloqueio não as afeta.*, e as configurações do Weave dele ainda podem ser salvas. Consulte [Como bloquear um aplicativo](/pt-br/guides/panel-apps/using/#como-bloquear-um-aplicativo).

### O que o Weave pode ler

| Campo | O que define |
|---|---|
| **Finalidade** | Para que serve o aplicativo, em até 500 caracteres. O Weave recusa uma pergunta que não tenha nada a ver com ela, nem com as tabelas, métricas e caminhos de análise que o aplicativo contém. |
| **Caminhos de análise** | Os caminhos de análise do projeto que o Weave pode usar. A tabela de cada caminho também está no escopo. |
| **Tabelas** | Mais tabelas do projeto que o Weave pode ler. |
| **Métricas** | As métricas do projeto que o Weave pode usar. Deixe vazio para permitir toda métrica que leia apenas as tabelas no escopo. Uma métrica criada a partir de outras métricas só conta quando essas também estão no escopo. |

Cada lista tem no máximo 100 itens. As listas mostram o projeto do próprio aplicativo: uma tabela, métrica ou caminho de outro projeto não pode ser adicionado.

O escopo só restringe. Cada visualizador continua vendo somente o que o próprio acesso ao projeto e a segurança em nível de linha permitem, e nada aqui amplia isso. O Weave em um aplicativo pode ler e consultar dados, e não altera nada. Uma consulta que lê uma tabela fora do escopo é recusada com *Essa tabela não faz parte deste aplicativo.*

Um item salvo que foi excluído depois, ou movido para fora do projeto, deixa de ser oferecido ao Weave. Um item que você não consegue ver por causa do seu próprio acesso permanece no escopo quando você salva, e a seção informa quantos são (por exemplo, *1 item salvo que você não pode ver foi mantido.*).

### Prompts iniciais

**Starter prompts (up to 6)** são as perguntas que o chat oferece como botões: até seis, cada uma com no máximo 120 caracteres. **Sugerir a partir dos dados** preenche os campos vazios com as perguntas iniciais do resumo do Data Foundation do projeto. Um projeto sem esse resumo diz *Este projeto não tem perguntas sugeridas.*

### Limites

Os dois limites são opcionais, e um limite em branco mantém em vigor os limites do próprio espaço de trabalho. Um valor só pode manter o aplicativo abaixo deles.

| Campo | Limite |
|---|---|
| **Perguntas por visualizador por hora** | Um número inteiro de 1 a 30. 30 é o máximo que qualquer pessoa pode perguntar ao Weave por REST em uma hora (o aplicativo móvel pergunta da mesma forma), portanto as perguntas de um visualizador em todos eles compartilham esse valor. |
| **Orçamento mensal deste aplicativo (USD)** | Um valor positivo, no máximo o limite mensal de IA do espaço de trabalho, se ele tiver um. Ele é contado no mês do calendário em UTC. |

Um visualizador que atinge um limite vê *Você atingiu o limite por hora de perguntas ao Weave neste aplicativo. Tente novamente mais tarde.* Um aplicativo que usou todo o orçamento mensal informa aos visualizadores *O Weave está pausado para este aplicativo neste mês. Entre em contato com o proprietário do aplicativo.*

## O que os visualizadores veem

Qualquer pessoa que possa abrir o aplicativo pode perguntar ao Weave nele, ou seja, um membro do projeto do aplicativo. O chat os recebe com a finalidade do aplicativo e os prompts iniciais dele.

- **Primeira pergunta.** O Weave mostra o aviso sobre como usa os dados deles, com um botão **Aceitar**. Um visualizador o aceita uma vez para cada versão do aviso. Consulte [Como o Weave usa seus dados](/pt-br/guides/ai-assistant/weave-data-use/).
- **Enquanto o Weave trabalha.** A caixa mostra o progresso dele e um botão **Stop waiting**. O Weave continua executando essa pergunta por até cerca de 250 segundos, então a pergunta seguinte pode encontrar *O Weave está ocupado. Tente novamente em instantes.*
- **A resposta.** Ela lista as fontes e quando os dados foram atualizados pela última vez, e **Show query** exibe cada consulta que o Weave executou.
- **Desativado.** Se um administrador do espaço de trabalho desativou o chat do Weave em [Recursos de IA](/pt-br/guides/ai-assistant/weave-ai-features/), a caixa diz *O Weave está desativado para este espaço de trabalho.*

## Veja como um aplicativo é usado

Quando o Weave está ativado, a seção **Weave** termina com uma linha como *Últimos 30 dias: 12 perguntas, 2 recusadas. Este mês: US$ 0,84 gastos.* Uma pergunta recusada é aquela que o Weave rejeitou por não ter relação com o aplicativo. O gasto é o do mês do calendário em UTC, o mês ao qual o orçamento mensal é limitado.

O relatório de atividade do espaço de trabalho lista cada pergunta como **Asked Weave in an app**, com o nome do aplicativo. Consulte [Get Workspace Usage](/pt-br/reference/workflow-steps/general/get-workspace-usage/).

## Próximos passos

- [Lendo dados e o usuário conectado](/pt-br/guides/panel-apps/accessing-data/) — como um aplicativo Panel lê dados como o visualizador dele.
- [Leitura de dados e do usuário conectado em um aplicativo Dash](/pt-br/guides/dash-apps/accessing-data/) — o mesmo para o Dash.
- [Como usar um aplicativo Panel](/pt-br/guides/panel-apps/using/) — status da compilação, bloqueio e edição de um aplicativo.
