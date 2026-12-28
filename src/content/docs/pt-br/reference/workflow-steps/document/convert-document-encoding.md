---
title: Convert Document Encoding
description: Converta a codificação de um arquivo de documento entre conjuntos de caracteres em uma etapa de fluxo de trabalho do PlaidCloud para resolver problemas de compatibilidade de codificação.
sidebar:
  order: 3
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/document/convert-document-encoding.md
---

## Descrição



Recodifica um arquivo de texto de uma codificação de caracteres para outra. É útil quando os arquivos de origem chegam em codificações legadas (Windows-1252, ISO-8859-1), mas as ferramentas downstream precisam de UTF-8, ou vice-versa.

Com **Detectar automaticamente**, quando o arquivo de origem não é UTF-8, sua codificação é determinada a partir do conteúdo do arquivo. Um arquivo que é ASCII puro, exceto por alguns caracteres do Windows — travessões, aspas curvas ou letras acentuadas, no máximo dois lado a lado e somando menos de 1% do texto em torno do primeiro deles — é lido como Windows-1252, onde quer que estejam no arquivo. Um arquivo muito curto ou muito repetitivo oferece pouca informação e pode ser lido incorretamente, portanto confira a saída convertida de um arquivo assim.

**Codificação de origem** vem definida como **Detectar automaticamente**. Quando você conhece a codificação do arquivo, escolha-a em vez disso (UTF-8, UTF-16, uma página de código Windows, ISO-8859 ou KOI8-R, ou uma codificação do Leste Asiático, como Shift_JIS, GBK, Big5 ou EUC-KR) e o arquivo inteiro é lido com ela, sem detecção. Um arquivo com bytes que não são válidos na codificação escolhida faz a etapa falhar, informando o arquivo, a codificação e a posição do byte.

**Codificação de destino** oferece **ASCII (sem acentos)**, **UTF-8**, **UTF-16** e as mesmas páginas de código que **Codificação de origem**. **Ordem dos bytes** só aparece quando o destino é UTF-16, e define **Little-endian** ou **Big-endian**. **Gravar primeiro uma marca de ordem de bytes** só aparece quando o destino é UTF-8 ou UTF-16; marque-a para iniciar o arquivo com uma marca de ordem de bytes.

Um caractere que a codificação de destino não consegue representar faz a etapa falhar por padrão. Selecione **Substituir por ? os caracteres que a codificação de destino não suporta** para gravar um `?` no lugar dele, como faz um gravador Java, e a etapa termina normalmente.

Um arquivo compactado é expandido primeiro, e cada arquivo dentro dele é convertido. No caso de uma pasta, cada arquivo é gravado no destino com o próprio nome. Marque **Manter subpastas** para gravar um arquivo de uma subpasta na subpasta correspondente do destino; o conteúdo de um arquivo compactado vai então para a subpasta em que o arquivo compactado estava. Os arquivos que já estão na pasta de destino dos resultados ficam de fora quando essa pasta está dentro da pasta de entrada. Se dois arquivos fossem gravados no mesmo local, a etapa falha antes de gravar o segundo, em vez de deixá-lo substituir o primeiro, e informa se marcar **Manter subpastas** os manteria separados.

Escolha a codificação de destino na configuração da etapa. Para atalhos de codificações específicas, consulte as variantes [UTF-8](/pt-br/reference/workflow-steps/document/convert-document-encoding-to-utf-8/), [UTF-16](/pt-br/reference/workflow-steps/document/convert-document-encoding-to-utf-16/) e [ASCII](/pt-br/reference/workflow-steps/document/convert-document-encoding-to-ascii/).


## Exemplos


Crie uma entrada de origem, selecione o arquivo de entrada e procure o arquivo dentro desse local. Selecione o local de saída desejado e procure o local desejado para o arquivo. Salve e execute.
