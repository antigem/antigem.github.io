---
title: Connect your own MCP server
sidebar: Add an MCP server
description: Enter a local command or remote endpoint, choose a project scope, set headers and environment values and troubleshoot startup.
updated: 3.0.0-beta.11
aliases: ["mcp server", "add mcp", "custom mcp"]
---

Use **Custom server** when a trusted tool author gives you a command or an MCP endpoint. To connect AntiGem's own browser, notes or terminal, use the matching [built-in preset](/docs/tools-and-extensions/built-in-mcp-servers/) instead.

## Gather the right details

| The author provides | What you need |
| --- | --- |
| A program to launch | The executable, arguments, required environment and any working folder on the agent host |
| An HTTP or SSE service | The full MCP URL, transport, required headers and account access |
| A JSON configuration example | The entry for one server, its name and the values that must be replaced |

**Stdio** means the agent starts a program and exchanges messages through that program's input and output. **HTTP** and **SSE** connect to an already running service over a URL. Select a transport the server actually supports. A model API URL, a documentation page or the service's home page generally won't accept MCP requests.

Before starting, check **Settings → Connections**. The server program runs, or the network request starts, on the agent's machine. A command installed only on the phone won't be available to an agent on your PC. Keep code, file access and credentials limited to the task.

## Turn an author's instructions into fields

Suppose you already have a trusted program called `notes-index` installed on the agent host. Its instructions tell you to start it with `notes-index --folder /work/demo-notes`. These are sample values. Substitute your actual executable, arguments and an existing folder you are willing to share.

| Field | Example |
| --- | --- |
| Name | `demo-notes` |
| Command and arguments together | `notes-index --folder /work/demo-notes` |
| Command when the form splits it out | `notes-index` |
| Arguments when entered separately | `--folder /work/demo-notes` |
| Environment, if the tool needs a mode | `DEMO_MODE=preview` |

A custom name such as `demo-notes` helps distinguish this server in tool lists. Use a short name beginning with a letter or digit. Codex and OpenCode allow up to 64 letters, digits, hyphens and underscores, with a letter or digit first.

For a URL, use the server's complete address, such as `https://example.com/mcp` with the actual host and path substituted. Enter only required headers, one per line in `Name: value` form. Check the destination first. A locally saved header can be stored in plain text.

## Codex

1. Open **Settings → Agents → Codex → MCP servers → Quick presets → Custom server**.
2. Enter a unique **Name**. Choose **Local (command)** for a program or **Remote (HTTP)** for a URL.
3. For local, enter the launch command and its arguments together under **Command**. Enter any **Environment** values one per line as `KEY=value`. For remote, enter the full **URL** and any **Headers**.
4. Leave **Startup timeout (seconds)** blank unless startup is slow. Enter a positive whole number, such as 60, to allow a longer start. This controls startup only.
5. Tap **Save**. Check the resulting row for **Connected** and a tool count. Open **Details** if the check fails. **Retry** repeats the check. **Retry MCP reload** applies saved changes that Codex could not load.
6. Start a fresh chat. Codex saves servers on the selected host, where its command-line client can also use them.

## OpenCode

1. Open **Settings → Agents → OpenCode → MCP servers → Quick presets → Custom server**.
2. Give it a **Name** and select **Local (command)** or **Remote (HTTP)**.
3. Enter **Command** with arguments and optional **Environment** lines, or enter **URL** and **Headers**. Tap **Save**.
4. Wait for the status or start a new OpenCode chat if prompted. Refresh the list. Check that your model has tool support enabled.
5. Entries saved through AntiGem offer **Edit** and removal. If an entry says it came from the OpenCode configuration, review that original configuration on the host when editing is unavailable here.

![Choose a preset or Custom server for OpenCode. Read the current project first.](/screens/b11-open-mcp.webp "frame")

## Claude Code

1. Open the intended project first if the server is for just one workspace. Go to **Settings → Agents → Claude Code → MCP servers → Quick presets → Custom server**.
2. Enter **Name** and choose **Transport**. Use **stdio** for a local program, **http** for an HTTP endpoint or **sse** when the author specifies SSE.
3. Choose **Available in**. **All projects** follows your user setup. **This project (me)** limits the entry to your local project configuration. **This project (.mcp.json)** writes a project file that could be shared with other people. Keep private headers, keys and machine-specific paths out of shared files.
4. For stdio, enter **Command and arguments** together and any **Environment** lines. Use a path without spaces because this editor separates arguments at whitespace. For a remote transport enter **URL** and **Headers**.
5. Tap **Add**. Claude starts the server and checks its tools. Expand the result to inspect the list or the error. Start a fresh chat under the same project.

If a saved entry has no general editor, keep a private copy of its intended setup before changing it at its original source or removing and re-adding it. The **Edit** action on a device identity warning can be limited to refreshing that identity.

![Claude Code has a distinct MCP list. The project and account status appear above it.](/screens/b11-claude-mcp.webp "frame")

## Antigravity

1. Go to **Settings → Agents → Antigravity → MCP Servers → Quick Presets & Templates → Custom server**. The **Cascade MCP Catalog → Add Server** shortcut also opens the editor.
2. Supply **Server Name**. For **Stdio**, enter the executable under **Command** and put the remaining arguments in **Arguments**. Use **Working Directory** if the tool must start in a particular folder. Enter environment values one per line.
3. For a URL-based configuration, choose **SSE** and enter **SSE endpoint URL** and the required **HTTP Headers**. Check compatibility with the server's instructions.
4. To enter the server as JSON, choose **Raw**. Provide a single server object. Put the name in the separate name field. The object must have a `command` or `serverUrl`.
5. Tap **Save**, then **Test & Refresh**. Expand **Details** to see the tools the hub discovered and any error.

The sample command above would look like this in **Raw**.

```json
{
  "command": "notes-index",
  "args": ["--folder", "/work/demo-notes"],
  "env": { "DEMO_MODE": "preview" }
}
```

For a service, use its actual `serverUrl` and a `headers` object if required. Avoid pasting entire multi-server configurations or account files.

## Confirm the connection safely

Start a new chat with the same agent. Ask **“List the tools exposed by demo-notes. Don't read any documents or change files.”** Replace the sample name. Compare the reply with the tools reported by the server page. Then try a narrowly scoped read on a disposable file and inspect the actual tool step.

If the tool fails, check the smallest relevant issue first.

- **Save disabled.** Supply the name and command or URL. Include the URL scheme and verify any timeout is valid.
- **Program not found.** Check that the executable and dependencies are installed on the agent host. An interactive shell alias may be unavailable to a process started by the agent.
- **Wrong folder.** Use the absolute path on that host and check working directory and scope.
- **Unauthorized.** Verify the operator's header name, key and account access. For built-in phone tools with a device ID warning, edit and save the existing entry to refresh its identity.
- **Starts but lists no tools.** Verify transport and server capabilities. A service can provide resources without exposing the action you wanted.
- **Uses an old value.** Update any [saved variable copies](/docs/tools-and-extensions/environment-variables/) in the MCP form. Reload the server and start a fresh chat.

Finish active work before disabling a connection. Turn off its switch or remove the saved entry. Revoke credentials separately if the outside service should no longer be accessible.
