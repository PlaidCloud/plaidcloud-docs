---
title: Template Files in Git
description: Onde ficam os ficheiros de um modelo de relatório Typst no repositório Git de relatórios da área de trabalho, como um modelo importa e lê outros ficheiros, e como o Histórico compara e restaura versões.
sidebar:
  order: 5
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/typst-templates/files-in-git.md
---

Um modelo é uma pasta no repositório de **relatórios** da área de trabalho no PlaidCloud Git. Uma área de trabalho sem PlaidCloud Git, ou cujo repositório ainda não foi criado, recebe um aviso no editor e a partir de um passo, e nada é gerado; o repositório é criado na próxima atualização da plataforma da área de trabalho.

## A pasta do modelo

- A pasta contém um `main.typ`, o ficheiro que o passo gera, e quaisquer ficheiros que ele utilize. O **Modelo de relatório** do passo guarda o caminho do ficheiro principal, como `statement/main.typ`; a uma pasta que escreva em **Escrever um caminho…** é acrescentado `main.typ`.
- Um passo lê o repositório na versão que era a mais recente quando começou, pelo que um lote gera todas as linhas a partir da mesma versão, seja o que for que se guarde durante a execução.
- O tema da área de trabalho é a pasta `_theme`. Não é uma pasta de modelo, e **Novo modelo…** recusa-a.
- A pasta de topo `plaid` é a biblioteca de relatórios. Um modelo não pode ler nem guardar um ficheiro dentro dela.
- Um caminho não pode conter um segmento `.`, `..` ou `.git`, um segmento vazio, nem um carácter de `?#%\`, e a sua pasta de topo não pode ser `.forgejo`, `.gitea` ou `.github`.

## Importações, imagens e ficheiros de dados

Um caminho num modelo é relativo ao ficheiro que o indica. Um caminho que começa por `/` parte da raiz do repositório, pelo que os modelos podem partilhar ficheiros.

```typ
#import "parts/lines.typ": line-table      // statement/parts/lines.typ
#import "/shared/helpers.typ": shout       // shared/helpers.typ, for any template
#let rates = json("rates.json")            // statement/rates.json
#image("logo.png", width: 3cm)             // statement/logo.png
```

O motor de composição obtém um ficheiro quando um modelo o pede. Um ficheiro que não está no repositório é um aviso, não um erro: uma imagem ou um ficheiro de dados é substituído por um substituto vazio, e um ficheiro importado por um cujas funções não desenham nada, pelo que o resto do relatório continua a ser gerado. Um caminho que o modelo constrói durante a execução é substituído da mesma forma. Dois casos continuam a interromper a geração: um caminho que nenhum disco consegue conter, como um nome demasiado longo para um ficheiro, e um modelo que lê o conteúdo do substituto vazio de um ficheiro de dados como se contivesse dados.

Para uma imagem que pretenda ignorar, utilize `img` da biblioteca. Recebe um caminho a partir da raiz do repositório, desenha `missing` (nada, por predefinição) quando o ficheiro não existe, e emite um aviso.

```typ
#img("statement/logo.png", width: 3cm, missing: [Logo])
```

- **Novo ficheiro** adiciona um ficheiro de texto, com o nome relativo à pasta do modelo, como `parts/lines.typ`. **Carregar imagem** adiciona um ficheiro PNG, JPEG, GIF ou SVG, e não pode substituir `main.typ`. Os ficheiros de texto como `.csv` e `.json` criam-se com **Novo ficheiro**.
- Um modelo não consegue transferir um pacote. Só carrega o que o PlaidCloud fornece, como o pacote de códigos de barras por trás de `qr` e `barcode` da biblioteca; qualquer outra importação `@preview` falha.
- Os colaboradores também podem enviar alterações para o repositório com qualquer cliente Git, e um envio é uma versão, tal como uma gravação.

## Quem pode ler e guardar

Quem pode ler documentos na área de trabalho pode abrir um modelo e utilizar **Processamento de teste**, **Enviar-me um teste**, **Histórico** e as respetivas comparações. **Guardar**, **Novo modelo…**, **Criar e abrir**, **Carregar imagem** e **Restaurar esta versão**, e no tema **Guardar tema** e **Carregar logótipo**, exigem permissão para contribuir para o Git da área de trabalho; sem ela, esses botões ficam desativados. **Campos**, a pré-visualização, **Processamento de teste** e **Enviar-me um teste** exigem também permissão para ler dados de consultas, porque executam as consultas do próprio passo.

Uma gravação, um novo modelo e uma restauração são, cada um, uma versão com autoria da pessoa que a fez. Uma gravação contém no máximo 200 ficheiros e 5 MB. A gravação de uma pasta que alguém alterou depois de a abrir é recusada, e, quando o repositório foi alterado, **Recarregar, mantendo as minhas edições** no aviso mantém as suas. A gravação de outro modelo, ou do tema, entretanto não é um conflito.

## Histórico, comparação e restauro

**Histórico** abre *Histórico - statement*, com a lista das versões da pasta, da mais recente para a mais antiga, sob **Alterar**, **Por** e **Quando**. Só são listadas as versões que tocaram na pasta.

- **Mostrar alterações** compara a versão selecionada com a atual, ficheiro a ficheiro, como *adicionado*, *eliminado* ou *alterado*. Um ficheiro que não é texto, ou que excede o comprimento apresentado, não tem comparação de texto.
- **Pré-visualizar esta versão** desenha as primeiras páginas dessa versão com os dados do passo.
- **Restaurar esta versão** repõe a pasta como uma nova versão por cima da atual, pelo que nada se perde e pode desfazê-lo da mesma forma. As edições que não guardou no editor são substituídas. Um ficheiro que não pode ser mantido é indicado: *Restored, except files that cannot be kept*.
