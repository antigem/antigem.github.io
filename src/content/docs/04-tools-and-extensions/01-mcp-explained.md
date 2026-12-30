---
title: Give an agent a tool with MCP
sidebar: How MCP works
description: Learn what a tool server does, connect one to your current agent, check the result and turn it off again.
updated: 3.0.0-beta.11
aliases: ["mcp", "agent tools", "connect mcp", "tool missing"]
---

A model can explain how to open a page. To actually open it in AntiGem, the agent needs a browser tool. **MCP** stands for **Model Context Protocol**. It is a way for an agent to discover and call tools provided by another program.

The program offering the tools is an **MCP server**. It can be part of AntiGem, a command running on the same machine as your agent, or a separate online service. You can use an AntiGem preset without setting up a public server.

## Try one read-only task

1. In a coding chat, tap the sliders beside the model and choose **Settings → MCP servers**. For Antigravity the page is **MCP Servers**. You can also start from **Settings → Extensions → Agent tools** and select the agent.
2. Check the target machine and project. Open **Quick presets** or **Quick Presets & Templates** and choose **Browser**. A preset fills in the connection details. Keep its generated values private.
3. In Claude Code, check **Available in** and tap **Add**. In Antigravity, Codex or OpenCode tap **Save**.
4. Find the server in the list. Look for **Ready**, **Connected** or a tool count. If it connects when the next chat starts, open a new chat with this agent.
5. Close private browser tabs. Ask **“Use the Browser tool to open https://example.org in a new tab and tell me the first heading. Don't follow links or submit anything.”**
6. Review any approval. Expand the resulting tool step in chat and check the tab in **Web Browser**. An answer without a browser step may be a guess.

Now try [the Browser walkthrough](/docs/guides/test-your-site-in-the-browser/) or choose another [built-in tool](/docs/tools-and-extensions/built-in-mcp-servers/).

![Codex lists its built-in tools under Quick presets. The account and project appear above them.](/screens/b11-rea-up.webp "frame")

## Which part do I need?

| Goal | Choose |
| --- | --- |
| Connect a model using an API key | [Agent provider settings](/docs/agents/bring-your-own-models/) |
| Give an agent an action, such as opening a browser tab | An MCP server or a tool the agent already has |
| Teach the agent when and how to perform a task | A [skill](/docs/tools-and-extensions/skills/) |
| Reuse a prompt by typing a short name | A [custom command](/docs/guides/make-a-slash-command/) |
| Install a bundle of browser features, tools or instructions | An [app plugin](/docs/tools-and-extensions/custom-plugins/) |
| Include instructions in regular chats | [Global context](/docs/tools-and-extensions/global-context/) |

Enabling one of these features doesn't automatically turn on the others. A shortcut can request a tool that the current agent cannot use yet.

## Where the tool runs

- **Built-in tools** such as Browser and Notes interact with this Android installation. A remote agent needs its permission and connection back to the phone.
- A **local command** runs where the agent runs. If the agent is on a server, that machine must have the program, dependencies and files the command needs.
- A **remote service** receives requests at the supplied URL. Check its operator, data handling and account requirements before sending content.
- An agent can have **native tools** as well. Its own command runner and the MCP preset that controls visible Terminal tabs are separate.

Antigravity, Claude Code, OpenCode and Codex keep separate tool lists. Adding a server to one won't give it to another. The On-device agent has no MCP tool calls. For a second agent, see [Connect the same tool to several agents](/docs/guides/same-mcp-for-every-agent/).

## Read connection status

| Status or symptom | What it means and what to do |
| --- | --- |
| Added | The configuration exists. Open its server row to check whether it connects. |
| Connecting, Starting or Testing | Wait for startup. A local command may be starting for the first time. |
| Connects with the next chat | Start a fresh chat on the same agent and host. Return to the server list to check the result. |
| Ready or Connected | Check the number of tools and, when available, expand the list to verify the specific action. |
| Needs sign-in | Complete that service's own authorization. An agent login alone may not give access. |
| Disabled or Stopped | Check the switch, host and prerequisite feature. Enable only what you need. |
| Failed | Read the error beside the server or in **Details**. Check the host, command, URL and required permissions before trying again. |
| Device ID changed | Tap **Edit**, review the phone and **Save**. This refreshes the saved identity for that entry. Repeat for affected entries in other agents. |

If the model can answer text but ignores a tool, check that the model supports tool calls, the current chat can use that server's scope and [permission rules](/docs/agents/permissions/) allow the request. Open a fresh chat after changes. If **all** servers and agents are offline, open **Settings → About & help → Troubleshoot** before changing individual entries.

![The selected server shows Connected and a tool count. Use Details to check it or Edit to change its settings.](/screens/b11-browser-connected.webp "phone")

## Refresh one agent's tools

- **Antigravity** uses its running hub. Under **MCP Servers**, use the refresh action on one server or **Test & Refresh** for the list.
- **Claude Code** starts configured servers to discover their tools. Check the current project, the entry's scope and its error or tool list. Reopen an affected chat after changing the configuration.
- **OpenCode** can also show entries from its own configuration. Use refresh, then start a new chat. If a row has no edit action, check the original source of that entry.
- **Codex** can save a configuration even when the connection test fails. Open **Details** and use **Retry** for the server. Use **Retry MCP reload** when applying the saved configuration failed.

## Stop or remove a server

End the current task first. In the same agent's MCP settings, turn off the server where a switch is available. This keeps the saved details for later. The bin removes an editable configuration after confirmation. Check a new conversation after the change. A separate entry from a plugin, another project or another agent can remain active.

Before enabling a new server, consider what the tool can read, change or transmit. Server startup itself can run code. Keep the tool list small, use a practice project and approve one action at a time. If an outside service no longer needs access, revoke its credential with that service too.
