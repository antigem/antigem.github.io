---
title: Test a site with Browser MCP
sidebar: Browser MCP walkthrough
description: Connect a coding agent to AntiGem's browser, check a page together, reproduce an error, release a locked tab and fix a missing Browser tool.
updated: 3.0.0-beta.11
aliases: ["browser mcp", "browser automation", "browser tools"]
---

Use **Browser** MCP to let an agent read or interact with websites inside AntiGem. Try a public page or a disposable copy of your own site first. Close private tabs and use test data. An agent with browser tools can interact with signed-in pages.

## Connect the agent you will actually use

1. Open **Settings → Agents** and choose the agent for this chat. You can also open the sliders beside the model and tap **Settings**.
2. Find the row for that agent below. Select **Browser**, review the prefilled connection and finish adding it. Keep the generated address and headers private.
3. Check the server list. A connected entry can show a tool count. If it says **Connects with the next chat**, start one. Refresh the list after the chat opens.
4. Start a new chat with that same agent and a model capable of calling tools. Keep [approvals](/docs/agents/permissions/) on.

| Agent | Path from its settings |
| --- | --- |
| Codex | **MCP servers → Quick presets → Browser → Save** |
| Claude Code | **MCP servers → Quick presets → Browser**. Check **Available in**, then tap **Add**. |
| OpenCode | **MCP servers → Quick presets → Browser → Save** |
| Antigravity | **MCP Servers → Quick Presets & Templates → Browser → Save**, then **Test & Refresh** |

The browser runs on the phone. Connecting an agent on another machine requires that host's route back to AntiGem's phone tools. The agent's own **Browser** chat link, the **Android** automation preset and **Automation endpoint** are separate features.

![On this installation the Browser preset connected with 18 tools. Your tool count may differ.](/screens/b11-browser-connected.webp "phone")

## Check a page without changing anything

In the new chat send a request like this.

> /browser_mcp Open https://example.org in a new tab in AntiGem. Report the page title and first heading. Do not follow links, submit forms or change anything. Release the tab when done.

Review any tool requests. Open **Web Browser** in the page switcher. Look for the new tab. Expand the browser step in chat and compare its result with the actual page. A correct guess without a tool call doesn't establish a connection.

If the command is missing, ask the same question without `/browser_mcp` and explicitly request the connected Browser tool. That slash command supplies instructions. It cannot install or authorize the server.

## Check your own page on a phone

1. Start your development server and open its address manually in [Browser](/docs/using-the-app/browser/). Confirm it loads before asking the agent to inspect it.
2. Copy the actual address. A URL beginning with `localhost` works here when the server or a forwarded port is on the phone. For a remote site, use its reachable test address.
3. Send one precise task. Replace the sample address and labels below with your own.

> /browser_mcp Open http://localhost:5173 in phone view. Open the menu, tap Help, then go Back. Report the label you tapped, the URL after the tap and whether the menu can be reopened. Take a screenshot if anything covers the link. Do not edit code or submit forms. Unlock the tabs afterward.

4. Check the evidence. If the link fails, ask the agent to repeat only that step, report the first relevant console error and list failed requests without copying cookies, authorization headers or request bodies.
5. If you also want a fix, verify the chat's project points to the source folder. Ask for one small change, inspect the diff and repeat the same steps on the same URL.
6. Ask the agent to close only the test tabs it opened. Stop the development server in the original Terminal or Run session when you are finished.

For a form, use a test account and dummy fields. Ask the agent to stop before submission unless the test environment is safe to modify. An upload sends a file to the site. Review the exact destination and file first.

## Watch, pause or take over

A moving pointer and activity label show what the agent is doing. The keyboard can be briefly unavailable during each action. A longer task can lock several tabs. Tap the tab count to find cards marked **AI**. Use **Unlock** on a tab to take it back. To end the task, stop the turn in chat and inspect any remaining locked tabs.

If you change the page yourself, tell the agent what changed and ask it to read the current page again before acting. An earlier button reference can point to an element that no longer exists.

## Reconnect when it fails

| Symptom | How to recover |
| --- | --- |
| The agent says it cannot browse | Confirm the agent, project scope and model. Check **Browser** on that agent's MCP page. In OpenCode, a custom model needs **Tools** support. Start a fresh chat after setup. |
| Device ID changed or unauthorized | Reopen the built-in server, tap **Edit** and **Save** to refresh the phone's device ID when prompted. Repeat on each affected agent. Never paste authentication headers into chat. |
| Codex saved the server but rejected the reload | Use **Retry MCP reload**. For a failed connection open **Details**, correct the entry and tap **Retry**. |
| Antigravity has stale tools | Open **MCP Servers → Test & Refresh**. Check that the hub is running on the expected host. |
| The wrong page opens | Check the tab count and URL in AntiGem's own browser. Ask the agent to list the tabs and switch to the named test page. |
| The page fails only in automation | Try the exact URL by hand first. Check for a page dialog, login requirement or a button that appears only after loading. Avoid automating sign-in credentials. |
| You want to stop future access | Disable the Browser entry where a switch is available, or remove it from that agent's settings. Review other agents separately. End existing work and reopen a new chat. |

See [MCP setup and troubleshooting](/docs/tools-and-extensions/mcp-explained/) for connection states and [the browser guide](/docs/using-the-app/browser/) for website file pickers, cache and diagnostic logs.
