---
title: Registo de segurança
description: Veja quem adicionou, alterou, eliminou ou consultou membros, acessos e objetos na sua área de trabalho, restrinja a lista por categoria, membro, ação ou texto, leia mais para trás, abra o detalhe de um evento e exporte um período para um ficheiro CSV.
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/administration/access/security-log.md
---

**Registo de segurança** lista quem adicionou, alterou, eliminou ou consultou membros, acessos e objetos na sua área de trabalho, dos mais recentes para os mais antigos e agrupados por dia. Abra-o em **Registo de segurança**, em **Segurança**, na barra lateral do separador **Identidade**.

## Quem o pode ver

O Registo de segurança requer a permissão `identity.security_log.read`, a mesma dos [Relatórios de utilização](/pt-pt/administration/access/usage-reports/#quem-os-pode-ver). Sem ela, o item da barra lateral não é mostrado.

A mesma permissão mostra **Eventos de segurança recentes** na **Visão geral** de Identidade: os cinco eventos mais recentes dos últimos 7 dias.

## Escolher um período

O cabeçalho da página tem os períodos **7 dias**, **30 dias**, **90 dias**, **Este ano** e **Personalizado…**, e o botão **Atualizar** (setas circulares).

- **7 dias**, **30 dias** e **90 dias** terminam hoje e começam à meia-noite do seu primeiro dia, no seu fuso horário.
- **Este ano** são os últimos 365 dias, incluindo hoje. Carrega três meses de cada vez, dos mais recentes para os mais antigos, e um aviso acima da lista indica até onde carregou. Um botão com o nome dos meses, como **Carregar junho a agosto**, carrega os três meses anteriores. Para obter o ano inteiro de uma vez, [exporte-o](#exportar-para-um-ficheiro-csv).
- **Personalizado…** mostra **De** e **Para**. O período vai do início do dia anterior ao fim do dia posterior.

O Registo de segurança abre nos últimos 7 dias, ou no último de **7 dias**, **30 dias**, **90 dias** e **Este ano** que escolheu. **Atualizar** lê o período de novo, e um período escolhido com um destes quatro volta a terminar hoje.

O ecrã lê um período uma página de cada vez e mostra os eventos à medida que chegam. Até ter lido o período inteiro, o cabeçalho da lista conta os eventos *nos dias carregados até agora*. Depois, conta os eventos do período, e a nota junto à contagem diz *Mais recentes primeiro · horas no seu fuso horário*. Se não for possível carregar uma página, o ecrã mantém o que tem, indica quais os eventos que não foi possível carregar e permite tentar de novo.

## Ler mais para trás

A barra por baixo da lista indica até onde o ecrã carregou, e *Isto é tudo de … a …* quando tem o período inteiro.

- **Mostrar os 7 dias anteriores** acrescenta os sete dias anteriores ao período no ecrã, mantendo o que já está carregado. É mostrado quando o período inteiro está carregado, e quando um período não tem eventos.
- **Ir para uma data…** abre um calendário. O dia que escolher passa a ser o último dos sete dias mostrados, e os filtros são limpos.

## Restringir a lista

Uma fila de etiquetas separa os eventos em categorias: **Todos**, **Membros e administradores**, **Grupos**, **Acesso e partilha**, **Objetos**, **Clientes de API** e **Tabelas e dados**. Cada etiqueta conta os eventos carregados que os outros filtros deixam, pelo que escolher uma etiqueta não altera as contagens.

| Etiqueta | Sobre o que são os seus eventos |
|---|---|
| **Membros e administradores** | Membros |
| **Grupos** | Grupos de segurança |
| **Acesso e partilha** | Acesso ao projeto, partilha de dados e acesso ao armazém |
| **Clientes de API** | Clientes de API |
| **Tabelas e dados** | Tabelas, espaços de nomes, clones de tabelas, utilizadores do Lakehouse, consultas, reinícios de computação e restauros de tabelas |
| **Objetos** | Projetos, fusões de projetos, agentes, sondas de agentes, definições do Weave, ligações de dados, ambientes, armazéns, relatórios de utilização, avisos, exportações do Registo de segurança e tudo o resto que o registo regista |

A coluna **O quê** indica sobre o que é cada evento.

Por baixo das etiquetas:

- **Pesquisar** encontra texto na mensagem, no nome ou email do membro, ou no tipo tal como o registo o regista, como `lakehouse.table`, em maiúsculas ou minúsculas.
- **Membro** é **Qualquer pessoa** ou um dos membros nomeados nos eventos carregados.
- **Ação** é **Qualquer ação**, **Adicionado**, **Alterado**, **Eliminado** ou **Consultado**.

As etiquetas, **Pesquisar**, **Membro** e **Ação** restringem os eventos já carregados. Quando nenhum corresponde depois de todo o período estar carregado, **Limpar filtros** volta a mostrá-los todos.

## Ler a lista

A lista tem as colunas **Hora**, **Membro**, **Ação**, **O quê** e **Detalhe**. Cada dia começa com a sua data, com *Hoje* ou *Ontem* quando se aplica, e o seu número de eventos. O dia em que o carregamento parou conta os seus eventos *até agora*. Um evento feito por uma conta de serviço indica-a pelo que ela representa:

- A conta de serviço de um projeto aparece como o nome do projeto e *(project service account)*, como *Budget (project service account)*. Usa o nome atual do projeto.
- A de um agente aparece como o nome que o agente tinha quando foi criado e *(agent service account)*.
- O cliente de API de um membro aparece como o nome do cliente e o membro que é seu proprietário, como *Reporting (API client of Ada Lovelace)*.
- Qualquer outra conta de serviço aparece como o nome do cliente e *(service account)*.

O ficheiro CSV nomeia as contas de serviço da mesma forma. Um membro ou uma conta de serviço que o PlaidCloud não consegue encontrar, como a conta de serviço de um projeto depois de este ser eliminado definitivamente, aparece como *Membro desconhecido* e, no ficheiro CSV, como `User "<id>" - Not Found`.

Quando um membro faz a mesma ação a muitos itens de um tipo no espaço do mesmo minuto, formam uma só linha, como *104 tabelas eliminadas*. **Mostrar todos (104)** lista-os por baixo, e **Ocultar** volta a dobrá-los.

A lista mostra 300 linhas de cada vez. **Mostrar mais 300 linhas**, ou as que restarem, mostra as seguintes.

## Abrir um evento

Selecione uma linha para abrir **Detalhe do evento**. Para uma linha que representa muitos eventos, selecione uma das linhas que **Mostrar tudo** lista.

**Detalhe do evento** mostra:

- **Quando**: a data e a hora no seu fuso horário, com a hora em UTC.
- **Membro**: quem o fez, com o seu email se tiver um. Para um membro que o PlaidCloud não consegue encontrar, é mostrado o seu id.
- **Ação**: a ação e aquilo a que foi aplicada.
- **Detalhe**: a mensagem do evento. Uma mensagem estruturada é apresentada com um valor por linha.

Quando o evento nomeia um membro, **Ver os eventos deste membro**, junto a ele, lê apenas os eventos desse membro no período no ecrã, com os filtros limpos. Um aviso acima da lista di-lo, e **Mostrar todos** volta a ler os de todos.

**Copiar como texto** copia o evento para a área de transferência. **Mostrar eventos em torno desta hora** abre desde o dia anterior ao evento até ao dia seguinte, com os filtros limpos e a linha do evento assinalada.

## Exportar para um ficheiro CSV

**Exportar** no cabeçalho da página abre **Exportar para um ficheiro** ao lado da lista, ou acima dela num ecrã estreito.

1. Em **Período**, mantenha **O período no ecrã**, ou escolha **Escolher datas…** e defina **De** e **Para**.
2. Em **Eventos**, escolha **Todos os eventos** ou **Apenas o que os meus filtros mostram**. **Apenas o que os meus filtros mostram** está disponível enquanto estiver escolhida uma etiqueta diferente de **Todos**, um **Membro**, uma **Ação** ou uma **Pesquisar**. Não está disponível para um membro que não tem id no registo. Enquanto **Ver os eventos deste membro** estiver ativo, **Todos os eventos** passa a ser todos os eventos desse membro, e é acrescentado **Eventos de todos**.
3. Selecione **Exportar**.

O ficheiro contém os eventos que escolheu para todo o período, incluindo os que o ecrã não carregou. Pode continuar a trabalhar enquanto é criado, e é transferido quando estiver pronto. **Cancelar** pára a exportação. Quando uma exportação é cancelada ou pára antes do fim, nada é guardado, pelo que nunca obtém um ficheiro parcial.

Uma exportação abrange no máximo 366 dias. Um período mais longo é recusado: exporte-o por partes.

O ficheiro é CSV, com o evento mais recente primeiro, e tem as colunas Time (in UTC), Member, Email, Action, Category, Kind e Message. Action, Category e Kind são tal como o registo os regista, como `update`, `data` e `lakehouse.table`. Uma célula que começa como uma fórmula, por exemplo com `=`, `+`, `-` ou `@`, começa com um apóstrofo, para que uma folha de cálculo a mostre como texto. Cada exportação fica, ela própria, registada no Registo de segurança, com o seu período e quaisquer filtros.

## Inícios de sessão e sessões

O Registo de segurança não lista inícios de sessão. Os inícios de sessão de cada membro estão na respetiva página em **Membros**, e as sessões abertas neste momento estão em **Sessões**. **Abrir Membros** e **Abrir Sessões**, por baixo da lista, levam até lá quando os pode abrir.

## Através da API REST e do MCP

Ambos os pontos finais requerem a permissão `identity.security_log.read`.

| Pedido | O que devolve |
|---|---|
| `GET /rest/v1/identity/log/events` | Os eventos de agora, ou de `before`, para trás até `since`, dos mais recentes para os mais antigos, uma página de cada vez. Cada página lê no máximo 7 dias e contém até `limit` eventos, 5000 por predefinição e no máximo; os eventos que partilham uma marca temporal ficam juntos numa só página. Passe o `next` de uma página como `before` para obter a página seguinte. `next` é nulo quando `since` é atingido, e `through` indica até onde a página leu. |
| `GET /rest/v1/identity/log/export` | Os eventos de `since` até `until`, sem o incluir, como um ficheiro CSV, dos mais recentes para os mais antigos. Um período superior a 366 dias é recusado. |

Ambos aceitam os filtros `member` (o id de um membro), `action` (`add`, `update`, `delete` ou `view`), `category` (`members`, `groups`, `access`, `objects`, `api_clients` ou `data`) e `text` (até 200 carateres, comparado como **Pesquisar** o compara).

A ferramenta MCP `identity_log_search` devolve uma página dos eventos mais recentes dos últimos `days` (30 por predefinição), ou entre `start_date` e `end_date`, 25 a menos que peça mais, até 100, com `next_cursor` enquanto houver eventos mais antigos. Passe-o como `cursor` para a página seguinte. Os eventos que partilham uma marca temporal podem aparecer de novo na resposta seguinte.

## Relacionado

- [Gestão de membros](/pt-pt/administration/access/member-management/)
- [Relatórios de utilização](/pt-pt/administration/access/usage-reports/)
- [Gerir grupos de segurança](/pt-pt/administration/access/managing-security-groups-and-assignments/)
