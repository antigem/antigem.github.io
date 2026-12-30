---
title: Build a plugin for AntiGem
sidebar: Build plugins
description: Choose a worker or a skill-only plugin, connect the developer tools and test a real tool call before distributing a ZIP.
updated: 3.0.0-beta.11
---

A plugin adds callable tools or instructions to AntiGem. A **worker** is JavaScript that runs inside the plugin host and handles tool requests. **Skills** are Markdown guides that explain a task. A package can contain either or both.

![Find the repository guide and SDK ZIP under For plugin authors.](/screens/b11-plugin-author.webp "phone")

If you want a standalone screen with buttons and saved data, [build a Mini App](/docs/developers/build-mini-apps/). A plugin's primary interface is its tools and skills. Standard Chrome toolbar popups and side panels are unavailable.

## Choose how to build

### With a coding agent

1. Open **Settings → Agents → your agent → MCP servers**. Choose **Plugin Developer** under the presets. Check the target and tap **Save** or **Add**.
2. Start a new chat on the same agent. Ask it to use `webview_extension_docs` to read the bundled SDK and propose a manifest with the fewest permissions needed.
3. Follow [Make a word-counter plugin](/docs/guides/make-a-plugin/). Ask for a draft, review its files and approve installation only when you understand what it does.
4. Use the [developer MCP](/docs/plugin-sdk/developer-mcp/) to inspect registered tools, run one with controlled input and read worker errors.

### By hand or from a PC

1. Open **Settings → Extensions → App plugins → Repositories → For plugin authors → Download plugin SDK ZIP**. Copy the archive to your computer and open `pc-development.md`.
2. Follow the [minimal plugin walkthrough](/docs/plugin-sdk/overview/) or copy the SDK's `examples/hello-mcp/` into your own project.
3. Include `manifest.json`, the referenced worker and any relative dependencies. Add [skills](/docs/plugin-sdk/skills/) under `skills/` if needed. Keep your plugin ID stable and increment the version for updates.
4. ZIP the folder contents so the manifest is at the top. On the phone choose **Settings → Extensions → App plugins → Add ZIP**. Review permissions and confirm the installation.

## Check what actually works

In **App plugins → Installed**, inspect **Details** and check the switch, ID, version and tool count. The worker can start as soon as the plugin is enabled. A successful install shows that its startup completed. Check the tool's real result separately.

Open the target agent's **MCP servers → Custom Plugin MCP** and select this installation. Save the connection and start a new chat. Ask the model to use the tool with a known input. Inspect the tool card, expected result and any error. Try invalid input as well. A listed schema helps the agent choose arguments. The worker must validate them before acting.

If a plugin interacts with a page you control, use a test account. Confirm the result on the page. Avoid changing a real account while debugging. Turning off the worker cannot undo an outside action that already completed.

## Reference and distribution

- [Manifest and lifecycle](/docs/plugin-sdk/lifecycle/) covers identity, storage, installation, worker startup and reloads.
- [Chrome API reference](/docs/plugin-sdk/chrome-api/) explains which extension calls are implemented in AntiGem.
- [Native API](/docs/plugin-sdk/antigem-api/) describes the extra file and browser actions guarded by `antigemFiles`.
- [MCP transport](/docs/plugin-sdk/mcp/) covers connecting a single plugin and diagnosing discovery or dispatch failures.
- [PC development](/docs/plugin-sdk/pc-development/) and [plugin repositories](/docs/plugin-sdk/plugin-repository/) cover packaging and updates.

For user-facing setup, link people to [Install and manage AntiGem plugins](/docs/tools-and-extensions/custom-plugins/). They need the plugin ZIP or a compatible repository and the **Custom Plugin MCP** preset for the agent they want to use.
