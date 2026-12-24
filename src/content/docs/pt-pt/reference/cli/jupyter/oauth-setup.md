---
title: Tokens OAuth
description: Configure tokens OAuth para o acesso à API do PlaidCloud e autentique blocos de notas Jupyter, ferramentas CLI e ligações de aplicações personalizadas.
sidebar:
  order: 3
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/cli/jupyter/oauth-setup.md
---

O PlaidCloud tem uma API REST que qualquer aplicação capaz de enviar pedidos HTTP pode utilizar. Os pedidos são protegidos com tokens OAuth. O JSON-RPC está obsoleto; consulte [O JSON-RPC está obsoleto](/pt-pt/reference/cli/jupyter/command-line/#o-json-rpc-está-obsoleto).


## Obter um token OAuth

Os tokens OAuth são gerados a partir da aplicação PlaidCloud. Para ver a lista de tokens OAuth que lhe estão atribuídos e gerar novos, navegue até `Analyze > Tools > Registered Systems`.

Aí, pode ver os tokens existentes ou optar por criar um novo. Utilize um cliente cujo **Tipo** seja **Cliente de API**: um cliente **BI / feed de dados externo** só funciona com o feed de BI.

Um sistema registado atua em seu nome. Tem as suas permissões e não mais do que estas, e abre as contas de documentos e utiliza as ligações que pode abrir e utilizar.

## Transferir o ficheiro de configuração OAuth do PlaidCloud
Selecione "Register a New System".

Preencha o formulário e tome nota do nome que introduziu, para o poder encontrar na lista.

Depois de criado, abra o registo do sistema registado clicando no ícone de engrenagem.  Será apresentado o texto do ficheiro de configuração.  

NOTA: Certifique-se de que seleciona, na lista pendente na parte superior, o projeto para o qual pretende utilizar esta ligação.  Isto adiciona o identificador único do projeto à configuração.

Copie este texto para um ficheiro plaid.conf no seu sistema.  Coloque-o no diretório .plaid.

## Criar um ficheiro de configuração local
Crie um diretório um nível acima do diretório do seu bloco de notas ou do local onde pretende utilizar a interação por linha de comandos.  Dê ao diretório o nome `.plaid`.

Dentro do diretório `.plaid`, crie um ficheiro chamado `plaid.conf` e cole nele o conteúdo copiado acima.  Guarde o ficheiro e passará a poder ligar-se com os utilitários do PlaidCloud e os métodos rpc.


## Verificações de certificado

A partir da versão 1.29.0, o `plaidcloud-rpc` verifica por predefinição o certificado TLS da sua área de trabalho, quer a ligação seja configurada por argumentos, por `plaid.conf` ou pela variável de ambiente `__PLAID_VERIFY_SSL__`. Uma ligação que não deva verificá-lo, como uma através de um proxy de rede cujo certificado a sua máquina não considera de confiança, precisa de `verify_ssl: false` em `plaid.conf`, de `__PLAID_VERIFY_SSL__` definido como `False` onde as variáveis de ambiente do PlaidCloud configuram a ligação, ou de `verify_ssl=False` passado como argumento. Uma ligação PlaidXL (`PlaidXLConnect`) verifica o certificado com os certificados de confiança do seu sistema operativo, pelo que um proxy de rede em que o seu computador já confia continua a funcionar.

## Substituir o segredo de um sistema registado

Se o segredo de um sistema registado puder ter sido exposto, substitua-o. Em **Identidade**, abra **Clientes de API**, escolha **Gerar novo segredo** na linha do cliente e, depois, **Gerar novamente**. Uma janela apresenta o novo segredo para copiar. A ação só aparece se tiver permissão para alterar grupos de segurança.

Para o substituir através da API REST, utilize o ID de cliente da respetiva configuração:

```text
POST /rest/v1/analyze/oauth/client/rotate-secret?clientid=<client id>
```

Só o proprietário do sistema registado pode substituir o respetivo segredo. A resposta contém o novo segredo. O antigo já não serve para obter um token, e os tokens já emitidos funcionam até expirarem, por isso atualize todos os ficheiros `plaid.conf` que o utilizam.


## Utilizações avançadas

Embora seja conveniente colocar a pasta `.plaid` perto do ponto de utilização, esta pode ser colocada em qualquer ponto da árvore de diretórios superior.  O processo de inicialização percorre a árvore de diretórios para cima até encontrar o diretório `.plaid`.

Colocar o diretório `.plaid` mais acima pode ser útil se tiver várias operações que precisam de acesso mas não podem coexistir nas mesmas estruturas de diretórios de nível inferior.


## Especificação opcional de caminhos
Se utilizar uma instalação local do Jupyter Notebook ou trabalhar a partir da linha de comandos, é possível exportar dados, ficheiros Excel e outros dados, bem como ler dados locais para DataFrames, com as ferramentas auxiliares. Para tal, é necessário um ficheiro paths.yaml.

Além do ficheiro `plaid.conf`, crie um ficheiro `paths.yaml`.  O `paths.yaml` deve estar ao lado do ficheiro `plaid.conf`, dentro do diretório `.plaid`.  Deve conter as seguintes informações de caminhos:

```yaml
paths:
 PROJECT_ROOT: '{WORKING_USER}/Documents'
 LOCAL_STORAGE: '{PROJECT_ROOT}/local_storage'
 DEBUG: '{PROJECT_ROOT}/local_storage'
 REPORTS: '{PROJECT_ROOT}/reports'
 
 create: []
 local: {}
```
