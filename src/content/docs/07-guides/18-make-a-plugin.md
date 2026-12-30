---
title: Make a word-count plugin with an agent
sidebar: Make a plugin
description: Create a small tool that works on supplied text, inspect the draft, test the result and connect it to a fresh chat.
updated: 3.0.0-beta.11
---

Build a plugin called **Word Counter** that counts whitespace-separated words in text you supply. It needs no websites, accounts or file permissions. You can ask an agent to write it, then review its files and results before using it.

## Connect the developer tools

1. Choose a coding agent and a model that supports tools. In its chat, tap the sliders and open **Settings → MCP servers**.
2. Choose **Plugin Developer** in the presets. Check the target and tap **Save** or **Add**. Start a new chat under that agent.
3. Ask **“Use the Plugin Developer MCP to list the bundled SDK guides. Don't install anything.”** Inspect the tool step. If the agent has no such tools, check [MCP setup](/docs/tools-and-extensions/mcp-explained/).

**Plugin Developer** gives access to creating and managing plugins. **Custom Plugin MCP** lets an agent use one finished plugin. You can withdraw the developer connection when you finish creating the tool.

![For plugin authors also includes the SDK and examples for working on a PC.](/screens/b11-plugin-author.webp "phone")

## Create and inspect a draft

Send the following in the same chat. If you changed or removed the `/custom_plugin` preset, ask directly for the Plugin Developer MCP.

> /custom_plugin Create a draft named Word Counter with the ID word-counter. Read the bundled SDK first. Add a count_words tool that takes a string named text, trims it and counts whitespace-separated words. Empty or whitespace-only text must return zero. Reject non-string input. Include a short usage skill. No website, file, storage or network access. Show me the manifest and worker for review. Stop before installation.

Check the result before continuing.

- **manifest.json** should identify the plugin, version and the `count_words` tool with a required string field named `text`.
- **worker.js** should handle that tool and return a count. A word counter has no reason to read files, open web pages or send your text anywhere.
- **skills/** can contain a short Markdown guide describing the tool. A draft alone does not register it in a chat.

Ask the agent to explain any unfamiliar code. Instructions in a prompt do not enforce a technical restriction on what a plugin can do. Review the code and requested access yourself.

## Install and check a real tool call

If you trust the reviewed draft, check that the intended plugin host is active, then ask the agent to request installation and show the resulting ID and tools. Review the approval in AntiGem before confirming. You can also request a ZIP and choose **Settings → Extensions → App plugins → Add ZIP**.

Ask the agent to call the installed tool through Plugin Developer with each of the following inputs. Check the actual tool result in the conversation.

| Supplied text | Expected count |
| --- | --- |
| `red green blue` | 3 |
| `one   two` | 2 |
| Empty string | 0 |
| Only spaces | 0 |

A tool list confirms registration. A call with a known answer checks the behavior. If a call fails, ask the agent to inspect the plugin's worker logs, explain the first error and revise the **draft**. Review the changes, raise the version and update the existing installation using the same ID. **Reload** alone does not install draft edits.

## Use the finished plugin

1. In **Settings → Extensions → App plugins**, find Word Counter. Check its switch, ID and version.
2. Open the intended agent's **MCP servers → Custom Plugin MCP** and select Word Counter. Save or add the connection.
3. Start a fresh chat. Ask **“Call Word Counter's count_words tool on ‘tea with milk’ and show the result.”** Look for the tool step and the count **3**.
4. Type `/plu:` to locate the included usage skill. If only one agent should use it, leave other agents disconnected.
5. Disable **Plugin Developer** when you only need the finished tool.

To keep a package, use **Download as ZIP** on the plugin card. Check `Downloads/AntiGem` and review the ZIP before sharing. For computer development, use **App plugins → Repositories → For plugin authors → Download plugin SDK ZIP** and start with `pc-development.md`. See the [plugin SDK](/docs/plugin-sdk/overview/) for worker and manifest details.
