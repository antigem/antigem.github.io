---
title: Choose a built-in MCP preset
sidebar: Built-in MCP servers
description: Match each preset to a task, check what it can access and try a small prompt before giving it more work.
updated: 3.0.0-beta.11
---

A preset prepares the connection to a tool for one agent. Open **Settings → Agents → your agent → MCP servers → Quick presets**. For Antigravity, open **MCP Servers → Quick Presets & Templates**. You can also reach the enabled agents through **Settings → Extensions → Agent tools**.

Choose a preset, review the target and tap **Save** or **Add**. Start a fresh chat with a tool-capable model. Ask for one specific action and expand its tool card to inspect the result. If a preset is marked **Added**, find its existing row instead of creating another copy.

![Agent tools lists separate settings for each enabled agent. Choose MCP servers under the intended one.](/screens/b11-tools-agent.webp "frame")

## Browser

Lets the agent work inside AntiGem's browser. It can inspect page text, follow links, interact with controls, fill forms, take screenshots and inspect page errors. It can reach tabs where you are signed in.

- Close unrelated private tabs and open a public example or your own test site.
- Try **“Use Browser to open https://example.org and read the first heading. Stop there.”**
- Look for the new tab. **Unlock** gives you control of a locked tab. Stop the agent's turn separately. See [Browser MCP walkthrough](/docs/guides/test-your-site-in-the-browser/).

## Terminal

Gives the agent access to visible Terminal sessions and their output. The agent can type commands, manage tabs or stop a process. Check the [terminal destination](/docs/using-the-app/terminal/) and avoid leaving sensitive output open.

Try **“Open a new terminal tab, print only the working directory and leave the tab open.”** Compare the path with the intended machine and project. If the assistant ran a command but no tab appeared, check whether it used the Terminal MCP tool or its ordinary shell.

## Android

Lets an agent interact with the phone's screen through Android Automation. This can include reading visible text, tapping and typing. Additional device access can extend what it can do.

Open **Settings → Device tools → Android Automation**. Review the service permissions and enable **AntiGem Android Automation** in Android Accessibility only if you want this access. Return and check **Running**. Use a harmless screen and ask **“Which screen is visible? Don't touch anything.”** Stop if private information appears. Disable the server and turn off the accessibility service when finished. See [Android Automation](/docs/power-features/android-automation/).

## Notes & To-dos

Reads and edits the ordinary notes and lists on this device. Use sample data. Ask **“Create a to-do list named Demo errands with the items Pens and Paper. Leave other notes alone.”** Open **Notes → To-dos** and check the list. Ask for changes by list name. A name shared by multiple lists can lead to ambiguity.

Private Space has separate protection. Never ask an agent to copy passwords, private keys or recovery codes into a note.

## Jarvis

Gives the selected Jarvis agent actions for conversations, tasks, speech and supported app controls. Open **Settings → Jarvis → Agent & model** and **Setup for this agent** to connect the right agent. Use **Check setup again** after making changes. Ask **“Show the board.”** Review the active tasks and any outstanding permissions. See [Jarvis](/docs/power-features/jarvis/).

## Theme

Lets an agent inspect and adjust the current colors. Ask **“Read the current theme mode, Monet setting, accent and palette. Leave them unchanged.”** Keep those values so you can undo your experiment. To try a change, ask it to enable Monet colors and change just the accent. Check **Settings → Appearance → Theme & colors**. See [Make a theme](/docs/guides/make-a-theme/).

## Language

Helps create and edit translations of the app's interface. Open **Settings → Languages → Create or import** and work on a copy of a translation. Try **“Check this translation for missing placeholders. Report the first three without changing the text.”** Use **AI replies** for the language the assistant writes in. See [Language settings](/docs/settings/language/).

## Pets

Lets an agent create and work with AntiGem pet packs. For example, ask **“Suggest a small pixel-art pet and describe its idle and working animations before creating it.”** Review any resulting pet under **Settings → Appearance → Pets → My pets**. Use **Try action** in its customization page to see the animation. See [Pets](/docs/power-features/pets/).

## Mini App Developer

Helps an agent create and debug an app that runs inside AntiGem. Open **Mini Apps** from the chat drawer and use the `</>` menu to enable **Developer mode** for development apps. Try **“/mini_app Make an offline packing checklist with no external services or account.”** Review the app and its permissions before distribution. Keep signing keys private. See [Make a Mini App](/docs/guides/make-a-mini-app/).

## Plugin Developer

Gives the agent tools and documentation for authoring AntiGem plugins. Try **“/custom_plugin Design a word counter that handles only text I provide. Explain the permissions before writing files.”** Review the implementation before installation. See [Make a plugin](/docs/guides/make-a-plugin/).

## Custom Plugin MCP

Connects tools from a plugin you already installed. Open **Settings → Extensions → App plugins** and check that the plugin is enabled. Return to your agent's MCP page, select **Custom Plugin MCP** and choose the specific plugin. Verify its tool names in a new chat. A plugin containing only instructions may have no tools to expose. See [Manage plugins](/docs/tools-and-extensions/custom-plugins/).

## Stitch

Connects to Google's Stitch design service. Review the destination and enter your own Stitch API key in the preset's `X-Goog-Api-Key` header. Use the editor rather than sending the key in chat. Check pricing and account limits before requesting design work. Try **“List the Stitch tools available here without starting a design.”**

## REA

For authorized inspection of software you own or have permission to review, use **Settings → Device tools → REA · Reverse Engineering** first. Complete the setup and health check on the machine that will run the launcher. Choose **REA** in the agent's presets, review **On demand** and limit the tool groups to what you need.

Confirm with **“Which REA tools are connected? Don't inspect anything.”** Disable the server after use. See [REA setup](/docs/power-features/reverse-engineering/).

## Network Interceptor

This preset appears when the Network Interceptor feature is active. Review **Settings → Device tools → Network Interceptor** and the phone's capture permissions first. Use only your own test app and synthetic data. Try **“Report whether the network tools are available. Do not start a capture.”** Stop any active capture and disable the agent connection when finished. See [Network Interceptor](/docs/power-features/network-interceptor/).

## Custom server

If you have a command or remote URL from a trusted server author, choose **Custom server**. See [Add your own MCP server](/docs/tools-and-extensions/add-your-own-mcp-server/) for per-agent forms, transport, headers and connection tests.

## Antigravity's catalog

Open **Settings → Agents → Antigravity → Cascade MCP Catalog**. Search for a package and review its **README**, command or remote endpoint. Choose **Install** for a trusted package and complete any required fields. Then open **MCP Servers → Test & Refresh** and check the discovered tools.

If any preset fails, check its feature prerequisites, host and scope. For device identity changes, missing tools or stale sessions, use the [connection status guide](/docs/tools-and-extensions/mcp-explained/).
