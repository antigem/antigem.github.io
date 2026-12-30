---
title: "Agent tools, plugins and commands"
sidebar: "Extensions"
description: "Choose a tool connection, a skill, an app plugin or a shortcut for repeated instructions."
updated: 3.0.0-beta.11
---

Open **Settings → Extensions**. Start with what you want to change.

- **Agent tools** takes you to tools for an enabled agent. An [MCP server](../04-tools-and-extensions/01-mcp-explained.md) makes actions available. A [skill](../04-tools-and-extensions/05-skills.md) supplies instructions. Connect the relevant server and check its status before asking the agent to use it.
- **App plugins** installs extensions into AntiGem. Review the publisher, requested websites and permissions. A repository can offer code that runs on your phone. [Manage app plugins](../04-tools-and-extensions/04-custom-plugins.md).
- **Custom commands** saves text expansions. Choose **Add command**, enter a name, a description and the instructions under **Expands to**. Save, type `/` in a draft and select the command. Check whether it inserts text or runs immediately. [Build a shortcut](../07-guides/08-make-a-slash-command.md).

Installing an extension does not grant every agent access. Check the selected agent's MCP connection and refresh it if its tools changed.

![Choose Custom commands for shortcuts, App plugins for extensions or Agent tools for a particular agent.](/screens/b11-extensions.webp "phone")

<!-- release reference -->

## Agent tools

MCP servers, skills and plugins for each enabled agent

## App plugins

**On this screen** Installed · Refresh

- **Add ZIP** — Install custom AntiGem plugins from ZIP files or from a repository. A plugin can have MCP tools, skills (skills/\*.md), or both. Changes apply to the running browser immediately.

### App plugins → Repositories

**On this screen** Add repository

- **GitHub repository** — Only add repositories you trust: plugins run code on your device.

### App plugins → Repositories → For plugin authors

**On this screen** Download guide · Download plugin SDK ZIP · Host your own repository · View guide

- **Plugin SDK for PC** — All plugin docs and examples as a ZIP. Copy it to your PC to build plugins there; start with pc-development.md.

## Custom commands

**On this screen** Name · Description (shown in the / list) · Expands to · Plugin · Restore defaults · Skill

- **Add command** — Create your own / commands for chat. When you send one, the model gets the text it expands to, while the chat keeps showing the short command.
