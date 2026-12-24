---
title: Tokens OAuth
description: Configure tokens OAuth para acesso à API do PlaidCloud e autentique Notebooks Jupyter, ferramentas de CLI e conexões de aplicativos personalizados.
sidebar:
  order: 3
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/cli/jupyter/oauth-setup.md
---

O PlaidCloud tem uma API REST que qualquer aplicativo capaz de enviar solicitações HTTP pode usar. As solicitações são protegidas por tokens OAuth. O JSON-RPC está obsoleto; veja [O JSON-RPC está obsoleto](/pt-br/reference/cli/jupyter/command-line/#o-json-rpc-está-obsoleto).


## Obter um token OAuth

Os tokens OAuth são gerados no aplicativo PlaidCloud. Para ver a lista de tokens OAuth atribuídos a você e gerar novos, acesse `Analyze > Tools > Registered Systems`.

Lá você pode ver os tokens existentes ou optar por criar um novo. Use um cliente cujo **Tipo** seja **Cliente de API**: um cliente **BI / feed de dados externo** funciona somente com o feed de BI.

Um sistema registrado atua como você. Ele tem as suas permissões e nada além delas, e abre as contas de documentos e usa as conexões que você pode abrir e usar.

## Baixar o arquivo de configuração OAuth do PlaidCloud
Selecione "Register a New System".

Preencha o formulário e anote o nome que você informou para poder encontrá-lo na lista.

Depois de criado, abra o registro do sistema registrado clicando no ícone de engrenagem. Isso exibirá o texto do arquivo de configuração.  

OBSERVAÇÃO: selecione o projeto para o qual você quer usar essa conexão na lista suspensa no topo. Isso adicionará o identificador exclusivo do projeto à configuração.

Copie esse texto para um arquivo plaid.conf no seu sistema. Coloque-o no diretório .plaid.

## Criar um arquivo de configuração local
Crie um diretório um nível acima do diretório do seu notebook ou do local em que você pretende usar a interação por linha de comando. Dê ao diretório o nome `.plaid`.

Dentro do diretório `.plaid`, crie um arquivo chamado `plaid.conf` e cole nele o conteúdo copiado acima. Salve o arquivo e isso permitirá que você se conecte usando os utilitários do PlaidCloud e os métodos rpc.


## Verificações de certificado

A partir da versão 1.29.0, o `plaidcloud-rpc` verifica por padrão o certificado TLS do seu espaço de trabalho, seja a conexão configurada por argumentos, por `plaid.conf` ou pela variável de ambiente `__PLAID_VERIFY_SSL__`. Uma conexão que não deve verificá-lo, como uma por meio de um proxy de rede cujo certificado a sua máquina não reconhece, precisa de `verify_ssl: false` em `plaid.conf`, de `__PLAID_VERIFY_SSL__` definido como `False` onde as variáveis de ambiente do PlaidCloud configuram a conexão, ou de `verify_ssl=False` passado como argumento. Uma conexão do PlaidXL (`PlaidXLConnect`) verifica o certificado com base nos certificados confiáveis do seu sistema operacional, portanto um proxy de rede em que o seu computador já confia continua funcionando.

## Substituir o segredo de um sistema registrado

Se o segredo de um sistema registrado puder ter sido exposto, substitua-o. Em **Identidade**, abra **Clientes de API**, escolha **Gerar novo segredo** na linha do cliente e depois **Gerar novamente**. Uma janela mostra o novo segredo para copiar. A ação só aparece se você tiver permissão para alterar grupos de segurança.

Para substituí-lo pela API REST, use o ID do cliente da configuração dele:

```text
POST /rest/v1/analyze/oauth/client/rotate-secret?clientid=<client id>
```

Somente o proprietário do sistema registrado pode substituir o segredo dele. A resposta contém o novo segredo. O antigo não serve mais para obter um token, e os tokens já emitidos funcionam até expirar, então atualize todos os arquivos `plaid.conf` que o usam.


## Usos avançados

Embora seja conveniente colocar a pasta `.plaid` perto do ponto de uso, ela pode ficar em qualquer lugar da árvore de diretórios superior. O processo de inicialização percorrerá a árvore de diretórios para cima até encontrar o diretório `.plaid`.

Colocar o diretório `.plaid` em um nível mais alto pode ser útil se você tiver várias operações que precisam de acesso, mas não podem coexistir nas mesmas estruturas de diretórios de nível inferior.


## Especificação opcional de caminhos
Se você usa uma instalação local do Notebook Jupyter ou trabalha pela linha de comando, é possível exportar dados, arquivos do Excel e outros dados, além de ler dados locais em DataFrames, usando as ferramentas auxiliares. Para isso, é necessário um arquivo paths.yaml.

Além do arquivo `plaid.conf`, crie um arquivo `paths.yaml`. O `paths.yaml` deve ficar no mesmo nível do arquivo `plaid.conf`, dentro do diretório `.plaid`. Ele deve conter as seguintes informações de caminho:

```yaml
paths:
 PROJECT_ROOT: '{WORKING_USER}/Documents'
 LOCAL_STORAGE: '{PROJECT_ROOT}/local_storage'
 DEBUG: '{PROJECT_ROOT}/local_storage'
 REPORTS: '{PROJECT_ROOT}/reports'
 
 create: []
 local: {}
```
