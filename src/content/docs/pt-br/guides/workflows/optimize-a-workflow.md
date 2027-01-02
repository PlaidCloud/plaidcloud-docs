---
title: Otimizar um fluxo de trabalho
description: Revise as alterações sugeridas para um fluxo de trabalho avançado na tela, visualize o resultado e a linha do tempo da execução, aplique as que você quiser depois de verificadas nos seus dados e desfaça-as depois.
sidebar:
  order: 19.6
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/guides/workflows/optimize-a-workflow.md
---

**Otimizar** analisa um fluxo de trabalho avançado e sugere alterações que o fazem ser executado mais rápido. Você revisa cada alteração na tela do fluxo de trabalho antes que qualquer coisa aconteça, escolhe as que deseja e pode desfazer o resultado depois.

A otimização funciona em fluxos de trabalho avançados (DAG). Para um fluxo de trabalho padrão, a otimização oferece convertê-lo primeiro; consulte [Otimizar um fluxo de trabalho padrão](#otimizar-um-fluxo-de-trabalho-padrão). Você precisa de acesso de gravação ao fluxo de trabalho.

## Otimizar um fluxo de trabalho

1. Abra a tela do fluxo de trabalho e escolha **Otimizar** na barra de ferramentas, ou escolha **Otimizar…** para o fluxo de trabalho na lista **Fluxos de trabalho**. Quando há alterações marcadas por padrão, o botão da barra de ferramentas mostra quantas e o tempo que elas economizam, como **Otimizar (4, economiza 11s)**.
2. O painel **Otimizar** abre ao lado da tela, com a **Linha do tempo da execução** abaixo dele. O resumo do painel mostra o resultado das alterações marcadas, como *12s → 7,2s por execução*, e a linha abaixo dele mostra o número de etapas, como *34 etapas → 30 etapas · até 6 ao mesmo tempo (era 3)*.
3. Revise as alterações, descritas em [Revisar as sugestões](#revisar-as-sugestões).
4. Escolha **Aplicar N alterações**, ou **Cancelar** para sair sem alterar nada.

Se o fluxo de trabalho não tiver mais nada a melhorar, o painel diz *Este fluxo de trabalho já está tão rápido quanto o otimizador consegue torná-lo.* Se o fluxo de trabalho estiver bloqueado ou em execução, ou se as dependências dele contiverem um ciclo, o painel informa isso e oferece apenas **Fechar**. Um fluxo de trabalho também não pode ser otimizado quando seu espaço de trabalho não tem pontos de restauração, porque toda otimização é salva como um antes de ser aplicada.

## Revisar as sugestões

As alterações são agrupadas por tipo. Cada uma tem uma caixa de seleção, um resumo, o motivo da sugestão e o que ela significa para o fluxo de trabalho, e o tempo ou o número de etapas que economiza, como *−3,0s* ou *−2 etapas*. Aponte para uma alteração para destacar as etapas dela na tela.

- **Atual** e **Otimizada** alternam a tela entre o fluxo de trabalho como ele está e o fluxo de trabalho com as alterações marcadas. Em **Otimizada**, as etapas que uma alteração modifica mostram **Alterado**, as que ela desativa mostram **Desativado**, e uma etapa que ela remove aparece contornada onde estava. Nas duas visualizações, as etapas do caminho crítico atual do fluxo de trabalho, que definem quanto tempo uma execução leva, ficam destacadas.
- A **Linha do tempo da execução** desenha quando cada etapa começa e termina com as alterações marcadas, e o total em comparação com o tempo anterior. Os tempos são estimados a partir da média de cada etapa nas execuções recentes. Quando nem todas as etapas têm histórico de execuções ainda, o painel e a linha do tempo dizem *Nem todas as etapas têm histórico de execuções ainda, por isso os tempos não são exibidos.*
- **Selecionar tudo** e **Limpar** marcam ou desmarcam todas as alterações. Com nada marcado, o resumo diz *Nada está selecionado, então o fluxo de trabalho permanece como está.*
- Quando uma alteração depende de outra, marcá-la também marca a de que ela depende, e desmarcar uma alteração também desmarca as alterações que dependem dela.

### Os tipos de alteração

| Grupo | O que ele faz |
|---|---|
| **Executar ao mesmo tempo** | Remove conexões que nada exige, de modo que etapas que usam tabelas diferentes sejam executadas em paralelo. Uma etapa deixa de esperar por etapas não relacionadas, inclusive as que falham, e uma execução parcial por intervalo de etapas segue as novas conexões. O servidor continua limitando quantas etapas são executadas ao mesmo tempo. |
| **Corrigir a ordem** | Adiciona uma conexão quando uma etapa preenche uma tabela ou um arquivo que outra etapa usa, mas nada faz a etapa leitora esperar. Marcada por padrão. |
| **Importações e exportações em paralelo** | O mesmo para etapas de arquivo que usam arquivos diferentes. |
| **Mesclar etapas de extração** | Combina uma cadeia de etapas **Extract Data** em uma só etapa. |
| **Mesclar uniões** | Combina uniões empilhadas em uma só. |
| **Incorporar uma extração ao seu leitor** | Move o filtro e a seleção de colunas de uma etapa de extração para a junção, união ou consulta que a lê, de modo que a tabela intermediária deixe de ser gravada. |
| **Remover etapas duplicadas** | Remove uma etapa que repete exatamente outra; as etapas que liam a tabela dela passam a ler a tabela da outra etapa. |
| **Filtrar mais cedo** | Move uma etapa de filtro que lê a saída de uma junção para uma das entradas da junção, de modo que menos linhas sejam unidas; a etapa de filtro deixa de existir. |
| **Desativar etapas não utilizadas** | Desativa uma etapa quando nada no projeto lê a tabela que ela grava e outras etapas são executadas depois dela. A etapa é desativada, não excluída, e **Desfazer otimização** a reativa. Não marcada por padrão. |

Uma alteração que economiza trabalho, mas faria a execução demorar mais, não vem marcada por padrão e informa quanto ela alonga a execução.

## Etapas que mantêm seu lugar

No fim da lista, **N etapas mantêm suas posições, e por quê** nomeia cada etapa que nenhuma alteração toca e o motivo, por exemplo que a etapa é executada somente quando suas condições são atendidas, está desabilitada, tem um ponto de interrupção, lê uma visão ou pertence a um contêiner de execução. **Mostrar etapas** seleciona a etapa na tela.

## Verificar e aplicar

Escolha **Aplicar N alterações**. Um ponto de restauração é salvo primeiro. As alterações que mesclam, incorporam, removem ou movem etapas são verificadas com os seus dados atuais antes de serem aplicadas: a otimização executa as etapas originais e a nova etapa em cópias temporárias das tabelas e compara os resultados linha por linha. Uma alteração que não passa na verificação não é aplicada: seus resultados diferem, ou ela não pode ser verificada com os seus dados atuais, por exemplo porque uma tabela que ela lê não tem linhas ou é grande demais, as etapas não gravam linhas, ou a verificação falha ou leva mais de 30 minutos. Enquanto a aplicação é executada, essa alteração mostra **Os resultados diferiram**; ao terminar, ela aparece em **Não aplicado** com o motivo. Seu fluxo de trabalho e suas tabelas não são tocados durante a verificação, e as cópias temporárias são removidas depois. Uma alteração em uma tabela regida por segurança em nível de linha não é oferecida.

O painel mostra o progresso de cada alteração e uma linha como *Verificando (3 de 6 execuções)…*, *Comparando resultados…* ou *Aplicando…*. Uma alteração espera como **Aguardando verificação**, depois mostra **Verificando com os dados atuais**, **Verificado** e **Aplicado**.

Ao terminar, o painel mostra **Otimização concluída**, com as alterações que foram **Aplicado** e em quantas linhas cada uma foi verificada, e as alterações **Não aplicado**. As alterações aplicadas somente porque outra depende delas também são listadas. Uma alteração não aplicada porque uma alteração de que ela depende falhou na verificação é contada à parte. Se a aplicação falhar, o fluxo de trabalho é restaurado ao estado em que estava antes.

Na próxima vez que você abrir a revisão depois que o fluxo de trabalho for executado, um cartão mostra **Primeira execução otimizada** e quanto mais rápida ela foi que a média anterior.

## Se o fluxo de trabalho mudar durante uma revisão

Enquanto o painel oferece alterações, a tela e os formulários de etapa abertos do fluxo de trabalho ficam somente leitura, de modo que o que você aplica é o que você revisou. Tudo o que editaria o fluxo de trabalho ou executaria uma etapa, como editar, duplicar, excluir, desabilitar, colar ou executar uma etapa, fica esmaecido ou é recusado com *Saia da revisão de otimização para editar o fluxo de trabalho.* Os controles de execução do fluxo de trabalho também ficam desabilitados. Um formulário de etapa aberto a partir de outra lista mostra a mesma mensagem e não pode ser salvo até que você feche a revisão. Feche o painel com **Cancelar** ou **Fechar** para voltar a editar.

Se o fluxo de trabalho ou uma de suas etapas for alterado de outra forma enquanto a revisão está aberta, por exemplo por outra pessoa, a aplicação é recusada, as sugestões são verificadas de novo e você vê *O fluxo de trabalho mudou, então as sugestões foram verificadas novamente.* As alterações que não são mais sugeridas são listadas, suas marcações permanecem, e uma alteração nova é marcada como **Sugestão nova** e não vem marcada.

Se o fluxo de trabalho começar a ser executado, o painel espera o fim da execução e depois verifica as sugestões de novo.

## Desfazer uma otimização

Escolha **Desfazer otimização** nos resultados do painel, na barra de ferramentas da tela ou na lista **Fluxos de trabalho** como **Desfazer otimização…**. Confirme, e as etapas, as configurações e o layout do fluxo de trabalho voltam ao estado anterior à otimização. As alterações feitas no fluxo de trabalho desde então são perdidas. **Desfazer otimização** na barra de ferramentas da tela fica desabilitado enquanto uma revisão está aberta.

## Otimizar um fluxo de trabalho padrão

Para um fluxo de trabalho padrão, a lista **Fluxos de trabalho** oferece **Converter em avançado e otimizar…** no lugar de **Otimizar…**. Escolha **Converter e otimizar** para confirmar. Suas etapas e sua estrutura são mantidas, e a revisão abre depois da conversão. **Desfazer otimização** não o transforma de volta em um fluxo de trabalho padrão.

## Otimizar pela API e por assistentes de IA

A otimização também está disponível pela API REST e pela ferramenta `workflow_optimize` para assistentes de IA, com as mesmas etapas de pré-visualização, aplicação, status e desfazer.

## Próximos passos

- [Fluxos de trabalho avançados](/pt-br/guides/workflows/advanced-workflows/) — a tela, as conexões e os controles de execução
- [Controlar a execução paralela](/pt-br/guides/workflows/controlling-parallel-execution/) — execute etapas ao mesmo tempo
- [Executar um fluxo de trabalho](/pt-br/guides/workflows/run-a-workflow/) — executar um fluxo de trabalho de ponta a ponta
