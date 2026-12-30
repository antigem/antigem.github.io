---
title: Connect the same MCP tool to several agents
sidebar: Share a tool across agents
description: Add the Browser preset to each coding agent you use and find out why a tool works in one chat but appears missing in another.
updated: 3.0.0-beta.11
---

Each coding agent keeps its own MCP configuration. Use **Settings → Extensions → Agent tools** to reach the pages for the agents you enabled. The examples below use **Browser**. Repeat only for agents you want to have that access.

## Add the first connection

1. Pick a coding agent and open a chat with it. Tap the sliders beside the model and choose **Settings → MCP servers**. For Antigravity the page is **MCP Servers**.
2. Check the target machine. If Claude Code should use the tool only in one project, select that project before opening Settings.
3. Choose **Browser** from the presets. Keep the generated endpoint and headers intact. Avoid copying them between machines or publishing them.
4. Complete the setup for your agent below. If the preset says **Added**, look for the existing server and check its status before trying to add another copy.

| From Settings → Agents | Finish setup | How to check |
| --- | --- | --- |
| Antigravity → MCP Servers | **Quick Presets & Templates → Browser → Save** | Tap **Test & Refresh**, then check **Ready** and the discovered tools. |
| Claude Code → MCP servers | **Quick presets → Browser**, review **Available in**, then **Add** | Wait for **Connected** and inspect the tool list in the intended scope. |
| OpenCode → MCP servers | **Quick presets → Browser → Save** | Start a new chat if required. Refresh the list and confirm the server is enabled. |
| Codex → MCP servers | **Quick presets → Browser → Save** | Check **Connected** and the tool count. If saving succeeded but reload failed, use **Retry MCP reload**. |

Use **Back** to choose your next enabled agent. For each one, check the host and add the preset separately. On-device chats don't have MCP tools.

:::gallery
![Choose each enabled agent separately in Agent tools.](/screens/b11-tools-agent.webp "frame")

![Check the number of connected tools after adding the preset.](/screens/b11-browser-connected.webp "phone")
:::

## Confirm every connection

Close personal tabs. Start a new chat for each agent and use the same short request.

> Use AntiGem's Browser tool to open https://example.org in a new tab and report the first heading. Do not follow any links. Unlock the tab when done.

Open **Web Browser** to check the tab, and expand the tool step in that conversation. Close the test tab before repeating with another agent. The same answer from two agents doesn't establish that both used the browser.

## If only one agent fails

- Verify the model can call tools. In OpenCode check **Providers → Manual**, edit the model's provider and inspect **Tools**.
- Check the correct project and host. A personal project scope in Claude Code won't appear in a different project.
- If the row says **Device ID changed**, tap **Edit → Save** in that agent's entry. Do the same on each affected configuration.
- If a connected PC or server cannot reach phone tools, reconnect the intended machine and check the connection's phone-tool setup. Avoid replacing generated URLs with guesswork.
- If the app shows a connected server and an old chat says the tool is missing, try a new chat and inspect its [permission mode](/docs/agents/permissions/).

## Reuse a custom server

For [a command or URL you supply](/docs/tools-and-extensions/add-your-own-mcp-server/), copy the necessary fields into each agent's own editor. Check executable paths and transport support separately. Keep credentials out of shared project files. When a key changes, update every saved copy that uses it.

To withdraw access, finish current tasks, then turn off or remove the server under each agent. Stopping the task in one chat cannot disable other agents' configurations.
