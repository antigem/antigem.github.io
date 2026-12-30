---
title: Which browser will an agent use?
sidebar: Browser Bridge
description: Choose the Android browser or a computer browser, identify the active tool and recover a missing Browser connection.
updated: 3.0.0-beta.11
---

For a task in AntiGem's Android **Browser**, use the built-in browser and your agent's **Browser** MCP preset. No Chrome extension is required on the phone.

[AntiGem Browser Bridge](https://github.com/antigem/antigem-browser-extension) is a separate companion for an agent configured to use Chrome on a computer. A Chrome session on the PC can contain different logins, tabs and downloads from AntiGem's Android browser.

## Open a page yourself on the phone

1. Open **Browser** from the Android page switcher.
2. Enter the site address. Check the tab and account you intend to use.
3. To change where links from chat open, find **Settings → Chat & navigation → Links → Open chat links in**.

For tabs, desktop display and page-loading problems, see the [Browser guide](/docs/using-the-app/browser/).

## Give a coding agent access to Android Browser

1. Open **Settings → Agents**, choose the same coding agent you're using in chat and open its **MCP servers** page.
2. Find **Browser** in the presets. Review the server and save it. Wait for the agent to load its tools.
3. In that agent's chat, try a public page with no personal account.

```text
/browser_mcp Open https://example.com in AntiGem's browser.
Tell me the heading. Do not sign in, submit forms or download anything.
```

4. Open Android **Browser** and look for the page. If an agent is controlling it, use **Unlock** for manual control. Stop the turn in chat if you want to end the task.

A slash command sends instructions to the agent. The Browser tool still needs to be connected and available for that agent.

![In Android, check the active agent's Browser server and tool count before asking it to open anything.](/screens/b11-browser-connected.webp "phone")

## When the agent is on a computer

Check **Settings → Connections → Running on**. A connected PC can have its own browser integration. Pairing a PC by itself doesn't install a browser tool or transfer Android site logins. Ask which browser tools the agent can see before asking it to open anything private.

If your intended destination is the computer's Chrome profile, check the browser integration in [AntiGem for PC](https://github.com/antigem/antigem_for_pc) on that computer. If it is the phone, look for the Android Browser preset and check the phone connection.

If an Android browser plugin reports that it can't run on a connected PC, save your work. Open the sidebar's computer button, return to **Use this phone** and reopen AntiGem before retrying that plugin.

## Fix a missing or wrong browser

- **The agent says it has no browser** — Check the active agent, the server's enabled state and connected tools. Refresh the server or begin a new chat after it connects. [MCP setup](/docs/tools-and-extensions/built-in-mcp-servers/) covers the presets.
- **The wrong page or account opens** — Stop the task and check the browser on each device. Test with a public page first. Avoid copying login cookies between devices.
- **A PC development site won't open on Android** — `localhost` on the phone points to the phone. Check whether the server is on the same device or available through a configured [port forward](/docs/power-features/server-mode/#port-forwards).
- **The app loses contact halfway through** — Reconnect the original machine. Check the page for completed actions before repeating anything that changes data.
