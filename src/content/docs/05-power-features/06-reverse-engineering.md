---
title: "Set up REA and confirm the connection"
sidebar: "REA setup"
description: "Prepare the optional inspection tools for software you own, then check whether your agent can see them."
updated: 3.0.0-beta.11
aliases: ["rea", "reverse engineering"]
---

REA is an optional set of tools for examining Android software you own or have permission to review. Its **MCP server** is the connection that advertises those tools to an agent. Installing the tools and connecting them are separate steps.

For ordinary chat, file editing and browser previews you can leave REA off. This walkthrough ends at a connection check.

## Prepare the local environment

1. Complete [local Linux setup](../01-getting-started/06-first-launch.md). Open **Settings → Connections** and verify the current host. A local installation won't automatically provide tools to a remote agent.
2. Go to **Settings → Device tools → REA · Reverse Engineering**. Tap **Get setup files**. Review the source and wait for the component list. A setup file download alone doesn't install the tools.
3. Open **Parts and dependencies**. Check the Ubuntu environment status and the required REA and MCP launcher components. Use **Review installation** to inspect downloads and storage needs before you confirm. Start with the required parts.
4. Keep the installer open. Read the output if a package needs attention. Under **Check it works**, choose **Run health check**. Review missing dependencies separately from optional tools.

:::gallery
![Get setup files prepares the installer. Review the host and components before proceeding.](/screens/b11-rea.webp "frame")

![Choose the same agent you intend to use in chat.](/screens/b11-rea-group.webp "phone")
:::

## Connect the agent

Choose **Connect REA to your agent**. Open the intended agent's **MCP servers**, select **REA** and review the suggested setup. If available choose **On demand** and keep only the groups you need. Apply the configuration, wait for the server to respond and open a fresh chat for that same agent.

[Check the connection from chat](../07-guides/16-look-inside-an-apk.md). You don't need to upload or inspect a package for this check.

## If setup stops

- **Setup files out of date** — Use **Check for update** or **Download again**. Review the required parts and run the health check again.
- **JADX missing** — Refresh the setup files and check whether the required component was installed successfully. A warning about a suspicious archive is a reason to stop and verify the file. Do not relax archive safety checks.
- **Health check passes but no tools appear** — Compare the active agent and execution host with the installed launcher. Refresh the tool list or retry the MCP connection. An MCP error is separate from a missing optional component.

## Disconnect

Disable or remove the REA connection under that agent's MCP settings. Repeat for any other agent you connected. Stop any active session before uninstalling components. Removing a shared Ubuntu environment can erase unrelated work. You can disconnect a tool without deleting Linux.
