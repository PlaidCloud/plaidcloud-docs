---
title: Conexões
description: Configure e gerencie conexões do PlaidCloud — configurações salvas que permitem aos fluxos de trabalho acessar bancos de dados externos, armazenamento em nuvem, ERPs e APIs REST.
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/guides/connections/index.md
---

Uma **conexão** é uma configuração salva que permite ao PlaidCloud acessar um sistema externo — um banco de dados, uma conta de armazenamento em nuvem, um ERP ou uma API REST. As etapas de fluxo de trabalho que precisam ler ou gravar nesse sistema referenciam a conexão, de modo que as credenciais e os detalhes do endpoint ficam em um só lugar.

<figure style="margin:1.5rem 0;text-align:center;">
<svg viewBox="0 0 680 210" role="img" aria-label="Muitas etapas de fluxo de trabalho referenciam uma única conexão salva, que guarda as credenciais e o endpoint em um só lugar e acessa o sistema externo — um banco de dados, armazenamento em nuvem, ERP ou API REST." style="width:100%;max-width:680px;height:auto;">
  <defs><marker id="cn-arrow" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0,0 L8,4.5 L0,9 z" fill="var(--sl-color-gray-3)" /></marker></defs>
  <text x="76" y="30" text-anchor="middle" font-size="11" font-weight="700" fill="var(--sl-color-gray-3)">etapas de fluxo de trabalho</text>
  <rect x="16" y="40" width="120" height="34" rx="7" fill="var(--sl-color-gray-6)" stroke="var(--sl-color-gray-5)" /><text x="76" y="61" text-anchor="middle" font-size="11" fill="var(--sl-color-text)">Etapa de importação</text>
  <rect x="16" y="88" width="120" height="34" rx="7" fill="var(--sl-color-gray-6)" stroke="var(--sl-color-gray-5)" /><text x="76" y="109" text-anchor="middle" font-size="11" fill="var(--sl-color-text)">Etapa de exportação</text>
  <rect x="16" y="136" width="120" height="34" rx="7" fill="var(--sl-color-gray-6)" stroke="var(--sl-color-gray-5)" /><text x="76" y="157" text-anchor="middle" font-size="11" fill="var(--sl-color-text)">Etapa de consulta</text>
  <path d="M136 57 C190 57 210 96 248 100" stroke="var(--sl-color-gray-3)" stroke-width="1.5" fill="none" marker-end="url(#cn-arrow)" />
  <path d="M136 105 L248 108" stroke="var(--sl-color-gray-3)" stroke-width="1.5" fill="none" marker-end="url(#cn-arrow)" />
  <path d="M136 153 C190 153 210 118 248 114" stroke="var(--sl-color-gray-3)" stroke-width="1.5" fill="none" marker-end="url(#cn-arrow)" />
  <rect x="250" y="76" width="180" height="66" rx="10" fill="none" stroke="var(--sl-color-accent)" stroke-width="2" />
  <text x="340" y="104" text-anchor="middle" font-size="13" font-weight="700" fill="var(--sl-color-text)">Conexão</text>
  <text x="340" y="122" text-anchor="middle" font-size="10" fill="var(--sl-color-gray-3)">credenciais + endpoint, uma vez</text>
  <path d="M430 109 L512 109" stroke="var(--sl-color-gray-3)" stroke-width="1.8" fill="none" marker-end="url(#cn-arrow)" />
  <rect x="514" y="80" width="150" height="58" rx="8" fill="var(--sl-color-gray-6)" stroke="var(--sl-color-gray-5)" />
  <text x="589" y="104" text-anchor="middle" font-size="12" fill="var(--sl-color-text)">sistema externo</text>
  <text x="589" y="122" text-anchor="middle" font-size="10" fill="var(--sl-color-gray-3)">BD · armazenamento · ERP · REST</text>
</svg>
<figcaption style="font-size:0.85em;color:var(--sl-color-gray-3);margin-top:0.5rem;">Configure a conexão uma só vez; toda etapa que lê ou grava no sistema externo aponta para ela, de modo que as credenciais e os detalhes do endpoint não ficam duplicados entre as etapas.</figcaption>
</figure>

## Guias

- [Criar e gerenciar uma conexão](/pt-br/guides/connections/create-connection/) — crie, edite, teste e controle o acesso a uma conexão, e configure-a por ambiente.
- [Use seu próprio warehouse](/pt-br/guides/connections/external-lakehouse/) — conecte você mesmo o seu warehouse Snowflake ou Databricks, entre com a sua própria identidade, gerencie vários warehouses e veja o custo de cada execução.
- [Conexão do Databricks](/pt-br/guides/connections/databricks/) — conecte fluxos de trabalho ao Databricks com um service principal, um token ou o login de cada pessoa no próprio Databricks, e veja quem executa como quem, as concessões a dar e o que Desconectar faz.
- [Conexão do BigQuery](/pt-br/guides/connections/bigquery/) — conecte fluxos de trabalho ao Google BigQuery com uma chave de conta de serviço ou um login do Google, importe resultados de consultas, exporte tabelas e veja quanto cada job custa.
- [Conexão do PlaidCloud Git](/pt-br/guides/connections/plaidcloud-git/) — conecte-se ao servidor Git gerenciado do seu espaço de trabalho sem URL de servidor nem credenciais, e automatize a partir dele as compilações de aplicativos do Panel.
- [Clonar uma conexão](/pt-br/guides/connections/clone-connection/) — duplique uma conexão existente para um novo ambiente ou tenant.
- [Data Foundation: o Common Finance Model](/pt-br/guides/projects/data-foundation/) — o Common Finance Model reúne dados de ERP de vários sistemas e instâncias de ERP em um único modelo, com um só plano de contas, um só conjunto de entidades e uma só moeda de relatório, que relatórios, métricas e assistentes de IA leem.
- Acesso do Data Foundation, uma página para cada sistema, para o administrador que concede ao PlaidCloud o acesso de leitura e o que devolver: [NetSuite](/pt-br/guides/connections/netsuite-access-for-data-foundation/), [SAP S/4HANA](/pt-br/guides/connections/sap-s4hana-access-for-data-foundation/), [SAP ECC](/pt-br/guides/connections/sap-ecc-access-for-data-foundation/), [SAP S/4HANA Cloud](/pt-br/guides/connections/s4hana-cloud-access-for-data-foundation/), [Oracle E-Business Suite](/pt-br/guides/connections/oracle-ebs-access-for-data-foundation/), [Oracle Fusion](/pt-br/guides/connections/oracle-fusion-access-for-data-foundation/), [Dynamics 365 Finance and Operations](/pt-br/guides/connections/dynamics-365-fo-access-for-data-foundation/), [Business Central](/pt-br/guides/connections/business-central-access-for-data-foundation/), [Sage 100](/pt-br/guides/connections/sage-100/), [Sage Intacct](/pt-br/guides/connections/sage-intacct-access-for-data-foundation/), [QuickBooks](/pt-br/guides/connections/quickbooks-access-for-data-foundation/), [Xero](/pt-br/guides/connections/xero-access-for-data-foundation/), [Workday](/pt-br/guides/connections/workday-access-for-data-foundation/), [Salesforce](/pt-br/guides/connections/salesforce-access-for-data-foundation/), [ServiceNow](/pt-br/guides/connections/servicenow-access-for-data-foundation/), [Ramp](/pt-br/guides/connections/ramp-access-for-data-foundation/), [Google Cloud billing](/pt-br/guides/connections/google-cloud-billing-access-for-data-foundation/). A [Matriz de cobertura do Data Foundation](/pt-br/reference/data-foundation-coverage-matrix/) mostra quais conjuntos de dados cada sistema fornece.
- [Fontes Singer](/pt-br/guides/connections/singer-sources/) — conecte-se a fontes como Stripe, GitHub, Slack e BigQuery com taps Singer e depois importe os dados delas para tabelas do projeto.
- [Conectar ao NetSuite](/pt-br/guides/connections/netsuite/) — configure uma conexão do NetSuite e extraia dados financeiros e operacionais com SuiteQL.
- [Importar dados financeiros do NetSuite](/pt-br/guides/connections/import-netsuite-financials/) — extraia saldos, detalhes do razão geral e dados mestres com as etapas de importação prontas do NetSuite, sem precisar escrever SuiteQL.
- [Lançar um lançamento contábil no NetSuite](/pt-br/guides/connections/post-netsuite-journal-entries/) — mapeie as tabelas de cabeçalho e de linhas, visualize e lance lançamentos contábeis no NetSuite.
- [Conectar ao Acumatica](/pt-br/guides/connections/acumatica/) — configure uma conexão do Acumatica, importe entidades e lance transações contábeis, faturas, contas a pagar e pagamentos.
- [Conectar ao Business Central](/pt-br/guides/connections/business-central/) — configure uma conexão do Business Central com o Azure AD, importe entidades OData e lance linhas de diário geral.
- [Conectar ao Dynamics 365 Finance & Operations](/pt-br/guides/connections/dynamics-365-fo/) — configure uma conexão do D365 F&O com o Azure AD, importe entidades OData/DMF e lance lançamentos contábeis.
- [Conectar ao Oracle Fusion](/pt-br/guides/connections/oracle-fusion/) — configure uma conexão do Oracle Fusion, importe saldos do razão geral e lotes de lançamentos contábeis, e lance lançamentos por meio do FBDI.
- [Conectar ao Workday Financials](/pt-br/guides/connections/workday-financials/) — configure uma conexão do Workday Financials com um usuário do sistema de integração, importe um relatório RaaS e lance lançamentos contábeis.
- [Conectar ao SAP S/4HANA Cloud](/pt-br/guides/connections/s4hana-cloud/) — configure uma conexão direta com o S/4HANA Cloud usando OAuth2, importe o balancete e os itens de lançamento contábil, e lance lançamentos contábeis por SOAP.
- [Extrações ad hoc do SAP ECC / S/4HANA](/pt-br/guides/connections/sap-adhoc-extract/) — pesquise no SAP por tabela, código de transação ou SAP Query salva, visualize e planeje a extração e carregue-a em uma tabela por meio de um agente PlaidLink.
- [Conectar ao Sage Intacct](/pt-br/guides/connections/sage-intacct/) — configure uma conexão do Sage Intacct e extraia dados financeiros e contábeis.
- [Conectar ao Xero](/pt-br/guides/connections/xero/) — autorize uma organização do Xero com um clique, importe entidades da Accounting API e lance lançamentos manuais, faturas, contas a pagar, pagamentos e notas de crédito.
- [Conectar ao Salesforce](/pt-br/guides/connections/salesforce/) — configure um External Client App do Salesforce e um usuário Run As, e depois extraia objetos de CRM para tabelas do projeto.
- [Extrair do HFM / FCCS (ad hoc)](/pt-br/guides/connections/hfm-fccs/) — conecte-se ao Oracle FCCS e obtenha por conta própria um recorte de dados com um seletor de ponto de vista, sem abrir chamado para a equipe do HFM.
- [Conectar ao TM1](/pt-br/guides/connections/tm1/) — conecte-se a um servidor IBM TM1 / Planning Analytics e leia dados de cubo por visão ou MDX, segmentados por período.
- [Conectar ao Anaplan](/pt-br/guides/connections/anaplan/) — conecte-se ao Anaplan e leia uma visão salva, execute uma ação de exportação já existente ou carregue listas em uma dimensão do PlaidCloud. Somente leitura.
- [OneStream para o Data Foundation](/pt-br/guides/connections/onestream-for-data-foundation/) — o que o administrador do OneStream configura para que o Data Foundation possa ler resultados consolidados por meio de um adaptador de dados.
- [Conectar ao QuickBooks](/pt-br/guides/connections/quickbooks/) — pré-requisitos e limitações atuais do QuickBooks Online.
- [Lançar documentos em sistemas ERP](/pt-br/guides/connections/post-documents/) — lance uma tabela de lançamentos contábeis, faturas e outros documentos em qualquer sistema ERP conectado a partir de uma única etapa, em Simular ou em Ao vivo.
- [Configurar sistemas ERP](/pt-br/guides/connections/erp-systems/) — os sistemas nos quais Lançar documentos lança, qual entidade vai para qual sistema, regras de retenção e o que cada ERP suporta.
- [Revisar o registro de lançamentos](/pt-br/guides/connections/posting-register/) — revise e aja sobre os lançamentos de ERP em todos os projetos e sistemas que você pode ver: o que requer atenção, cada lançamento e cada execução.

## Relacionados

- [Referência de conectores](/pt-br/reference/connectors/) — o catálogo completo dos sistemas compatíveis e dos campos que cada um exige.
