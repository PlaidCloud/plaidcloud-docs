---
title: Upgrade
description: Upgrade your PlaidLink agent to the latest version to access new features, security patches, and improved system compatibility.
sidebar:
  order: 4
---

A manual upgrade of PlaidLink may be necessary if the agent does not have sufficient privileges to update itself when new versions are released or a manual upgrade process is desired.

## Download the Agent

Download the new version as in [Download the Agent](/reference/cli/plaidlink/install/#download-the-agent).

## Stop the Current Agent

Type **`Services`** into Windows' search bar and open the service manager. In the list of services, find **`PlaidCloud Agent`**.

Right click on the **`PlaidCloud Agent`** service and select *Stop*.  Once the service successfully stops, continue on.

## Extract the Agent

Navigate to the current location of the installed agent.

```bash
C:\Users\<Username here>\src\
```

Rename the current installation folder so that it will no longer be referenced.  For example `Plaidlink_Old_12122022`

Extract the downloaded zip file to an install it in this location. Generally, this location will be:

```bash
C:\Users\<Username here>\src\plaidlink
```

## Start the Agent

Return to the *Services* window.  Right click on the **`PlaidCloud Agent`** service and select *Start*.

Type **`Services`** into Windows' search bar and open the service manager. In the list of services, find **`PlaidCloud Agent`**.

Right-click the service and select **`Start`** to start the agent.  Once the agent shows in the **`Running`** state, the agent is now operational again on the new version.

An agent installed by an older version keeps its manual-start service, so it stays offline after a reboot. To switch it to automatic start, run `install_windows_service.bat` or `.\PlaidLink.exe install` from the new folder. When the service already exists, the install switches it to automatic start and restarts it when the agent is enrolled.
