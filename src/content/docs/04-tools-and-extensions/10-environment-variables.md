---
title: Set environment variables for agents and Terminal
sidebar: Environment variables
description: Set a value on this phone, override it for one agent, protect it in Settings and refresh saved copies in an MCP configuration.
updated: 3.0.0-beta.11
---

An environment variable is a name and value a program can read when it starts. A build script might use `APP_ENV` to choose a test configuration. An agent might need a provider-specific variable. These settings belong to the phone where you save them.

Use [global context](/docs/tools-and-extensions/global-context/) for instructions the model should read as text. For a service that already has an API key field, use its [provider setup](/docs/agents/bring-your-own-models/) unless its instructions specifically require an environment variable.

![Add variable opens the editor. Check the host and how changes reach running programs.](/screens/b11-environment.webp "frame")

## Add a harmless practice value

1. Open **Settings → Agents → Environment variables → Add variable**.
2. Choose **Scope → Global** for this example. This makes the value available to new local terminals, runs and agents on this phone.
3. Enter `DEMO_COLOR` in **Variable name** and `blue` in **Value**. Keep **Private** on to see how a hidden value works.
4. Tap **Save**. The saved row shows the name and a lock. It hides the value in Settings.
5. Open a **new local Terminal tab**. For this harmless example only, enter the following command.

```sh
printenv DEMO_COLOR
```

You should see `blue`. An older tab can keep its original environment. Never print real secrets or dump all your variables into a chat or support report.

### Give one agent a different value

Add the same name again, choose the agent under **Scope** and set the value to `green`. That agent's new processes get `green`. Other local processes continue using the global value. A second entry with the same name and scope is rejected. Edit the existing one instead.

Use an agent scope when only one program needs access. **Private** encrypts the saved value on this phone and conceals it in Settings. A program receiving the value can read it and pass it to child processes, including MCP servers.

## Edit or delete a variable

Tap the saved name. Change its scope or value and tap **Save**. For a private value, an empty **Replacement value** keeps the current private value. To save it as plain text, you must enter the value again.

Use **Delete**, inspect the name and scope, then confirm. If you delete an agent override, a global value of the same name can take effect again in future processes. Deleting the entry leaves running processes and existing MCP copies unchanged.

### What accepts a name or value?

- Use letters, digits and underscores. Begin with a letter or underscore. Some names used by the system are reserved.
- Enter a single line of up to 8,192 characters. Use separate fields for the name and value. Leave out shell syntax such as `export`.
- If saving fails, unlock the phone and check free space. If entries could not load, reopen AntiGem before replacing anything.

## Pass a value to an MCP server

First decide which mechanism the tool expects. A command can inherit a variable from its parent process. **Use saved variable** in an MCP editor creates an independent plain-text copy. Only non-private values on a local target are available for this action.

1. For practice, add a non-sensitive variable such as `DEMO_MODE` with value `preview`. Turn **Private** off only for a value safe to save as plain text.
2. Open the intended agent's **MCP servers** editor on this phone. Select or add the server.
3. For a command, choose **Use saved variable** under **Environment**. Pick the variable and check the resulting `KEY=value` line.
4. For HTTP or SSE, enter the server URL first. Choose **Use saved variable** under **Headers**. Verify the host, choose **Authorization**, **X-API-Key** or enter **Header name** as required by the service. For **Authorization**, **Add Bearer prefix** is appropriate only if the service requests it.
5. Review any cross-agent warning. Tap **Copy into form** or **Replace** if that name is already present. Inspect the final entry before saving the server.

For Antigravity's **Raw** mode, first supply one valid JSON server object. A nonempty `serverUrl` directs the value to `headers`. A command uses `env`. See [Custom MCP server setup](/docs/tools-and-extensions/add-your-own-mcp-server/).

A locked private value cannot be copied through this form. A paired PC or remote server cannot receive phone variables through this picker. Configure remote process variables on the intended host using its supported setup.

## The program still uses the old value

| Where it appears | How to refresh it |
| --- | --- |
| Terminal | Open a fresh local tab. A reattached session can keep old values. |
| Run | Start a new run. Existing jobs keep the environment they started with. |
| Coding agent | Finish active work, restart the affected agent or chat process and check its host. |
| MCP editor copy | Replace or delete the copied value in every affected server entry. Save and restart the MCP server if needed. |
| Remote PC or server | Check the value on that machine. A phone setting does not update it. |

If the old value persists, finish active work. Open the chat sidebar and choose **Options → Exit App**. If relevant, select **Also stop the Ubuntu chroot** so its processes restart too. Reopen AntiGem. Simply switching Android apps can leave the old processes running.
