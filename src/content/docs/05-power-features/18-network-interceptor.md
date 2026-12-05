---
title: Network Interceptor
description: "See what the apps on your phone send and receive, edit and replay requests, try your own API calls, get a privacy report, and let AI agents look at the traffic."
updated: 2.0.6
---

The Network Interceptor shows the network traffic of the apps you choose: every request and answer, with headers and bodies. Use it to debug an app or a site you are building, to see what an app sends about you, or to let an AI agent find out how an app talks to its server.

**Where:** ☰ → **Settings** → **Network Interceptor** (off by default)

## Turn it on

:::steps
### Switch it on

Open **Settings → Network Interceptor** and turn the switch on. Nothing is downloaded or started before that.

### Download the engine

Tap **Download**. The capture engine is downloaded only when you press it.

### Open the page and pick apps

The **Network Interceptor** page is now in the page switcher. Choose the apps to capture and tap the start button.
:::

It captures through a **VPN** on this phone (no other device needed), or, on rooted phones, in **Root mode** without a VPN. To see inside HTTPS, the apps have to trust AntiGem's certificate: the page shows how. Many apps only trust the phone's own certificates, which needs root.

## What you can do

| Part | What it is for |
| :--- | :--- |
| **Traffic** | Every request, live: filter, group by host or app, open one to see its request, answer and timing, or edit it and send it again |
| **Breakpoints** | Pause matching requests, change them and send them on, or answer them yourself |
| **Rules** and **Scripts** | Change requests and answers automatically, with rules or small JavaScript scripts |
| **Tools** | Compare two requests, decode data, the map of an app's endpoints, export a session (HAR), and the **Privacy report**: what each app sends about you, and to whom |
| **APIs** | Try your own API calls, like a small Postman |

A bubble over other apps shows the capture while you use the app you are watching.

## With AI agents

Add the **Network Interceptor** preset to an agent's MCP servers (it shows once the engine is on the phone). The agent can then start a capture, read the traffic, and add rules and scripts. What it does shows on the page at once, and the other way round. See [Built-in MCP servers](../04-tools-and-extensions/02-built-in-mcp-servers.md).

> [!NOTE]
> Turning the switch off stops the capture and hides the feature everywhere. Your sessions, rules, scripts and the certificate stay.

:::cards
- [Built-in MCP servers](../04-tools-and-extensions/02-built-in-mcp-servers.md) — The presets agents can use.
- [Device access](./07-device-access.md) — ADB, Shizuku and root.
:::
