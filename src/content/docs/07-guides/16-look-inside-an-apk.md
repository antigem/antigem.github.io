---
title: "Check REA from chat"
sidebar: "Check REA in chat"
description: "Confirm the right agent has the tool connection before deciding whether to use it."
updated: 3.0.0-beta.11
---

Complete [REA setup](../05-power-features/06-reverse-engineering.md) first. Leave attachments empty for this check.

![If the dialog reports that REA is missing, choose Open REA setup. A saved entry alone cannot start the tools.](/screens/b11-codex-mcp.webp "phone")

1. Go to **Settings → Agents**. Open the agent you configured, choose **MCP servers** and look at the REA entry. A listed entry can be saved but disconnected. Check for a successful status or available tools.
2. Return to chat. Start a new conversation with that agent on the same host.
3. Send the question below. If a request appears for file, shell or device access, decline it. Listing the connection is enough.

> Which REA tools are available in this chat? Just report the connection status. Don't open files, inspect apps or run any tools.

Compare the reply with the MCP server's own status and tool list. A plausible reply alone is not proof of a working connection. In on-demand mode you may see a small set of entry tools.

If the agent cannot see the connection, check that agent's MCP settings, retry the connection and reopen a fresh draft. If the health check fails, return to [setup recovery](../05-power-features/06-reverse-engineering.md#if-setup-stops). Disable the MCP entry when you no longer need it.
