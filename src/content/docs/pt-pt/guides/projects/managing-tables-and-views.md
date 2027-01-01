---
title: Gerir tabelas e vistas
description: Gira tabelas e vistas em projetos do PlaidCloud, incluindo a criação, a configuração, as permissões e a organização dos objetos de dados.
sidebar:
  order: 3
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/guides/projects/managing-tables-and-views.md
---

O PlaidCloud permite organizar e gerir tabelas, incluindo etiquetas. As tabelas estão disponíveis para todos os fluxos de trabalho de um projeto e dispõem de muitas ferramentas e opções.


Além das tabelas, o PlaidCloud também oferece Vistas baseadas nos dados das tabelas. A utilização de Vistas permite atualizações instantâneas quando ocorrem alterações nas tabelas subjacentes, além de poupar espaço de armazenamento de dados.



As opções incluem:


* A mesma tabela pode existir em vários caminhos da hierarquia (hierarquias alternativas)
* As tabelas podem ser etiquetadas para facilitar a pesquisa e a inclusão em processos do PlaidCloud
* As tabelas podem ter versões
* As tabelas podem ser publicadas para ficarem disponíveis para Visualizações de painéis de controlo

O PlaidCloud utiliza um sistema baseado em caminhos para organizar as tabelas, tal como se navega por uma série de pastas, o que permite uma organização mais flexível e lógica das tabelas. Com este sistema, as tabelas podem ser movidas dentro de uma hierarquia, ou é possível criar várias referências a uma mesma tabela a partir de diferentes locais da hierarquia (hierarquias alternativas). A capacidade de gerir tabelas com este método permite que a estrutura reflita as necessidades operacionais, de relato e de controlo.



## Encontrar tabelas


Utilize **Filtro** na parte inferior da lista, junto à contagem de linhas, para pesquisar nomes e etiquetas de tabelas. Prima **/** ou Ctrl/Cmd+F para ir diretamente para ele. O mesmo filtro aplica-se à árvore e à lista simplificada. O seletor **Todos | Publicado** junto ao filtro limita a lista às tabelas publicadas; está definido como **Todos** por predefinição e aplica-se tanto à árvore como à lista simples.


### Por fluxo de trabalho

A pasta **Por fluxo de trabalho** no final do separador **Tabelas** agrupa as tabelas sob cada fluxo de trabalho que as lê ou escreve. Abra um fluxo de trabalho para ver as suas tabelas. A pasta é uma vista das mesmas tabelas, pelo que não pode mover nem copiar nada a partir dela.


### Por coluna

Selecione **Procurar coluna** na barra de ferramentas do separador **Tabelas** para encontrar as tabelas que têm uma coluna com um determinado nome. A pesquisa lê os nomes das colunas, não os dados, pelo que é rápida, e só encontra tabelas que já foram criadas. A janela abre na última pesquisa que executou nesse projeto desde que abriu o projeto, se tiver executado alguma.

Escreva pelo menos dois carateres e os resultados são atualizados à medida que escreve, ou prima Enter para pesquisar de imediato. Quando os resultados do que escreveu estiverem a ser apresentados, Enter na caixa de pesquisa seleciona a tabela realçada, tal como numa linha. Escolha como o nome é correspondido:

* **Exato** — o nome completo da coluna, sem distinguir maiúsculas de minúsculas
* **Contém** — parte do nome da coluna, sem distinguir maiúsculas de minúsculas. Esta é a predefinição.
* **Aproximado** — nomes parecidos, ignorando maiúsculas e minúsculas, espaços, carateres de sublinhado e outros separadores, e tolerando pequenos erros de escrita. As correspondências mais próximas vêm primeiro.

A janela memoriza a correspondência que escolheu por último nesse navegador. Enquanto a caixa de pesquisa está vazia, lista as suas últimas cinco pesquisas no projeto nesse navegador; selecione uma para a executar novamente. Uma pesquisa conta como executada e entra na lista quando prime Enter, a seleciona na lista ou atua sobre os respetivos resultados.

Cada tabela correspondente ocupa uma linha, com o seu nome, o seu caminho e as três primeiras colunas correspondentes. A linha acima dos resultados conta as tabelas encontradas até ao momento enquanto a pesquisa decorre. Quando nada corresponde com **Exato** ou **Contém**, selecione **Tentar Aproximado?** para pesquisar novamente com **Aproximado**. Se a pesquisa falhar ou parar antes do fim, selecione **Tentar novamente**. Quando não foi possível ler as colunas de algumas tabelas, os resultados indicam que podem estar incompletos.

Quando os resultados incluem mais do que um nome de coluna, chips acima da lista indicam até 12 deles, os mais comuns primeiro, cada um com o número de tabelas que o têm. Selecione um chip para listar apenas as tabelas com essa coluna e selecione-o novamente para as listar todas.

Expanda uma linha para ver:

* **Colunas correspondentes** — cada coluna correspondente, com o seu tipo quando este é texto, inteiro, número, data, timestamp ou booleano. Uma coluna apresentada na cor de aviso tem um tipo diferente noutras tabelas dos resultados; passe o rato sobre ela para ver os tipos.
* **Alimentada por** — as tabelas lidas pelos passos que gravam esta tabela, cada uma com o nome do passo
* **Alimenta** — as tabelas gravadas pelos passos que leem esta tabela, cada uma com o nome do passo

Só são listados os passos do mesmo projeto.

Para atuar sobre os resultados:

* Faça duplo clique numa linha, ou prima Enter sobre ela, para fechar a janela e selecionar essa tabela no separador **Tabelas**. Se uma pesquisa de colunas apresentada na árvore ou o seletor **Todos | Publicado** ocultar a tabela, é limpo e uma mensagem avisa-o. Prima Ctrl+Enter, ou Cmd+Enter num Mac, para abrir a tabela no Explorador de tabelas. As teclas de seta para cima e para baixo na caixa de pesquisa movem-se entre as linhas.
* Selecione **Mostrar na árvore** para restringir a árvore e a lista simples às tabelas dos resultados, ou às tabelas do chip selecionado, e abrir as pastas da árvore que as contêm. Um chip acima da lista indica a pesquisa e conta as respetivas tabelas. Selecione o chip para abrir a pesquisa novamente, ou o × nele para mostrar todas as tabelas. Atualizar o separador **Tabelas** executa a pesquisa novamente.
* Selecione **Copiar** para copiar as tabelas listadas, uma por linha, com o nome, o caminho, as colunas correspondentes e os respetivos tipos de cada tabela separados por tabulações.

**Mostrar na árvore** e **Copiar** ficam disponíveis quando a pesquisa termina com pelo menos uma tabela.

Um assistente de IA ligado através do MCP encontra as mesmas tabelas com `table_find(column=...)`. Faz corresponder o nome completo, parte dele, o início ou o fim, ou nomes parecidos com `column_match='fuzzy'`, e devolve os tipos das colunas correspondentes e, numa correspondência aproximada, quão próxima é a melhor coluna.


### Pesquisar valores

Para descobrir que tabelas contêm um valor, escolha **Pesquisar valores nos dados… (lento)** no menu **Ações** do separador **Tabelas**, ou clique com o botão direito do rato numa tabela e escolha-o para procurar apenas nessa tabela. Introduza o valor, escolha **Contém** para corresponder a parte de um valor e selecione **Pesquisar**. Cada tabela que contém o valor é listada com as colunas em que aparece e alguns dos valores correspondentes. Faça duplo clique numa tabela, ou prima Enter sobre ela, para a abrir no Explorador de tabelas. Uma coluna abre a tabela filtrada pelas linhas correspondentes.

Antes de pesquisar, tenha em atenção que:

* A pesquisa lê todas as linhas de todas as tabelas pesquisadas, pelo que pode ser muito lenta e utilizar muitos recursos do armazém de dados. A janela avisa-o e os botões de pesquisa permanecem desativados até uma pesquisa terminar.
* Só vê linhas que já poderia abrir. A segurança ao nível da linha aplica-se a todas as pesquisas.
* O histórico de consultas do seu armazém de dados regista os valores que pesquisa.
* A pesquisa abrange as colunas de texto das tabelas. As tabelas que não foram criadas são ignoradas e indicadas num aviso.
* Os resultados chegam em páginas. Quando a linha de estado indica que a pesquisa parou antes do fim, escolha **Pesquisar mais** para continuar com as tabelas ainda não pesquisadas.

Um assistente de IA ligado através do MCP utiliza `table_value_search`. Devolve as tabelas e as colunas que contêm o valor, nunca os próprios valores. Quando pede ao assistente de IA num projeto que encontre um valor, o Weave envia os nomes das tabelas e das colunas correspondentes ao fornecedor do modelo de linguagem.



## Importar um ficheiro CSV

**Para transformar um ficheiro CSV numa nova tabela neste projeto:**

1. Arraste o ficheiro do seu computador para a lista **Tabelas** do projeto, ou escolha **Novo** > **Tabela a partir de ficheiro CSV** na barra de ferramentas e largue o ficheiro na caixa ou clique em **Escolher um ficheiro CSV**.
2. O PlaidCloud carrega o ficheiro para a sua **Personal Temp Drive**, ou para a **Temp Drive** da área de trabalho se não tiver uma, e importa-o para uma nova tabela no nível superior da lista, com o nome do ficheiro: `Sales Data.csv` passa a `sales_data`. Se o projeto já tiver uma tabela com esse nome, a nova recebe um número, como `sales_data_2`.
3. A lista é atualizada com a nova tabela selecionada e **Os seus dados num relance** abre-se sobre ela. Consulte [Comece com o seu próprio CSV](/pt-pt/get-started/quickstart/#comece-com-o-seu-próprio-csv) para ver o que o painel mostra.

Só são aceites ficheiros terminados em `.csv`. É necessária permissão para criar tabelas e para escrever no armazenamento de documentos, e um projeto bloqueado não aceita um CSV até ser desbloqueado. Se a importação falhar, a janela indica o motivo e o projeto fica como estava. O PlaidCloud elimina o ficheiro carregado da unidade temporária assim que a importação termina, tenha ou não tido êxito; se tal não acontecer, a unidade temporária elimina-o ao fim de um dia. Uma importação que não obtém resposta, porque a ligação foi interrompida ou excedeu o tempo limite, ou foi devolvido um erro de gateway sem a mensagem própria do PlaidCloud, mantém o ficheiro carregado, uma vez que a importação ainda pode terminar; a unidade temporária elimina-o ao fim de um dia.

## Mover


**Para mover uma tabela:**


1. Arraste-a para a pasta onde pretende que fique localizada

Para mover uma tabela para o nível superior do projeto, arraste-a para o espaço vazio abaixo da última linha. Nos seletores de pastas, `/` é o nível superior do projeto.

## Mudar o nome


**Para mudar o nome de uma tabela:**


1. Clique com o botão direito do rato na tabela
2. Selecione a opção de mudar o nome
3. Escreva o novo nome e guarde-o
4. A tabela passa a ter o novo nome, mas mantém o identificador único original.

## Limpar


**Para limpar uma tabela:**


1. Clique com o botão direito do rato na tabela
2. Escolha **Limpar tabela**



## Eliminar


**Para eliminar uma tabela:**


1. Selecione as tabelas na hierarquia
2. Abra **Ações** e escolha **Eliminar tabela(s) selecionada(s)**
3. A operação de eliminação verifica se a tabela está a ser utilizada por passos de fluxos de trabalho ou Vistas. Se estiver, é-lhe pedido que remova essas associações antes de a eliminação poder ocorrer.
4. As tabelas que não estão a ser utilizadas aparecem em **Confirmar eliminação da tabela**, cada uma pelo nome com as pastas em que está arquivada, como *Sales (em /Finance, /Archive)*. Uma tabela arquivada em várias pastas é listada e eliminada uma só vez. Clique em **Eliminar tabelas** para as eliminar.

*Nota: também pode forçar a eliminação da(s) tabela(s). A eliminação forçada da(s) tabela(s) deixa as referências quebradas, pelo que deve ser utilizada com moderação.*


### Última leitura

A janela de eliminação que abre para uma tabela que está em utilização mostra quando a tabela foi lida pela última vez, por exemplo **Last read 3 days ago by** uma pessoa ou um passo, para que possa distinguir uma tabela que ninguém utiliza de uma que ainda está em utilização. O PlaidCloud obtém esta informação do histórico de consultas do próprio armazém de dados e exclui as leituras feitas pelas suas próprias tarefas de manutenção.

| Armazém de dados | O que é necessário |
| --- | --- |
| Snowflake | As leituras provêm do Access History, que o Snowflake regista com um atraso de até cerca de 3 horas. A função da ligação precisa da função de base de dados `SNOWFLAKE.GOVERNANCE_VIEWER` (`IMPORTED PRIVILEGES` na base de dados `SNOWFLAKE` também funciona). A edição Standard do Snowflake não tem Access History. |
| Databricks | As leituras provêm da tabela de linhagem, que o Databricks também regista com atraso, pelo que uma leitura recente pode ainda não aparecer. A identidade da ligação precisa de `USE CATALOG` em `system`, `USE SCHEMA` em `system.access` e `SELECT` em `system.access.table_lineage`. |
| PlaidCloud Lakehouse | As leituras provêm do histórico de consultas do próprio Lakehouse, guardado durante 90 dias, e não é preciso conceder nada. O registo começa à medida que cada área de trabalho é atualizada, pelo que uma leitura anterior a esse momento não é contada. Uma vista regista apenas o seu próprio nome, pelo que uma leitura através de uma vista não conta como leitura das tabelas subjacentes. |

Quando liga o seu armazém de dados, [a verificação da ligação](/pt-pt/guides/connections/external-lakehouse/#3-verificar-e-depois-utilizar) recomenda quaisquer destas permissões que estejam em falta, cada uma com a instrução a executar. São recomendadas, não obrigatórias: sem elas, o armazém de dados liga-se e a janela mostra **Read history incomplete**.

Quando o PlaidCloud não consegue ler o histórico completo, a linha indica **Read history incomplete** e nunca comunica “sem leituras” em seu lugar. Qualquer pessoa com acesso SQL direto ao seu armazém de dados pode definir uma etiqueta de sessão que altera a forma como as suas próprias leituras são identificadas.

Um assistente de IA ligado através do MCP obtém a mesma resposta a partir de `table_describe(include=['last_read'])`.



## Ver as colunas de uma tabela


Selecionar uma tabela abre o respetivo painel de detalhes. A sua secção **Colunas** lista cada coluna com o respetivo **Tipo** e **Descrição**, vindo a descrição de **Propriedades da coluna**. Aponte para uma linha para ler uma descrição longa na íntegra.

Uma tabela que não está atualmente no armazém de dados, porque os seus dados expiraram ou nenhum passo a criou, não tem colunas para listar. A secção indica-o e mostra quantas colunas a tabela tem. Execute um passo que escreva a tabela para listar as colunas.


## Ver onde uma tabela é utilizada


Selecionar uma tabela abre o respetivo painel de detalhes, que lista os passos de fluxo de trabalho que lhe tocam:


* **Tabela criada por** — passos que escrevem na tabela
* **A tabela contribui para** — passos que leem dela
* **Pode referenciar esta tabela** — passos que acedem a uma tabela através de uma variável que não pode ser resolvida. Esta secção só aparece quando existem tais passos.


Selecionar outra tabela limpa imediatamente estas listas. Um passo de outro projeto que partilha os dados deste projeto, como um passo **Importar: Tabela de projeto externa** que lê esta tabela, também é listado, sem o respetivo nome ou fluxo de trabalho, porque pode não ter acesso a esse projeto. Esses passos podem aparecer um momento depois dos restantes.


Um passo pode indicar uma tabela diretamente ou aceder-lhe através de um caminho que contém uma variável, como `/Periods/{period}/Sales`. Quando essa variável tem um valor atual, o passo aparece nas duas primeiras listas com um ícone de informação junto a si. Passe o rato sobre a linha para ver o caminho tal como o passo o guarda.


Trate essas linhas como a resposta mais fraca que são. Descrevem o que uma execução iniciada agora tocaria — não tudo o que alguma vez tocou na tabela. Altere a variável e é lida uma tabela diferente.


Algumas variáveis não podem ser resolvidas. Ou nada definiu a variável, ou o valor que uma execução utiliza não provém do que está guardado — um passo Workflow Loop obtém as suas variáveis a partir dos dados à medida que itera, um passo Set Variable atribui durante a execução, uma macro recebe as suas variáveis de qualquer passo que a chame e uma execução iniciada por um sensor transporta os detalhes do próprio sensor. Em cada caso, o que está guardado entre execuções é um resto da última e não um valor de confiança. Em vez de resolver essas variáveis para uma tabela que pode ser a errada, o PlaidCloud lista os passos pelo nome em **Pode referenciar esta tabela**, com a variável que não conseguiu resolver, para que os possa abrir e verificar.


Um passo que a sua função não pode ver continua a ser listado, para que saiba que a tabela está em utilização, mas sem o respetivo nome ou fluxo de trabalho, e não o pode abrir. Continua a contar quando elimina a tabela. Um passo que pode ver é listado sem qualquer fluxo de trabalho que a sua função oculte. Nada é ocultado a um Arquiteto.


*Nota: quando elimina tabelas da lista **Tabelas**, um passo que acede a uma tabela através de um caminho, com ou sem variável, conta como utilizador dela, mesmo quando a sua variável não pode ser resolvida. A janela de eliminação lista o passo e a eliminação só prossegue se a forçar.*



## Criar uma nova estrutura de diretórios


**Para adicionar uma nova pasta:**


1. Clique no botão Nova pasta na barra de ferramentas

**Para adicionar uma pasta a uma pasta existente:**


1. Clique com o botão direito do rato na pasta
2. Selecione Nova pasta

Quando a seleção está dentro de uma pasta, a caixa onde indica o nome da nova pasta também tem **Criar ao nível superior**. Assinale-a para colocar a nova pasta ao nível superior do projeto.


## Ver dados (Explorador de tabelas)


Os dados das tabelas são vistos através do Explorador de dados. O Explorador de dados apresenta uma vista em grelha dos dados, bem como um resumo coluna a coluna dos valores e das estatísticas. Estão disponíveis a filtragem por apontar e clicar e a exportação para formatos de ficheiro comuns. As seleções de filtro também podem ser guardadas como um passo Extract utilizável num fluxo de trabalho.



## Publicar uma tabela para relatórios


As Visualizações de painéis de controlo estão intencionalmente limitadas a tabelas que foram publicadas. Ao publicar uma tabela, pode indicar um nome único que possa distinguir os dados. Isto pode ser útil quando a tabela tem um nome mais obscuro numa parte do fluxo de trabalho que a gerou, mas precisa de um nome mais claro para quem cria painéis de controlo.


As tabelas publicadas não têm caminhos associados. Aparecem como uma lista de tabelas para utilização na área de painéis de controlo.



## Marcar uma tabela para funções de visualização


A visualização de tabelas por várias funções pode ser controlada clicando nas caixas de verificação Explorador ou Gestor. Se for necessário atualizar várias tabelas, selecione as tabelas na hierarquia e selecione a função de visualização pretendida no menu Ações da barra de ferramentas superior.



## Memorandos para descrever o conteúdo das tabelas


Adicione um memorando a uma tabela para ajudar a compreender os dados.



## Ver a forma, o tamanho e a hora da última atualização de uma tabela


O número de linhas, de colunas e o tamanho dos dados de cada tabela são apresentados na hierarquia de tabelas. Para tabelas muito grandes (milhões de linhas), a contagem de linhas pode ser estimada e é apresentado um indicador de contagem aproximada de linhas.



## Ver atributos adicionais da tabela


**Para ver e editar outros atributos da tabela:**


1. Selecione uma tabela
2. Clique para ver o formulário de contexto da tabela à direita.


## Definir uma chave de clustering

Uma chave de clustering indica as colunas pelas quais os dados de uma tabela são organizados, para que as consultas que filtram por elas sejam executadas mais depressa. As tabelas do Snowflake, do Databricks e do Databend aceitam uma chave; em qualquer outro warehouse a chave é recusada, com uma mensagem que indica o warehouse do projeto. Uma tabela do Databricks aceita no máximo quatro colunas, porque o Databricks utiliza liquid clustering. No Snowflake, uma chave de clustering ativa o Automatic Clustering, que consome créditos.

**Para definir uma chave de clustering:**

1. Selecione a tabela na lista **Tabelas** e escolha **Ver/editar detalhes da tabela**.
2. Em **Chave de clustering**, escolha uma coluna na lista e clique em **Adicionar**. Repita para cada coluna; a ordem das colunas é importante. Os botões de seta junto a uma coluna movem-na para cima ou para baixo, e o respetivo botão de remoção retira-a da chave.
3. Clique em **Atualizar**. Se remover todas as colunas e clicar em **Atualizar**, a chave é removida.

**Chave de clustering** só aparece para uma tabela que já existe e tem dados no warehouse, não para uma que está a criar, nem para uma vista, num projeto no Snowflake, no Databricks ou no Databend. Sem a função `analyze.table.write`, é só de leitura. Se a tabela for guardada mas a chave não, a janela permanece aberta com *A tabela foi guardada, mas a respetiva chave de clustering não:* e o motivo; clique em **Atualizar** para tentar novamente.

A chave é definida de imediato na tabela do warehouse. Uma tabela que ainda não tem dados no warehouse não mostra o grupo **Chave de clustering**; atribua-lhe uma chave através de REST ou de um agente de IA, e ela regista a chave e aplica-a quando a tabela é criada. O PlaidCloud mantém a chave quando recria ou copia a tabela, incluindo quando copia um projeto para outro no mesmo warehouse. No Snowflake, mantém também a chave quando restaura a tabela para uma versão anterior ou muda o respetivo ramo. Uma coluna da chave que a nova tabela já não tem é deixada de fora.

Através de REST, `PUT /rest/v1/analyze/table/cluster-by` recebe `project_id`, `table_id` e `keys`, e uma lista `keys` vazia remove a chave; requer `analyze.table.write`. Criar uma tabela através de REST aceita `cluster_by`. Um agente de IA define a chave com `cluster_by` em `table_upsert`, que cria a tabela com a chave ou a altera numa tabela existente. Uma vista é recusada.

## Otimizar uma tabela

Num lakehouse StarRocks, o PlaidCloud escreve todas as tabelas como Parquet comprimido com zstd, que ocupa menos armazenamento do que ficheiros não comprimidos. A compressão aplica-se às novas escritas. Os ficheiros existentes de uma tabela mudam quando um fluxo de trabalho sobrescreve ou substitui de novo a tabela ou quando a otimiza.

A ação `optimize` reescreve no local todos os ficheiros de dados de uma tabela. A lista **Tabelas** não tem um comando para isso; utilize REST ou um agente de IA. Isto não é **Otimização…** no menu de uma tabela publicada; consulte [Escolher a política de otimização de uma tabela](/pt-pt/guides/data/publish/#escolher-a-política-de-otimização-de-uma-tabela).

- `POST /rest/v1/analyze/table/table-action` com `project_id`, `table_id` e `action` definido como `optimize`. Requer `analyze.table.write`, e um Explorador do projeto é recusado.
- `table_optimize` com `action` definido como `optimize`, para um agente de IA.

O PlaidCloud verifica se o nome é uma tabela do projeto; uma vista ou um nome que não existe é recusado com *Não é possível otimizar "…": não é uma tabela deste projeto.* Caso contrário, responde `started` assim que a reescrita fica em fila, e reescreve os ficheiros em segundo plano, o que demora horas numa tabela grande. Uma reescrita que demore mais de 4 horas é interrompida e falha. Se otimizar de novo a mesma tabela enquanto a reescrita está em curso ou em espera, responde `running` e não inicia mais nada, independentemente do servidor que recebeu o pedido. As reescritas de tabelas diferentes podem ficar em fila umas atrás das outras.

A tabela mantém o seu histórico, as retenções, os ramos e as propriedades.

Se a tabela mudar enquanto está a ser reescrita, nada é reescrito e o resultado é `changed`. Execute `optimize` de novo quando a tabela estiver inativa.

Durante 7 dias após o fim de uma otimização da tabela, todas as respostas de `optimize` para essa tabela incluem `last_result`: o seu `status` (`success`, `changed` ou `failed`) e `finished_at`, a hora em que terminou. Uma reescrita falhada também fica registada pelo PlaidCloud. Perguntar de novo inicia outra reescrita, a menos que já exista uma em curso.

Os ficheiros anteriores permanecem nas versões anteriores da tabela, pelo que a tabela guarda ambos até essas versões expirarem. O armazenamento cresce primeiro e só diminui quando expiram, e não enquanto uma retenção as mantiver; consulte [Histórico e time travel](/pt-pt/guides/projects/managing-storage/#histórico-e-time-travel).

Num projeto Databend, `optimize` compacta a tabela antes de responder, e `find_candidates` e `recluster` também estão disponíveis. Não estão disponíveis no StarRocks. Em qualquer outro armazém de dados, `optimize` é recusado; um agente de IA recebe uma resposta `not_supported_for_dialect`.

## Duplicar uma tabela


**Para duplicar uma tabela:**


1. Selecione a tabela.
2. Clique em **Ações** › **Duplicar tabelas selecionadas** na barra de ferramentas.

A cópia é independente do original: não herda os passos do original nem o nome publicado dele.


## Criar uma aplicação Panel a partir de uma tabela


Selecione uma tabela ou vista e escolha **Criar aplicação Panel** no menu **Novo** ou no menu de contexto. A caixa de diálogo **Nova aplicação Studio** abre-se com o projeto e a tabela já escolhidos. A aplicação assume o nome da tabela; altere-o se quiser, depois escolha **Criar**, e o Panel Studio abre-a com o Weave pronto a criar a primeira página. O comando está disponível quando seleciona uma única tabela ou vista, tem acesso de edição ao projeto e o projeto não é só de leitura. Consulte [Criar uma aplicação Panel](/pt-pt/guides/panel-apps/creating/#começar-a-partir-de-uma-tabela).


## Ver o que as tabelas armazenam


A lista **Tabelas** mostra as colunas **Dados atuais**, **Histórico**, **Dias de viagem no tempo** e **Nota** junto ao tamanho de cada tabela. **Dias de viagem no tempo** é a definição própria da tabela; **1** significa que utiliza a predefinição do projeto. A barra de estado abaixo da lista indica o total do projeto: quanto armazena e quanto disso são dados atuais e quanto é histórico. Os tamanhos marcados como **Estimado** provêm da forma da tabela até o PlaidCloud os medir.

Escolha **Armazenamento** no menu **Ações** para abrir a janela **Armazenamento** do projeto, com sugestões para libertar espaço e as definições de time travel. Consulte [Gerir o armazenamento](/pt-pt/guides/projects/managing-storage/#a-janela-armazenamento-de-um-projeto).


## Criar um editor de dados a partir de uma tabela


É possível transformar uma tabela num editor de dados configurado num único passo — selecione a tabela e escolha **Criar editor de dados a partir da tabela** no menu **Novo** ou no menu de contexto. O PlaidCloud examina as colunas da tabela e pré-constrói os controlos de entrada do editor. Consulte [Criar um editor de dados a partir de uma tabela](/pt-pt/guides/projects/managing-data-editors/#criar-um-editor-de-dados-a-partir-de-uma-tabela) para mais detalhes.
