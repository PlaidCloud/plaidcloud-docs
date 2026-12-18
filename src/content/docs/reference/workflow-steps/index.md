---
title: Workflow Steps
description: Every workflow step type in PlaidCloud — import, export, transforms, allocations, dimensions, documents, notifications, and more.
---

Workflow steps are the building blocks of PlaidCloud automation. Each step performs one operation (import a CSV, join two tables, send a notification) and steps are composed into workflows that run sequentially, in parallel, conditionally, or in loops.

## Categories

### Data Movement

- [Import](/reference/workflow-steps/import/) — pull data in from CSV, Excel, Parquet, JSON, ORC, Delta Lake, SQL, BigQuery, MongoDB, Kafka, SPSS, Singer sources, and more
- [Export](/reference/workflow-steps/export/) — push data out to CSV, XML, SQL, Excel, Google Sheets, Parquet, ORC, MongoDB, Kafka, table archive, and more

### Table Transformations

- [Tables](/reference/workflow-steps/tables/) — joins, unions, filters, lookups, pivots, melts, targeted updates, Row Access grants from a source table, restore to a point in time
- [Common operations](/reference/workflow-steps/common/) — shared data mapping and filtering patterns

### Geospatial

- [Geospatial](/reference/workflow-steps/spatial/) — import and export spatial files, buffer, match, measure, reproject, and build geometry; full Alteryx spatial-tool coverage

### Modeling

- [Allocation](/reference/workflow-steps/allocation/) — driver-based spreading, split allocations, rule-based tagging
- [Dimensions](/reference/workflow-steps/dimensions/) — load, sort, clear, export, and manage hierarchies
- [Optimization](/reference/workflow-steps/optimization/) — linear and mixed-integer solver steps
- [Machine learning](/reference/workflow-steps/machine-learning/) — train models, including XGBoost and KNIME learners, and score tables with them

### Documents and Files

- [Document](/reference/workflow-steps/document/) — file operations, directory listing, encryption, PDF manipulation, image processing, encoding conversion, Excel cell updates
- [Text and documents](/reference/workflow-steps/text-documents/) — PDF text extraction, image OCR, blob read and write, sentiment, topic modeling, word clouds

### Communication

- [Notifications](/reference/workflow-steps/notifications/) — email, Slack, Teams, SMS, webhook, Twitter, log
- [Reports](/reference/workflow-steps/reports/) — render single or batch PDF reports from Typst templates

### Workflow Control

- [Workflow control](/reference/workflow-steps/workflow-control/) — variables, loops, sub-workflows, Macros, error handling, row-count assert
- [General](/reference/workflow-steps/general/) — LLM step, pass, wait, user-defined transform, run remote Python, Alteryx executor
- [Packaged macros](/reference/workflow-steps/macros/) — Alteryx packaged-macro equivalents: Create Samples, DateTime Now, Heat Map, Pie Wedge Trade Area

### Enterprise Integrations

- [Post Documents](/reference/workflow-steps/export/post-documents/) — post a table of journals, invoices, memos and payments to any ERP system you have set up, from one step
- [Number Documents](/reference/workflow-steps/export/number-documents/) — give each document its number from a gap-free series, release the numbers of failed documents, or roll a series back
- [Deliver Documents](/reference/workflow-steps/export/deliver-documents/) — send documents by email or copy them to a document account, once each
- [Agent](/reference/workflow-steps/agent/) — PlaidLink Agent operations for on-premises resources
- [NetSuite](/reference/workflow-steps/netsuite/) — import balances, GL detail, master data, or your own [SuiteQL query](/reference/workflow-steps/netsuite/import-suiteql-query/); post journal entries to NetSuite
- [Acumatica](/reference/workflow-steps/acumatica/) — import master and transactional entities; post journal transactions, invoices, bills, and payments
- [Business Central](/reference/workflow-steps/business-central/) — import OData entities; post general journal lines
- [Xero](/reference/workflow-steps/xero/) — import Accounting API entities; post manual journals, invoices, bills, payments, and credit notes
- [Dynamics 365 F&O](/reference/workflow-steps/dynamics-365-fo/) — import OData/DMF entities; post journal entries
- [Oracle Fusion](/reference/workflow-steps/oracle-fusion/) — import GL balances and journal batches; post journal entries through FBDI
- [Oracle EPM (HFM / FCCS)](/reference/workflow-steps/oracle-epm/) — self-serve an ad-hoc data slice from Oracle FCCS with a point-of-view picker; optional scheduled recurring load
- [Oracle Essbase](/reference/workflow-steps/essbase/) — run a live MDX query against a cube, or load a dimension outline as a PlaidCloud dimension; cloud-direct
- [IBM TM1 / Planning Analytics](/reference/workflow-steps/ibm-planning-analytics/) — read a cube by saved view or MDX, or a dimension hierarchy; cloud-direct or via an on-premises agent
- [Anaplan](/reference/workflow-steps/anaplan/) — read a saved view, run a pre-existing export action, or load one or more lists into a PlaidCloud dimension; cloud-direct, read-only
- [OneStream](/reference/workflow-steps/onestream/) — read a data adapter, one call per consolidation member, into a table; read-only
- [Workday Financials](/reference/workflow-steps/workday-financials/) — import a RaaS report; post accounting journals
- [Salesforce](/reference/workflow-steps/salesforce/) — extract any standard or custom CRM object into a project table over Bulk API 2.0, with the object and field list read from the org
- [Sage Intacct](/reference/workflow-steps/sage-intacct/) — import balances, AP bills, ad-hoc queries, and GL/dimension objects; post journal entries
- [SAP S/4HANA Cloud](/reference/workflow-steps/s4hana-cloud/) — import trial balance and journal entry items over OData; post journal entries over SOAP
- [SAP](/reference/workflow-steps/sap/) — SAP ECC / S/4HANA RFC calls
- [SAP-PCM](/reference/workflow-steps/sap-pcm/) — SAP Profitability and Cost Management model control
