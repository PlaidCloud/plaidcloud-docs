---
title: Adicionar o Weave a uma aplicação Panel ou Dash
description: Permita que quem abre uma aplicação Panel de servidor ou uma aplicação Dash faça perguntas ao Weave sobre os respetivos dados — o autor adiciona um componente, ou a estrutura Mission Control da aplicação já inclui o Weave como painel lateral, e os editores do projeto da aplicação escolhem o que o Weave pode ler e quanto pode ser usado.
sidebar:
  order: 5
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/guides/panel-apps/weave-in-apps.md
---

Uma aplicação Panel de servidor ou uma aplicação Dash pode ter uma caixa de chat do Weave. Os respetivos visualizadores fazem perguntas sobre os dados da aplicação em linguagem natural, e o Weave responde com base no que o proprietário da aplicação permite. Duas pessoas fazem-no funcionar:

| Quem | O que faz | Onde |
|---|---|---|
| O autor da aplicação | Adiciona a caixa de chat à aplicação, a menos que a aplicação seja criada sobre a estrutura Mission Control, que a tem incluída | O código da aplicação |
| Alguém com acesso de edição ao projeto da aplicação e a função para editar aplicações | Ativa o Weave para a aplicação e escolhe o que pode ler e quanto pode ser usado | A secção **Weave** da janela de edição da aplicação |

Uma aplicação criada sobre a estrutura Mission Control do PlaidCloud não exige trabalho ao respetivo autor: o chat é um painel que já lá está. Consulte [Perguntar ao Weave numa aplicação criada sobre a estrutura Mission Control](#perguntar-ao-weave-numa-aplicação-criada-sobre-a-estrutura-mission-control).

O Weave não responde enquanto o chat não estiver na aplicação (adicionado pelo respetivo autor, ou incluído na estrutura) e a secção **Weave** da aplicação não estiver ativada. Com a nova imagem base (Panel 0.11.8 ou posterior, Dash 0.3.10 ou posterior), a caixa de chat fica oculta numa aplicação cuja secção **Weave** está desativada. O Weave numa aplicação destina-se a aplicações Panel de servidor e a aplicações Dash. Uma aplicação WASM, executada apenas no navegador, não tem secção **Weave**, nem uma pré-visualização do Studio, que não mostra chat: o servidor recusa as definições do Weave para uma delas com *A preview is managed by Studio and cannot use Weave.*

## Perguntar ao Weave numa aplicação criada sobre a estrutura Mission Control

A estrutura Mission Control é `plaidcloud_panel.shell`, que uma aplicação inicia com `serve()` no respetivo `app.py`. Dá a uma aplicação a **Mission Control**, a **Setup** e as páginas próprias, e tem o Ask Weave em todas as páginas, como um painel à direita. O autor da aplicação não adiciona nada e não deve adicionar um segundo chat. Uma aplicação que cria o seu próprio esquema com `pcp.App` não é criada sobre a estrutura e continua a adicionar `WeaveChat`. Uma nova aplicação do Studio começa a partir de `pcp.App`, pelo que também adiciona `WeaveChat`. O painel, a conversa restaurada e **New conversation** precisam da imagem base do Panel 0.12.4 ou posterior, e o logótipo do Weave no botão precisa da 0.12.5.

- **Abrir o painel.** Clique no logótipo do Weave no cabeçalho da aplicação, ou prima **Ctrl+J** (**Cmd+J** num Mac), para abrir o painel **Ask Weave**. O cursor passa para a caixa onde escreve. Prima as mesmas teclas, ou clique no logótipo, para o fechar. A **Mission Control** não tem cartão **Ask Weave**.
- **Onde o Weave está desativado.** O botão e o painel não existem, e Ctrl+J ou Cmd+J faz o que o seu navegador faz. Ative o Weave conforme descrito em [Ativar o Weave na aplicação](#ativar-o-weave-na-aplicação).
- **O tamanho.** O painel tem 400 píxeis de largura. Numa janela com mais de 1100 píxeis de largura, desloca a página para o lado. Com 1100 píxeis de largura ou menos, cobre a página, **Esc** ou um clique fora dele fecha-o, e não pode usar a página nem o menu da esquerda por trás dele enquanto está aberto. Com 768 píxeis ou menos, é uma folha com a largura total da janela, fechada pelos mesmos meios.
- **Onde abre.** O painel começa fechado. Num ecrã com mais de 768 píxeis de largura, reabre como o deixou, o que o PlaidCloud guarda para cada pessoa nessa aplicação. Num telemóvel, começa sempre fechado.
- **A sua última conversa.** Quando volta a abrir a aplicação, o painel mostra a sua última conversa nessa aplicação, até às últimas 20 mensagens, e uma resposta que ainda estava a ser escrita continua. É apenas a sua própria conversa nessa aplicação, e só depois de ter aceitado o aviso sobre como o Weave usa os seus dados. É lembrada durante 90 dias após a sua última pergunta na aplicação. Se a aplicação entretanto passou para outro projeto, ou se eliminou a conversa a partir do chat do Weave no próprio PlaidCloud, não volta. As respostas voltam como texto, sem as respetivas fontes ou consultas.
- **Recomeçar.** O botão de ícone **New conversation** no cabeçalho do painel limpa a conversa, e a sua pergunta seguinte inicia uma nova. Uma conversa que limpou não volta quando abre a aplicação novamente. O botão não faz nada enquanto o Weave ainda está a responder à sua última pergunta, e indica-o; também não faz nada enquanto o aviso sobre como o Weave usa os seus dados aguarda aceitação, ou quando o chat não pode ser usado.
- **Mudar de página.** A conversa pertence ao painel, não a uma página, pelo que se mantém quando vai para outra página, quando prime **Refresh** e quando uma execução termina. Cada pergunta indica ao Weave em que página está.
- **Impressão.** O botão e o painel não são impressos.

Os botões e as mensagens do próprio painel estão em alemão ou francês quando o idioma do navegador do visualizador o pede, como em [O que os visualizadores veem](#o-que-os-visualizadores-veem). Uma aplicação Dash não é alterada por nada disto.

## Adicionar o chat a uma aplicação Panel

A caixa de chat é `WeaveChat`, no módulo `plaidcloud_panel.weave` da imagem base do Panel (versão 0.11.6 ou posterior; o seletor de modelo precisa da versão 0.11.7 ou posterior, a caixa ocultar-se sozinha quando o Weave está desativado precisa da 0.11.8, o ícone de cópia da resposta precisa da 0.11.9, e a seta de envio permanecer desativada após uma resposta enquanto a caixa está vazia, a mensagem a um visualizador sem acesso aos dados e o nome do ícone de cópia em alemão e francês precisam da 0.11.11). Uma aplicação que não importa o módulo não é afetada, tal como uma criada sobre a [estrutura Mission Control](#perguntar-ao-weave-numa-aplicação-criada-sobre-a-estrutura-mission-control), onde o chat já está no painel.

```python
import panel as pn
import plaidcloud_panel.weave as weave

pn.extension()

region = pn.widgets.Select(name="Region", options=["East", "West"])
chat = weave.WeaveChat(app_view=lambda: {"filters": {"region": region.value}})

pn.Row(region, chat).servable()
```

- `app_view` é opcional: um dicionário, ou uma função que devolve um, que indica o que o visualizador está a ver. Consulte [Indicar ao Weave o que o visualizador vê](#indicar-ao-weave-o-que-o-visualizador-vê).
- `title`, quando o define, é um cabeçalho acima da conversa. Por predefinição, não há nenhum.
- `inline=True` faz a caixa preencher o respetivo contentor. Sem esta opção, a caixa tem 420 píxeis de largura e 600 de altura.
- `widgets` substitui a linha de entrada da caixa. Uma aplicação que transmita os seus próprios `widgets` não tem seletor de modelo, sejam quais forem as definições da aplicação. Consulte [Modelos premium](#modelos-premium).

Crie o chat uma só vez por página, no script da aplicação. Um segundo `WeaveChat` na mesma página é uma segunda caixa de chat numa só aplicação.

Na imagem base 0.12.4 ou posterior, um `WeaveChat` que colocar também mostra a última conversa do visualizador na aplicação quando a página abre, com as mesmas condições do [painel](#perguntar-ao-weave-numa-aplicação-criada-sobre-a-estrutura-mission-control). Não tem um botão **New conversation** próprio; pode chamar `new_conversation()` do chat a partir de um botão seu.

## Adicionar o chat a uma aplicação Dash

A caixa de chat é `weave_chat`, no módulo `plaidcloud_dash_weave` da imagem base do Dash (versão 0.3.8 ou posterior; o seletor de modelo e o botão de cópia precisam da versão 0.3.9 ou posterior, que inclui o Dash 3.4 ou posterior; a caixa ocultar-se sozinha quando o Weave está desativado precisa da 0.3.10, o botão de envio permanecer no canto inferior direito precisa da 0.3.11, e a mensagem a um visualizador sem acesso aos dados precisa da 0.3.12). A partir da 0.3.9, o chat precisa do Dash 3.4 ou posterior; uma aplicação que fixe o Dash abaixo da 3.4 nos seus próprios requisitos tem de remover a fixação. Chame-a uma só vez, quando o módulo da aplicação é importado: regista callbacks do Dash, pelo que uma segunda chamada com o mesmo ID duplicá-los-ia.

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

- O primeiro argumento é o ID da caixa de chat.
- `app_view_store` é opcional: o ID de um `dcc.Store` que contém o que o visualizador está a ver. Consulte [Indicar ao Weave o que o visualizador vê](#indicar-ao-weave-o-que-o-visualizador-vê). Uma data no Store tem de já ser texto.
- A página guarda apenas as últimas 20 mensagens da conversa.

## Passar a usar a nova imagem base

Uma aplicação obtém `WeaveChat`, `weave_chat` e o painel Ask Weave da estrutura Mission Control a partir da respetiva imagem base, pelo que uma aplicação compilada numa imagem anterior precisa de ser compilada na nova. Faça push para o ramo da aplicação ou clique no ícone **Recompilar** na respetiva linha. Uma aplicação passa a usar a imagem base atual da plataforma na próxima vez que é compilada ou publicada; uma aplicação em execução não é recompilada por esse motivo. Consulte [Utilizar uma aplicação Panel](/pt-pt/guides/panel-apps/using/#recompilar-uma-aplicação-de-servidor) e [Utilizar uma aplicação Dash](/pt-pt/guides/dash-apps/using/#recompilar-uma-aplicação-dash).

## Indicar ao Weave o que o visualizador vê

A vista é apenas uma indicação, para que "esta região" ou "as linhas selecionadas" tenham significado. Tem três partes opcionais:

- `tab` — o nome do separador ou da página em que o visualizador se encontra.
- `filters` — o nome de cada filtro e o respetivo valor, ou a lista de valores.
- `selection` — uma lista dos valores que o visualizador selecionou.

Um valor é texto, um número, um booleano ou nada. Numa aplicação Panel, também funcionam uma data ou uma hora, tal como valores NumPy e pandas e decimais. Numa aplicação Dash, uma data tem de já ser texto. Tudo o resto é omitido, com um aviso no registo da aplicação.

Mantenha a vista limitada ao que uma pergunta precisa. O Weave mantém apenas uma quantidade limitada: o texto longo é cortado, tal como uma lista longa de filtros e uma lista longa de valores. Uma vista demasiado grande é recusada, e o chat pede ao visualizador que avise o autor da aplicação.

Se a função que devolve a vista gerar um erro, a pergunta é enviada sem a vista.

## Ativar o Weave na aplicação

O Weave está desativado para uma aplicação até alguém com acesso de edição ao respetivo projeto, e a função para editar aplicações, o ativar. As definições pertencem a uma aplicação que já existe, por isso publique primeiro a aplicação e atribua-a a um projeto. Uma aplicação que não pertence a nenhum projeto não pode usar o Weave.

Uma aplicação instalada a partir do [Catálogo de aplicações](/pt-pt/guides/projects/app-catalog/#o-que-a-instalação-faz) chega com o Weave ativado quando o seu pacote inclui as definições do Weave do editor, exceto os limites. Uma versão publicada antes de os pacotes as incluírem é instalada com o Weave desativado. O Weave também fica desativado quando não resta nada dessas definições depois de correspondidas às do novo projeto, ou quando a instalação avisa que não foi possível ativar o Weave. Os passos abaixo alteram-nas.

1. Abra **Aplicações** e clique no ícone de **lápis** na linha da aplicação.
2. Na secção **Weave**, marque **Permitir que os visualizadores questionem o Weave sobre esta aplicação**.
3. Escolha o que o Weave pode ler e defina os limites, conforme descrito abaixo.
4. Clique em **Guardar definições do Weave**. A secção diz *Definições do Weave guardadas.*

A secção é guardada em separado. **Atualizar** não a guarda nem recompila a aplicação por causa dela, e **Atualizar** recusa com *As definições do Weave têm alterações não guardadas. Guarde-as primeiro.* até guardar ou anular as suas edições.

Para desativar o Weave, desmarque a caixa de verificação e guarde. Isso também limpa as definições do Weave da aplicação.

Mover a aplicação para outro projeto, com o ícone de lápis e régua (Atribuir a projeto…) na respetiva linha em **Aplicações**, também desativa o Weave e limpa as respetivas definições. Ative-o novamente para o novo projeto.

### Quem pode alterar as definições

Só alguém com acesso de edição ao projeto da aplicação e a função para editar aplicações pode ver e alterar as definições, e só enquanto o projeto não estiver bloqueado nem no lixo. As definições do Weave da aplicação só são enviadas a essa pessoa. Para todos os outros, a secção **Weave** fica oculta.

O bloqueio da própria aplicação não afeta a secção. Uma aplicação de servidor ou Dash bloqueada abre só para leitura a partir do ícone de **lápis**, e quem pode alterar as respetivas definições do Weave continua a poder guardá-las. Só essa pessoa vê *As definições do Weave são guardadas em separado e o bloqueio não as afeta.* Consulte [Bloquear uma aplicação](/pt-pt/guides/panel-apps/using/#bloquear-uma-aplicação).

### O que o Weave pode ler

| Campo | O que define |
|---|---|
| **Finalidade** | Para que serve a aplicação, em até 500 carateres. O Weave recusa uma pergunta que nada tenha a ver com ela, nem com as tabelas, os indicadores e os caminhos de análise que a aplicação contém. |
| **Caminhos de análise** | Os caminhos de análise do projeto que o Weave pode usar. A tabela de cada caminho também fica no âmbito. |
| **Tabelas** | Mais tabelas do projeto que o Weave pode ler. |
| **Métricas** | Os indicadores do projeto que o Weave pode usar. Deixe vazio para permitir todos os indicadores que leem apenas as tabelas no âmbito. Um indicador construído a partir de outros indicadores só conta quando esses também estão no âmbito. |

Cada lista tem no máximo 100 itens. As listas mostram o projeto da própria aplicação: não é possível adicionar uma tabela, um indicador ou um caminho de outro projeto. Cada lista abre com um campo de filtro: escreva para a reduzir aos itens cujo nome contém o seu texto e, depois, clique num item para o adicionar ou remover. Clicar altera apenas esse item, e os itens que o filtro oculta mantêm a respetiva seleção.

O âmbito só restringe. Cada visualizador continua a ver apenas o que o respetivo acesso ao projeto e a segurança ao nível da linha permitem, e nada aqui o alarga. O Weave numa aplicação pode ler e consultar dados, e não altera nada. O Weave não pode executar uma consulta própria sobre uma tabela fora do âmbito, nem descrevê-la. Um indicador que escolha pode ler as suas próprias tabelas.

Um item guardado que tenha sido eliminado mais tarde, ou movido para fora do projeto, deixa de ser oferecido ao Weave. Um item que não consegue ver — porque o seu acesso o oculta, ou porque entretanto foi eliminado ou movido — permanece guardado, e a secção indica quantos são (por exemplo, *Foi mantido 1 item guardado que não consegue ver.*). Uma lista que a sua função não consegue ler fica desativada e vazia, com a descrição *A sua função não pode listá-los. Os itens guardados são mantidos.* Tudo o que estiver guardado nela continua guardado.

### Perguntas iniciais

**Perguntas iniciais (até 6)** são as perguntas que o chat oferece como botões: até seis, cada uma com no máximo 120 carateres. **Sugerir a partir dos dados** preenche os campos vazios com as perguntas iniciais do resumo do Data Foundation do projeto, deixando de fora as que tenham mais de 120 carateres e as que já estejam num campo. Quando todos os campos estão preenchidos, diz *Todas as perguntas iniciais estão preenchidas. Limpe uma para obter uma sugestão.* Um projeto sem resumo, ou com um resumo sem perguntas iniciais, diz *Este projeto não tem perguntas sugeridas.*

### Limites

Ambos os limites são opcionais, e um limite em branco mantém em vigor os limites da própria área de trabalho. Um valor só pode manter a aplicação abaixo deles.

| Campo | Limite |
|---|---|
| **Perguntas por visualizador por hora** | Um número inteiro de 1 a 30. 30 é o máximo que qualquer pessoa pode perguntar ao Weave numa hora a partir das aplicações e da aplicação móvel em conjunto, pelo que as perguntas de um visualizador em todas elas partilham esse valor. |
| **Orçamento mensal desta aplicação (USD)** | Um montante positivo, no máximo igual ao limite mensal de IA da área de trabalho, se existir. Quando a área de trabalho pode usar modelos premium, o máximo é esse limite mais o respetivo orçamento premium. É contado para o mês civil em UTC, e uma resposta premium conta pelo valor que é cobrado à área de trabalho. |

Um visualizador que atinja o limite horário da própria aplicação vê *You've reached the hourly limit for Weave questions in this app. Try again later.* Um visualizador que atinja o limite partilhado de 30 perguntas por hora vê *You've reached the hourly limit for Weave questions. Try again later.* Uma aplicação que tenha usado o respetivo orçamento mensal diz aos seus visualizadores *Weave is paused for this app this month. Contact the app's owner.*

### Modelos premium

A PlaidCloud ainda não oferece modelos premium, pelo que nenhum visualizador vê um seletor até que os ofereça. Consulte [Modelos de IA](/pt-pt/guides/ai-assistant/weave-ai-models/).

**Os leitores podem escolher um modelo premium** está marcada numa aplicação até a desmarcar. Enquanto estiver marcada, um visualizador que possa usar um modelo premium pode escolhê-lo para uma pergunta, conforme descrito em [O que os visualizadores veem](#o-que-os-visualizadores-veem). Desmarque-a e guarde, e os visualizadores da aplicação ficam apenas com o modelo incluído do Weave, seja o que for que peçam.

A utilização premium numa aplicação conta para o orçamento premium da área de trabalho, definido em [Modelos de IA](/pt-pt/guides/ai-assistant/weave-ai-models/), e para o orçamento mensal desta aplicação. A nota sob a caixa de verificação que o indica só aparece enquanto a caixa estiver marcada. Um visualizador só vê os modelos que lhe é permitido usar, pelo que uma área de trabalho sem modelos premium, ou um visualizador sem nenhum ativado para si, não mostra seletor em nenhum dos casos. O mesmo acontece numa área de trabalho cuja autorização de faturação premium esteja em falta ou não seja a dos termos e preços atuais da PlaidCloud.

## O que os visualizadores veem

Qualquer pessoa com sessão iniciada que seja membro do projeto da aplicação e tenha a permissão `analyze.connection.read` pode fazer perguntas ao Weave nela. O chat recebe-a com a finalidade da aplicação e as respetivas perguntas iniciais. Um membro sem essa permissão vê *You don't have access to the data behind Weave in this app. Ask the app owner.*; numa imagem base anterior ao Panel 0.11.11 ou ao Dash 0.3.12, vê *Something went wrong. Try again.* ou *Weave didn't load. Reload the page to try again.*

Com a imagem base renovada (Panel 0.11.9 ou posterior, Dash 0.3.11 ou posterior), o chat tem o aspeto de um painel de chat simples. As perguntas de um visualizador surgem numa bolha cinzenta à direita, e as respostas do Weave ocupam toda a largura. A caixa onde o visualizador escreve tem a seta de envio no interior, no canto inferior direito, e as perguntas iniciais ficam acima dela, como botões arredondados. Numa aplicação Panel (0.11.11 ou posterior), a seta permanece desativada enquanto a caixa estiver vazia, também logo a seguir a uma resposta. Uma aplicação Panel que transmita os seus próprios `widgets` mantém a linha de entrada do próprio Panel.

Os botões e as mensagens do próprio chat, citados nesta página, estão em inglês. A exceção é uma aplicação Panel, em que estão em alemão ou francês quando o idioma do navegador do visualizador, ou `?lang=de` ou `?lang=fr` no URL da página, o pede. O chat de uma aplicação Dash está sempre em inglês.

- **Antes da primeira pergunta.** A menos que já o tenham aceitado, por exemplo na aplicação móvel, o chat mostra o aviso sobre como o Weave usa os seus dados, com um botão **Accept**. Um visualizador aceita-o uma vez por cada versão do aviso. Consulte [Como o Weave utiliza os seus dados](/pt-pt/guides/ai-assistant/weave-data-use/).
- **Enquanto o Weave trabalha.** A caixa mostra o progresso e um botão **Stop waiting**. O Weave continua a processar essa pergunta durante cerca de 250 segundos, pelo que a pergunta seguinte pode deparar-se com *Weave is busy. Try again in a moment.*
- **A resposta.** Indica as respetivas fontes e quando os dados foram atualizados pela última vez, e **Show query** mostra cada consulta que o Weave executou. Um ícone de cópia na resposta copia o respetivo texto: numa aplicação Panel como Markdown, numa aplicação Dash tal como é apresentado. Um teclado chega a ele com Tab, e Enter ou Espaço premem-no. Numa aplicação Dash, a sua descrição e o nome para leitores de ecrã passam a **Copied** durante cerca de dois segundos depois. Numa aplicação Panel (0.11.11 ou posterior), a sua descrição e o nome para leitores de ecrã estão em alemão ou francês quando o chat está.
- **Escolher um modelo.** Quando a aplicação o permite e a área de trabalho tem modelos premium que o visualizador pode usar, um seletor na caixa onde escreve lista-os a seguir a **Default**, que é o modelo incluído do Weave. A escolha acompanha cada pergunta. Um visualizador sem modelo para escolher não vê seletor.
- **Quando o modelo escolhido não foi executado.** O Weave responde com o modelo incluído e um aviso acima da resposta explica porquê, por exemplo *The workspace's premium AI budget for this month is used, so Weave used the included model. A workspace administrator can raise the budget.*
- **Desativado.** Se um administrador da área de trabalho tiver desativado o chat do Weave em [Funcionalidades de IA](/pt-pt/guides/ai-assistant/weave-ai-features/), a caixa diz *Weave is turned off for this workspace.*
- **Fora do tema.** O Weave responde *That's outside what this app's Weave can help with.* e, se a aplicação tiver sugestões iniciais, lista-as depois de *Try asking, for example:*.

## Ver como uma aplicação é utilizada

Depois de o Weave estar ativado, a secção **Weave** mostra uma linha como *Últimos 30 dias: 12 perguntas, 2 recusadas. Este mês: 0,84 USD gastos.* acima de **Guardar definições do Weave**. As perguntas são as que o Weave respondeu. Uma pergunta recusada é uma que o Weave rejeitou por não ter relação com a aplicação, e só é contada aqui, pelo que essa linha significa 12 respondidas e 2 recusadas. A despesa refere-se ao mês civil em UTC, o mês a que o orçamento mensal está sujeito.

O relatório de atividade da área de trabalho lista cada pergunta respondida que um membro fez como **Asked Weave in an app**, com o nome da aplicação, e não lista as recusadas. Consulte o passo [Get Workspace Usage](/pt-pt/reference/workflow-steps/general/get-workspace-usage/).

## Passos seguintes

- [Ler dados e o utilizador com sessão iniciada](/pt-pt/guides/panel-apps/accessing-data/) — como uma aplicação Panel lê dados como o respetivo visualizador.
- [Ler dados e o utilizador com sessão iniciada numa aplicação Dash](/pt-pt/guides/dash-apps/accessing-data/) — o mesmo para o Dash.
- [Utilizar uma aplicação Panel](/pt-pt/guides/panel-apps/using/) — estado da compilação, bloqueio e edição de uma aplicação.
