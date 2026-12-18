---
title: Template Files in Git
description: Onde ficam os arquivos de um modelo de relatório Typst no repositório Git de relatórios do espaço de trabalho, como um modelo importa e lê outros arquivos e como o Histórico compara e restaura versões.
sidebar:
  order: 5
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/typst-templates/files-in-git.md
---

Um modelo é uma pasta no repositório **reports** do espaço de trabalho no PlaidCloud Git. Um espaço de trabalho sem PlaidCloud Git, ou cujo repositório ainda não foi criado, recebe um aviso no editor e de uma etapa, e nada é renderizado; o repositório é criado na próxima atualização da plataforma do espaço de trabalho.

## A pasta do modelo

- A pasta contém um `main.typ`, o arquivo que a etapa renderiza, e os arquivos que ele usa. O **Modelo de relatório** da etapa armazena o caminho do arquivo principal, como `statement/main.typ`; uma pasta digitada em **Digitar um caminho…** recebe `main.typ` acrescentado.
- Uma etapa lê o repositório na versão que era a mais recente quando ela começou, de modo que um lote renderiza todas as linhas a partir da mesma versão, seja o que for salvo enquanto ele é executado.
- O tema do espaço de trabalho é a pasta `_theme`. Ela não é uma pasta de modelo, e **Novo modelo…** a recusa.
- A pasta de nível superior `plaid` é a biblioteca de relatórios. Um modelo não pode ler nem salvar um arquivo nela.
- Um caminho não pode ter um segmento `.`, `..` ou `.git`, um segmento vazio, nem um caractere de `?#%\`, e a pasta de nível superior dele não pode ser `.forgejo`, `.gitea` nem `.github`.

## Importações, imagens e arquivos de dados

Um caminho em um modelo é relativo ao arquivo que o nomeia. Um caminho que começa com `/` parte da raiz do repositório, de modo que os modelos podem compartilhar arquivos.

```typ
#import "parts/lines.typ": line-table      // statement/parts/lines.typ
#import "/shared/helpers.typ": shout       // shared/helpers.typ, for any template
#let rates = json("rates.json")            // statement/rates.json
#image("logo.png", width: 3cm)             // statement/logo.png
```

O renderizador busca um arquivo quando um modelo o pede. Um arquivo que não está no repositório é um aviso, não um erro: uma imagem ou um arquivo de dados é substituído por um substituto vazio, e um arquivo importado por um cujas funções não desenham nada, de modo que o restante do relatório ainda é renderizado. Um caminho que o modelo monta durante a execução é substituído da mesma forma. Dois casos ainda interrompem a renderização: um caminho que nenhum disco pode conter, como um nome longo demais para um arquivo, e um modelo que lê dentro do substituto vazio de um arquivo de dados como se ele contivesse dados.

Para uma imagem que você quer ignorar, use `img` da biblioteca. Ela recebe um caminho a partir da raiz do repositório, desenha `missing` (nada, por padrão) quando o arquivo não está lá e emite um aviso.

```typ
#img("statement/logo.png", width: 3cm, missing: [Logo])
```

- **Novo arquivo** adiciona um arquivo de texto, nomeado em relação à pasta do modelo, como `parts/lines.typ`. **Enviar imagem** adiciona um arquivo PNG, JPEG, GIF ou SVG e não pode substituir `main.typ`. Arquivos de texto como `.csv` e `.json` são criados com **Novo arquivo**.
- Um modelo não pode baixar um pacote. Só é carregado o que o PlaidCloud fornece, como o pacote de códigos de barras por trás de `qr` e `barcode` da biblioteca; qualquer outra importação `@preview` falha.
- Os colaboradores também podem enviar ao repositório com qualquer cliente Git, e um envio é uma versão como um salvamento.

## Quem pode ler e salvar

Qualquer pessoa que possa ler documentos no espaço de trabalho pode abrir um modelo e usar **Renderização de teste**, **Enviar um teste para mim**, **Histórico** e as comparações dele. **Salvar**, **Novo modelo…**, **Criar e abrir**, **Enviar imagem** e **Restaurar esta versão**, e no tema **Salvar tema** e **Enviar logo**, exigem permissão para contribuir com o Git do espaço de trabalho; sem ela, esses botões ficam desativados. **Campos**, a pré-visualização, **Renderização de teste** e **Enviar um teste para mim** também exigem permissão para ler dados de consulta, porque executam as próprias consultas da etapa.

Um salvamento, um novo modelo e uma restauração são, cada um, uma versão cujo autor é a pessoa que a fez. Um salvamento contém no máximo 200 arquivos e 5 MB. Um salvamento de uma pasta que alguém alterou depois que você a abriu é recusado, e, quando o repositório mudou, **Recarregar, mantendo minhas edições** no aviso mantém as suas. Um salvamento de outro modelo, ou do tema, nesse meio-tempo não é um conflito.

## Histórico, comparação e restauração

**Histórico** abre *History - statement*, listando as versões da pasta, da mais recente para a mais antiga, em **Alterar**, **Por** e **Quando**. Apenas as versões que tocaram a pasta são listadas.

- **Mostrar alterações** compara a versão selecionada com a atual, arquivo por arquivo, como *added*, *deleted* ou *changed*. Um arquivo que não é texto, ou que passa do tamanho exibido, não tem comparação de texto.
- **Visualizar esta versão** desenha as primeiras páginas dessa versão com os dados da etapa.
- **Restaurar esta versão** devolve a pasta como uma nova versão sobre a atual, de modo que nada se perde e você pode desfazer da mesma forma. As edições que você não salvou no editor são substituídas. Um arquivo que não pode ser mantido é nomeado: *Restored, except files that cannot be kept*.
