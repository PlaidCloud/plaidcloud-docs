---
title: Otimizar um fluxo de trabalho
description: Reveja as alterações sugeridas para um fluxo de trabalho avançado na sua área de desenho, pré-visualize o resultado e a respetiva cronologia de execução, aplique as que pretende depois de verificadas nos seus dados e anule-as mais tarde.
sidebar:
  order: 19.6
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/guides/workflows/optimize-a-workflow.md
---

A opção **Otimizar** analisa um fluxo de trabalho avançado e sugere alterações que o fazem executar mais depressa. Revê cada alteração na área de desenho do fluxo de trabalho antes de acontecer seja o que for, escolhe as que pretende e pode anular o resultado mais tarde.

A otimização funciona em fluxos de trabalho avançados (DAG). Para um fluxo de trabalho padrão, a otimização propõe convertê-lo primeiro; consulte [Otimizar um fluxo de trabalho padrão](#otimizar-um-fluxo-de-trabalho-padrão). Precisa de acesso de escrita ao fluxo de trabalho.

## Otimizar um fluxo de trabalho

1. Abra a área de desenho do fluxo de trabalho e escolha **Otimizar** na barra de ferramentas, ou escolha **Otimizar…** para o fluxo de trabalho na lista **Fluxos de trabalho**. Quando há alterações assinaladas por predefinição, o botão da barra de ferramentas mostra quantas e o tempo que poupam, como **Otimizar (4, poupa 11s)**.
2. O painel **Otimizar** abre-se junto à área de desenho, com a **Cronologia da execução** por baixo. O resumo do painel mostra o resultado das alterações que estão assinaladas, como *12s → 7,2s por execução*, e a linha por baixo mostra o número de passos, como *34 passos → 30 passos · até 6 em simultâneo (era 3)*.
3. Reveja as alterações, descritas em [Rever as sugestões](#rever-as-sugestões).
4. Escolha **Aplicar N alterações**, ou **Cancelar** para sair sem alterar nada.

Se o fluxo de trabalho já não tiver nada a melhorar, o painel diz *Este fluxo de trabalho já é tão rápido quanto o otimizador consegue torná-lo.* Se o fluxo de trabalho estiver bloqueado ou em execução, ou as suas dependências contiverem um ciclo, o painel indica-o e oferece apenas **Fechar**. Um fluxo de trabalho também não pode ser otimizado quando a sua área de trabalho não tem pontos de restauro, porque cada otimização é primeiro guardada como um.

## Rever as sugestões

As alterações estão agrupadas por tipo. Cada uma tem uma caixa de seleção, um título, o motivo da sugestão e o que significa para o fluxo de trabalho, e o tempo ou o número de passos que poupa, como *−3,0s* ou *−2 passos*. Aponte para uma alteração para realçar os respetivos passos na área de desenho.

- **Atual** e **Otimizada** alternam a área de desenho entre o fluxo de trabalho como está e o fluxo de trabalho com as alterações assinaladas. Em **Otimizada**, os passos que uma alteração altera mostram **Alterado**, os que desativa mostram **Desativado** e um passo que remove fica contornado onde estava. Em ambas as vistas, os passos do caminho crítico atual do fluxo de trabalho, que determinam quanto tempo demora uma execução, são realçados.
- A **Cronologia da execução** desenha quando cada passo começa e termina com as alterações assinaladas, e o total comparado com o tempo anterior. Os tempos são estimados a partir da média de cada passo nas execuções recentes. Quando nem todos os passos têm ainda histórico de execuções, o painel e a cronologia dizem *Nem todos os passos têm ainda histórico de execuções, por isso os tempos não são apresentados.*
- **Selecionar tudo** e **Limpar** assinalam ou desassinalam todas as alterações. Sem nada assinalado, o resumo diz *Nada está selecionado, pelo que o fluxo de trabalho permanece como está.*
- Quando uma alteração precisa de outra, assinalá-la assinala também a que ela precisa, e desassinalar uma alteração desassinala também as que dependem dela.

### Tipos de alteração

| Grupo | O que faz |
|---|---|
| **Executar em simultâneo** | Remove as ligações que nada exige, para que os passos que utilizam tabelas diferentes sejam executados em paralelo. Um passo deixa de aguardar por passos não relacionados, incluindo os que falham, e uma execução parcial por intervalo de passos segue as novas ligações. O servidor continua a limitar quantos passos são executados em simultâneo. |
| **Corrigir a ordem** | Acrescenta uma ligação quando um passo preenche uma tabela ou um ficheiro que outro passo utiliza, mas nada faz o leitor aguardar. Assinalada por predefinição. |
| **Importações e exportações em paralelo** | O mesmo para passos de ficheiros que utilizam ficheiros diferentes. |
| **Unir passos de extração** | Combina uma cadeia de passos **Extract Data** num só passo. |
| **Unir uniões** | Combina uniões empilhadas numa só. |
| **Incorporar uma extração no respetivo leitor** | Move o filtro e a seleção de colunas de um passo de extração para a junção, união ou pesquisa que o lê, pelo que a tabela intermédia deixa de ser escrita. |
| **Remover passos duplicados** | Remove um passo que repete exatamente outro; os passos que leem a sua tabela passam a ler a tabela do outro passo. |
| **Filtrar mais cedo** | Move um passo de filtro que lê o resultado de uma junção para uma das entradas da junção, para que sejam juntas menos linhas; o passo de filtro desaparece. |
| **Desativar passos não utilizados** | Desliga um passo quando nada no projeto lê a tabela que ele escreve e há outros passos que são executados depois dele. O passo é desativado, não eliminado, e **Anular otimização** volta a ativá-lo. Não assinalada por predefinição. |

Uma alteração que poupa trabalho mas faria a execução demorar mais não é assinalada por predefinição e indica em quanto prolonga a execução.

## Passos que mantêm o lugar

No fim da lista, **N passos mantêm a sua posição, e porquê** indica cada passo em que nenhuma alteração toca e o motivo, por exemplo que o passo só é executado quando as suas condições são cumpridas, está desativado, tem um ponto de interrupção, lê uma vista ou pertence a um contentor de execução. **Mostrar passos** seleciona o passo na área de desenho.

## Verificar e aplicar

Escolha **Aplicar N alterações**. Um ponto de restauro é guardado primeiro. As alterações que unem, incorporam, removem ou movem passos são verificadas nos seus dados atuais antes de serem aplicadas: a otimização executa os passos originais e o novo passo sobre cópias de trabalho das tabelas e compara os resultados linha a linha. Uma alteração que não passa na verificação não é aplicada: os seus resultados diferem, ou não pode ser verificada nos seus dados atuais, por exemplo porque uma tabela que lê não tem linhas ou é demasiado grande, os passos não escrevem linhas, ou a verificação falha ou demora mais de 30 minutos. Enquanto a aplicação é executada, essa alteração mostra **Os resultados diferiram**; ao terminar, aparece em **Não aplicado** com o motivo. O seu fluxo de trabalho e as suas tabelas não são tocados durante a verificação, e as cópias de trabalho são removidas depois. Uma alteração numa tabela regida por segurança ao nível da linha não é oferecida.

O painel mostra o progresso de cada alteração e uma linha como *A verificar (3 de 6 execuções)…*, *A comparar resultados…* ou *A aplicar…*. Uma alteração aguarda como **A aguardar verificação**, depois mostra **A verificar com os dados atuais**, **Verificado** e **Aplicado**.

Quando termina, o painel mostra **Otimização concluída**, com as alterações que foram **Aplicado** e em quantas linhas cada uma foi verificada, e as alterações que ficaram **Não aplicado**. As alterações que foram aplicadas apenas porque outra precisa delas também são listadas. Uma alteração não aplicada porque uma alteração de que precisa falhou a verificação é contada à parte. Se a aplicação falhar, o fluxo de trabalho é restaurado para o estado anterior.

Da próxima vez que abrir a revisão depois de o fluxo de trabalho ter sido executado, um cartão mostra **Primeira execução otimizada** e quanto mais rápida foi do que a média anterior.

## Se o fluxo de trabalho mudar durante uma revisão

Enquanto o painel oferece alterações, a área de desenho e os formulários de passos abertos do fluxo de trabalho ficam só de leitura, para que o que aplica seja o que reviu. Tudo o que editaria o fluxo de trabalho ou executaria um passo, como editar, duplicar, eliminar, desativar, colar ou executar um passo, fica esbatido ou é recusado com *Saia da revisão de otimização para editar o fluxo de trabalho.* Os controlos de execução do fluxo de trabalho também ficam desativados. Um formulário de passo aberto a partir de outra lista mostra a mesma mensagem e não pode ser guardado até fechar a revisão. Feche o painel com **Cancelar** ou **Fechar** para voltar a editar.

Se o fluxo de trabalho ou um dos seus passos for alterado de outra forma enquanto a revisão está aberta, por exemplo por outra pessoa, a aplicação é recusada, as sugestões são verificadas de novo e vê *O fluxo de trabalho foi alterado, por isso as sugestões foram verificadas novamente.* As alterações que já não são sugeridas são listadas, as suas seleções mantêm-se, e uma alteração nova é marcada como **Nova sugestão** e não é assinalada.

Se o fluxo de trabalho começar a ser executado, o painel aguarda que a execução termine e depois verifica as sugestões de novo.

## Anular uma otimização

Escolha **Anular otimização** nos resultados do painel, na barra de ferramentas da área de desenho, ou na lista **Fluxos de trabalho** como **Anular otimização…**. Confirme, e os passos, as definições e a disposição do fluxo de trabalho regressam ao estado anterior à otimização. As alterações que fez ao fluxo de trabalho desde então perdem-se. **Anular otimização** na barra de ferramentas da área de desenho fica desativado enquanto uma revisão está aberta.

## Otimizar um fluxo de trabalho padrão

Para um fluxo de trabalho padrão, a lista **Fluxos de trabalho** oferece **Converter para avançado e otimizar…** em vez de **Otimizar…**. Escolha **Converter e otimizar** para confirmar. Os seus passos e a sua estrutura são mantidos, e a revisão abre-se depois de convertido. **Anular otimização** não o transforma de novo num fluxo de trabalho padrão.

## Otimizar através da API e dos assistentes de IA

A otimização também está disponível através da API REST e da ferramenta `workflow_optimize` para assistentes de IA, com os mesmos passos de pré-visualização, aplicação, estado e anulação.

## Passos seguintes

- [Fluxos de trabalho avançados](/pt-pt/guides/workflows/advanced-workflows/) — a área de desenho, as ligações e os controlos de execução
- [Controlar a execução em paralelo](/pt-pt/guides/workflows/controlling-parallel-execution/) — execute passos ao mesmo tempo
- [Executar um fluxo de trabalho](/pt-pt/guides/workflows/run-a-workflow/) — executar um fluxo de trabalho do princípio ao fim
