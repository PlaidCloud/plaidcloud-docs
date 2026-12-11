---
title: Log de segurança
description: Veja quem adicionou, alterou, excluiu ou visualizou membros, acessos e objetos no seu espaço de trabalho, filtre a lista por categoria, membro, ação ou texto, leia períodos mais antigos, abra o detalhe de um evento e exporte um período para um arquivo CSV.
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/administration/access/security-log.md
---

O **Log de segurança** lista quem adicionou, alterou, excluiu ou visualizou membros, acessos e objetos no seu espaço de trabalho, dos mais recentes para os mais antigos e agrupados por dia. Abra-o em **Log de segurança**, em **Segurança**, na barra lateral da guia **Identidade**.

## Quem pode ver

O Log de segurança exige a permissão `identity.security_log.read`, a mesma dos [Relatórios de uso](/pt-br/administration/access/usage-reports/#quem-pode-ver). Sem ela, o item da barra lateral não é exibido.

A mesma permissão mostra **Eventos de segurança recentes** na **Visão geral** da Identidade: os cinco eventos mais recentes dos últimos 7 dias.

## Escolher um período

O cabeçalho da página tem os períodos **7 dias**, **30 dias**, **90 dias**, **Este ano** e **Personalizado…**, e o botão **Atualizar** (setas circulares).

- **7 dias**, **30 dias** e **90 dias** terminam hoje e começam à meia-noite do primeiro dia, no seu fuso horário.
- **Este ano** são os últimos 365 dias, incluindo hoje. Ele carrega três meses por vez, dos mais recentes para os mais antigos, e um aviso acima da lista informa até onde já carregou. Um botão com o nome dos meses, como **Carregar de junho a agosto**, carrega os três meses anteriores. Para obter o ano inteiro de uma só vez, [exporte-o](#exportar-para-um-arquivo-csv).
- **Personalizado…** mostra **De** e **Até**. O período vai do início do dia anterior ao fim do dia posterior.

O Log de segurança abre nos últimos 7 dias, ou no último entre **7 dias**, **30 dias**, **90 dias** e **Este ano** que você escolheu. **Atualizar** lê o período novamente, e um período escolhido com um desses quatro volta a ir até hoje.

A tela lê um período uma página por vez e mostra os eventos à medida que chegam. Até que tenha lido o período inteiro, o cabeçalho da lista conta os eventos *nos dias carregados até agora*. Quando termina, ele conta os eventos do período, e a nota ao lado da contagem diz *Mais recentes primeiro · horários no seu fuso horário*. Se uma página não puder ser carregada, a tela mantém o que já tem, informa quais eventos não puderam ser carregados e permite tentar de novo.

## Ler períodos mais antigos

A barra abaixo da lista informa até onde a tela carregou e, quando tem o período inteiro, *Isso é tudo de … a …*.

- **Mostrar os 7 dias anteriores** adiciona os sete dias anteriores ao período na tela, mantendo o que já foi carregado. Ele aparece quando o período inteiro está carregado e quando um período não tem eventos.
- **Ir para uma data…** abre um calendário. O dia escolhido passa a ser o último dos sete dias mostrados, e os filtros são limpos.

## Filtrar a lista

Uma fileira de chips separa os eventos em categorias: **Todos**, **Membros e administradores**, **Grupos**, **Acesso e compartilhamento**, **Objetos**, **Clientes de API** e **Tabelas e dados**. Cada chip conta os eventos carregados que os outros filtros deixam, então escolher um chip não altera as contagens.

| Chip | Sobre o que são seus eventos |
|---|---|
| **Membros e administradores** | Membros |
| **Grupos** | Grupos de segurança |
| **Acesso e compartilhamento** | Acesso ao projeto, compartilhamento de dados e acesso ao data warehouse |
| **Clientes de API** | Clientes de API |
| **Tabelas e dados** | Tabelas, namespaces, clones de tabela, usuários do Lakehouse, consultas, reinicializações de computação e restaurações de tabela |
| **Objetos** | Projetos, mesclagens de projeto, agentes, sondagens de agente, configurações do Weave, conexões de dados, ambientes, data warehouses, relatórios de uso, avisos, exportações do Log de segurança e qualquer outra coisa que o log registre |

A coluna **O quê** indica sobre o que é cada evento.

Abaixo dos chips:

- **Pesquisar** encontra texto na mensagem, no nome ou e-mail do membro, ou no tipo como o log o registra, como `lakehouse.table`, sem diferenciar maiúsculas de minúsculas.
- **Membro** é **Qualquer pessoa** ou um dos membros citados nos eventos carregados.
- **Ação** é **Qualquer ação**, **Adicionado**, **Alterado**, **Excluído** ou **Visualizado**.

Os chips, **Pesquisar**, **Membro** e **Ação** filtram os eventos já carregados. Quando nenhum corresponde depois que o período inteiro é carregado, **Limpar filtros** mostra todos novamente.

## Ler a lista

A lista tem as colunas **Hora**, **Membro**, **Ação**, **O quê** e **Detalhe**. Cada dia começa com sua data, com *Hoje* ou *Ontem* quando se aplica, e o número de eventos dele. O dia em que o carregamento parou conta seus eventos *até agora*. Um evento feito por uma conta de serviço mostra o nome daquilo em nome de quem ela age:

- A conta de serviço de um projeto aparece como o nome do projeto seguido de *(project service account)*, como *Budget (project service account)*. Ela usa o nome atual do projeto.
- A de um agente aparece como o nome que o agente tinha quando foi criado seguido de *(agent service account)*.
- O cliente de API de um membro aparece como o nome do cliente e o membro que o possui, como *Reporting (API client of Ada Lovelace)*.
- Qualquer outra conta de serviço aparece como o nome do cliente seguido de *(service account)*.

O arquivo CSV nomeia as contas de serviço da mesma forma. Um membro ou conta de serviço que o PlaidCloud não encontra, como a conta de serviço de um projeto depois que o projeto é excluído de vez, aparece como *Membro desconhecido* e, no arquivo CSV, como `User "<id>" - Not Found`.

Quando um membro faz a mesma ação em muitos itens de um mesmo tipo dentro do mesmo minuto, eles formam uma só linha, como *104 tabelas excluídas*. **Mostrar todos os 104** os lista abaixo dela, e **Ocultar** os recolhe novamente.

A lista mostra 300 linhas por vez. **Mostrar mais 300 linhas**, ou quantas restarem, mostra as seguintes.

## Abrir um evento

Selecione uma linha para abrir o **Detalhe do evento**. Para uma linha que representa muitos eventos, selecione uma das linhas que **Mostrar tudo** lista.

O **Detalhe do evento** mostra:

- **Quando**: a data e a hora no seu fuso horário, com a hora em UTC.
- **Membro**: quem fez, com o e-mail, se tiver um. Para um membro que o PlaidCloud não encontra, o id dele é mostrado no lugar.
- **Ação**: a ação e o que foi afetado por ela.
- **Detalhe**: a mensagem do evento. Uma mensagem estruturada é exibida com um valor por linha.

Quando o evento cita um membro, **Ver os eventos deste membro**, ao lado dele, lê apenas os eventos desse membro no período na tela, com os filtros limpos. Um aviso acima da lista informa isso, e **Mostrar todos** lê novamente os eventos de todos.

**Copiar como texto** copia o evento para a área de transferência. **Mostrar eventos próximos a este horário** abre do dia anterior ao evento até o dia seguinte, com os filtros limpos e a linha do evento marcada.

## Exportar para um arquivo CSV

**Exportar**, no cabeçalho da página, abre **Exportar para um arquivo** ao lado da lista, ou acima dela em uma tela estreita.

1. Em **Período**, mantenha **O período na tela**, ou escolha **Escolher datas…** e defina **De** e **Até**.
2. Em **Eventos**, escolha **Todos os eventos** ou **Somente o que meus filtros mostram**. **Somente o que meus filtros mostram** está disponível enquanto um chip diferente de **Todos**, um **Membro**, uma **Ação** ou uma **Pesquisar** estiver escolhido. Não está disponível para um membro que não tem id no log. Enquanto **Ver os eventos deste membro** estiver ativo, **Todos os eventos** passa a ser todos os eventos desse membro, e **Eventos de todos** é adicionado.
3. Selecione **Exportar**.

O arquivo contém os eventos que você escolheu para todo o período, inclusive os que a tela não carregou. Você pode continuar trabalhando enquanto ele é gerado, e o download começa quando ele fica pronto. **Cancelar** interrompe a exportação. Quando uma exportação é cancelada ou para antes do fim, nada é salvo, então você nunca recebe um arquivo parcial.

Uma exportação cobre no máximo 366 dias. Um período mais longo é recusado: exporte em partes.

O arquivo é CSV, com o evento mais recente primeiro, e tem as colunas Time (in UTC), Member, Email, Action, Category, Kind e Message. Action, Category e Kind são como o log os registra, como `update`, `data` e `lakehouse.table`. Uma célula que começa como uma fórmula, como com `=`, `+`, `-` ou `@`, começa com um apóstrofo, para que uma planilha a mostre como texto. Cada exportação é registrada no próprio Log de segurança, com seu período e quaisquer filtros.

## Logins e sessões

O Log de segurança não lista logins. Os logins de cada membro estão na página dele em **Membros**, e as sessões abertas agora estão em **Sessões**. **Abrir Membros** e **Abrir Sessões**, abaixo da lista, levam até lá quando você pode abri-los.

## Pela API REST e pelo MCP

Os dois endpoints exigem a permissão `identity.security_log.read`.

| Solicitação | O que retorna |
|---|---|
| `GET /rest/v1/identity/log/events` | Os eventos de agora, ou de `before`, até `since`, dos mais recentes para os mais antigos, uma página por vez. Cada página lê no máximo 7 dias e contém até `limit` eventos, 5.000 por padrão e no máximo; eventos que compartilham um carimbo de data/hora ficam juntos em uma mesma página. Passe o `next` de uma página de volta como `before` para obter a página seguinte. `next` é nulo quando `since` é alcançado, e `through` informa até onde a página leu. |
| `GET /rest/v1/identity/log/export` | Os eventos de `since` até `until`, sem incluí-lo, como um arquivo CSV, dos mais recentes para os mais antigos. Um período maior que 366 dias é recusado. |

Os dois aceitam os filtros `member` (o id de um membro), `action` (`add`, `update`, `delete` ou `view`), `category` (`members`, `groups`, `access`, `objects`, `api_clients` ou `data`) e `text` (até 200 caracteres, correspondido como **Pesquisar** o faz).

A ferramenta MCP `identity_log_search` retorna uma página dos eventos mais recentes dos últimos `days` (30 por padrão), ou entre `start_date` e `end_date`, 25 se você não pedir mais, até 100, com `next_cursor` enquanto houver eventos mais antigos. Passe-o de volta como `cursor` para a página seguinte. Eventos que compartilham um carimbo de data/hora podem aparecer novamente na resposta seguinte.

## Relacionados

- [Gerenciamento de membros](/pt-br/administration/access/member-management/)
- [Relatórios de uso](/pt-br/administration/access/usage-reports/)
- [Gerenciar grupos de segurança](/pt-br/administration/access/managing-security-groups-and-assignments/)
