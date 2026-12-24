---
title: OAuth Tokens
description: Set up OAuth tokens for PlaidCloud API access to authenticate Jupyter Notebooks, CLI tools, and custom application connections.
sidebar:
  order: 3
---

PlaidCloud has a REST API that any application able to send HTTP requests can use. Requests are secured using OAuth tokens. JSON-RPC is deprecated; see [JSON-RPC Is Deprecated](/reference/cli/jupyter/command-line/#json-rpc-is-deprecated).


## Obtaining an OAuth Token

OAuth tokens are generated from the PlaidCloud app. To view the list of current OAuth tokens assigned to you and generate new ones, navigate to `Analyze > Tools > Registered Systems`.

Once there you can view any existing tokens or choose to create a new one. Use a client whose **Type** is **API client**: a **BI / external data feed** client works only with the BI feed.

A registered system acts as you. It holds your permissions and no more, and it opens the document accounts and uses the connections you can.

## Download OAuth PlaidCloud Config File
Select “Register a New System”.

Fill out the form and note the name you entered so you can find it in the list.

Once created, open the registered system record by clicking on the gear icon.  This will display the configuration file text.  

NOTE: Be sure to select the project you want to use this connection for from the drop down at the top.  It will add the Project Unique Identifier to the configuration.

Copy this text into a plaid.conf file located on your system.  Place this in the .plaid directory.

## Create a Config File Locally
Create a directory one level up from your notebook directory or from where you plan to use command line interaction.  Name the directory `.plaid`.

Inside the `.plaid` directory, create a file called `plaid.conf` and paste the contents you copied above into the file.  Save the file and this will no allow you to connect using the PlaidCloud utilities and rpc methods.


## Certificate Checks

From version 1.29.0, `plaidcloud-rpc` checks your workspace's TLS certificate by default, whether the connection is configured by arguments, by `plaid.conf` or by the `__PLAID_VERIFY_SSL__` environment variable. A connection that must not check it, such as one through a network proxy whose certificate your machine doesn't trust, needs `verify_ssl: false` in `plaid.conf`, `__PLAID_VERIFY_SSL__` set to `False` where PlaidCloud's environment variables configure the connection, or `verify_ssl=False` passed as an argument. A PlaidXL connection (`PlaidXLConnect`) checks the certificate against your operating system's trusted certificates, so a network proxy your computer already trusts keeps working.

## Replacing a Registered System's Secret

If a registered system's secret may have been exposed, replace it. In **Identity**, open **API clients**, choose **Regenerate secret** on the client's row, then **Regenerate**. A window shows the new secret to copy. The action shows only if you have permission to change security groups.

To replace it through the REST API instead, use the client ID from its configuration:

```text
POST /rest/v1/analyze/oauth/client/rotate-secret?clientid=<client id>
```

Only the registered system's owner can replace its secret. The response holds the new secret. The old one can no longer be used to get a token, and tokens already issued work until they expire, so update every `plaid.conf` file that uses it.


## Advanced Uses

While it is convenient to locate the `.plaid` folder near its usage point, it can actually be placed anywhere in the upstream directory tree.  The initialization process will traverse up the directory tree until it finds the `.plaid` directory.

Locating the `.plaid` directory higher up may be useful if you have multiple operations that need access but cannot coexist in the same lower level directory structures.


## Optional Paths Specification
If you are using a local Jupyter Notebook installation or operating from command line, it is possible to export data, excel files, and other data as well as reading in local data to dataframes using the helper tools.  To do this, a paths.yaml file is necessary.

In addition to the `plaid.conf` file, create a `paths.yaml` file.  The `paths.yaml` should be a sibling to the `plaid.conf` file inside the `.plaid` directory.  It should contain the following path information:

```yaml
paths:
 PROJECT_ROOT: '{WORKING_USER}/Documents'
 LOCAL_STORAGE: '{PROJECT_ROOT}/local_storage'
 DEBUG: '{PROJECT_ROOT}/local_storage'
 REPORTS: '{PROJECT_ROOT}/reports'
 
 create: []
 local: {}
```
