---
title: Key concepts
description: Learn what an agent, model, provider and host each do, and how they work together in one conversation.
updated: 3.0.0-beta.11
---

Imagine you ask Codex to explain a file in Pocket List. **Codex** handles the task, a **model** generates the answer, a **provider** serves the model and the **host** is the machine where Codex finds the file. The project folder is on that host. Follow these four choices first when something doesn't work.

## The basics

### Agent

A coding **agent** can read files, propose changes and run tools within its access. AntiGem offers Antigravity, Claude Code, OpenCode and Codex in this build. **On-device** provides conversation with a downloaded model. See [Choosing an agent](../02-agents/01-overview.md).

### Model

The **model** generates the answer. Tap its name near the composer to see your choices. Models vary in price, context length, reasoning, media input and tool support. Some changes require an idle conversation or a new chat. See [Models and usage](../02-agents/07-models-and-usage.md).

:::gallery
![The agent picker selects a program for a new chat.](/screens/b11-agent-menu.webp "phone")

![The model picker selects a model under a provider. Sample is a demonstration provider.](/screens/b11-codex-pick.webp "frame")
:::

### Provider

A **provider** operates a model or API. For example, OpenCode can run on Android and ask a model on your PC for an answer. A subscription and an API key may have separate billing. See [provider setup](../02-agents/08-bring-your-own-models.md).

### Plan or API key

There are two ways to pay for a model:

- **A plan (subscription):** you sign in with your account (Google, Claude, ChatGPT) and use the limits of your plan. No key to copy.
- **An API key:** a secret code from a provider's website. You pay for what you use, or use the provider's free models.

The agent pages say which way each agent supports.

### Chat

A **chat** is one conversation with one agent. Open an earlier chat from the sidebar. The visible history may be longer than the context the agent can currently use. A long conversation can be summarized. See [Chat history](../03-using-the-app/03-chat-history.md).

### Project

A **project** is the folder where the agent works. Choose it before your first message. A sidebar folder groups conversations independently of the project. A conversation without a project may still have access to a default working directory. Check its permissions. See [Projects](../03-using-the-app/04-projects.md).

## Where things run

### Linux environment

On this device, the **Linux environment** provides a shell and packages for coding agents. **Official Termux environment** begins with a starter download of about 35 MB on this release. Package updates, optional tools, agents and models use additional space. The recommended setup needs no root. Access to shared storage depends on your Android permissions. See [First launch](./06-first-launch.md).

### Termux packages

A package installs a program or a library. The built-in environment uses [Termux](https://termux.dev) packages without requiring a separate Termux installation. For example, you can install Git with `pkg install git` in this environment. [Learn the terminal](../03-using-the-app/07-terminal.md).

### The bridge

The **bridge** (`agy_ide_bridge`) is a small program that runs in the Linux environment and sits between the app and the agents. It starts and watches every agent, and handles files, Git and plugins for the app. You don't use it directly. If an agent doesn't answer, the bridge is one of the things to check: see [Debugging tools](../08-help/02-debugging.md).

### The Antigravity hub

Antigravity runs as a **hub**: Google's `agy` program started in a mode that the app talks to. Like the bridge, it runs in the background by itself. See [Antigravity](../02-agents/02-antigravity.md).

### Where agents run

The **host** provides the agent program and work folders. Check **Settings → Connections → Running on** before picking a file. You can use this phone, Ubuntu chroot on a rooted device, [a connected PC](../05-power-features/03-connect-to-pc.md) or a server. A provider may still run the selected model elsewhere. [Compare hosts](../06-settings/04-where-agents-run.md).

### Server mode

In **server mode**, the bridge, agents and project folders live on a reachable computer. Check the terminal connection separately. See [Server mode](../05-power-features/02-server-mode.md).

### Ubuntu chroot

On a **rooted** phone, AntiGem can run a real **Ubuntu** instead of its built-in Linux environment: `apt`, `sudo` and normal Linux programs, at full speed. Root inside it is root of the phone, so read the risks first. See [Ubuntu chroot](../05-power-features/04-ubuntu-chroot.md).

### Connect to PC

**Connect to PC** lets the phone use the agents running on your computer in **AntiGem for VS Code**. The same chats show on both, and you can copy files between them. See [Connect to PC](../05-power-features/03-connect-to-pc.md).

## Tools and abilities

### MCP

**Model Context Protocol** is a way to give a coding agent additional tools. A browser tool can open a page and a notes tool can read a list. Which actions work depends on the connected server, model and permissions. On-device chat has no MCP tools. [See how MCP works](../04-tools-and-extensions/01-mcp-explained.md).

### MCP server

An **MCP server** is a program that offers a set of tools to an agent. It can run on the phone (a command) or somewhere on the internet (an address). You add MCP servers in each agent's **MCP** settings. See [Add your own MCP server](../04-tools-and-extensions/03-add-your-own-mcp-server.md).

### Built-in MCP servers

**Presets** fill in connection details for a specific coding agent. Examples include Browser, Terminal, Notes & To-dos, Language and Jarvis. Some require separate setup on the phone. [Choose a preset](../04-tools-and-extensions/02-built-in-mcp-servers.md).

### Tool call

A **tool call** is one action the agent takes: read a file, run a command, open a web page. Each one shows in the chat as a small card you can open to see what was sent and what came back. See [Chat](../03-using-the-app/02-chat.md).

### Subagent

Some agents can start **subagents**: helpers that do one part of a job on their own (for example, search the code) and report back. Their progress shows inside the chat.

### Skill

A **skill** is a page of instructions that teaches an agent how to do one kind of task. The agent reads it only when it needs it, so skills don't fill up the chat. Skills come with agents, plugins or from you. See [Skills](../04-tools-and-extensions/05-skills.md).

### Plugin

A **custom AntiGem plugin** is a small add-on (a ZIP file) that gives agents new tools, and sometimes skills to go with them. You install plugins from a file or from a plugin repository on GitHub. See [Custom AntiGem plugins](../04-tools-and-extensions/04-custom-plugins.md).

### Slash command

Type `/` in the message box to see **slash commands**: shortcuts like `/compact` or `/review`, depending on the agent. You can also make your own that expand into a full prompt. See [Slash commands](../04-tools-and-extensions/06-slash-commands.md).

### Global context

**Global context** lets you add reusable instructions for supported chats. Use the preview to inspect what may be sent. Avoid putting private details in standing instructions. [Global context](../04-tools-and-extensions/07-global-context.md).

### Agent memory

**Agent memory** is what agents remember across chats (facts about you and your projects), and the past chats they can look up. You can read, edit or remove it. See [Agent memory and saved chats](../04-tools-and-extensions/08-agent-memory.md).

## Working safely

### Approval

Before an agent does something that can change your files or your phone, it can stop and ask you first. That question is an **approval**: it shows in the chat with buttons to allow or refuse it (some agents also let you allow it for the rest of the chat, or always). See [Chat](../03-using-the-app/02-chat.md).

### Permission mode

The **permission mode** decides what the agent may do without asking: ask before every change, allow edits but ask before commands, or allow everything. Each agent has its own modes and you can change them during a chat. See the page of your agent in [Agents](../02-agents/01-overview.md).

### Plan mode

**Plan mode** asks a supported agent to work out a proposal first. Check the active permission mode, tool rules and sandbox separately. Planning alone cannot guarantee that every action will need confirmation. [Compare approvals](../02-agents/09-permissions.md).

### Checkpoint

**Checkpoints** save eligible project files in Git projects when you enable them. Review the preview before restoring. Ignored and oversized files may be missing. See [Project checkpoints](../05-power-features/11-project-checkpoints.md).

## How models work

### Thinking and effort

**Thinking** or **Reasoning** controls how a supported model works on a problem. Higher effort can take longer and cost more. The agent may show a short summary or no details. See [Models and usage](../02-agents/07-models-and-usage.md).

### Context window

The **context window** is how much a model can keep in mind at once: your messages, its answers, the files it read and the tools it has. When a chat gets too long, older parts are summarized or the agent forgets details. Starting a new chat for a new task helps.

### Usage limits

A provider may limit requests or tokens in a time window. Look for remaining usage and reset times where supplied. The length of this conversation, your account quota and the estimated cost of a reply are different measurements. [Read usage details](../02-agents/07-models-and-usage.md).

## Inside the app

### Artifacts

**Artifacts** are what the agent made along the way: plans, walkthroughs and generated images. Find them in the **Artifacts** drawer, and save them to `Downloads/AntiGem`. See [Chat history](../03-using-the-app/03-chat-history.md).

### STEM blocks

Chats can show more than text: chemistry formulas, graphs, geometry, physics simulations, circuits and diagrams, drawn right in the message. See [STEM and diagrams](../05-power-features/16-stem-and-diagrams.md).

### Jarvis

**Jarvis** is AntiGem's voice assistant. You talk, it does: open files, switch screens, start tasks, read approvals out loud. It's off until you turn it on. See [Jarvis](../05-power-features/01-jarvis.md).

### Gemmy

**Gemmy** is the little purple buddy that floats over the app. It thinks while your agent works and cheers when it's done. Drag it, tap it, or long-press it for its menu, or turn it off. See [Floating chat, switcher and Gemmy](../03-using-the-app/10-floating-chat-and-gemmy.md).

### Floating chat

The **floating chat** is a chat window you open on top of any other app (from AntiGem's notification, **Float**), so you can talk to your agent without leaving what you're doing. See [Floating chat, switcher and Gemmy](../03-using-the-app/10-floating-chat-and-gemmy.md).

### Mini app

A **mini app** is a small app made of HTML, CSS and JavaScript, often built by an agent on the phone. AntiGem opens it full screen like a real Android app, with its own icon. Finished mini apps are shared as signed `.agapp` files. See [Mini Apps](../05-power-features/09-mini-apps.md).

### Developer mode

**Developer mode** (in **Mini Apps**, the **</>** button at the top) lets mini apps that are still being built run, with developer tools. With it off, only installed, signed mini apps run.

## Phone and power tools

### Device access

**Device access** gives the terminal and the agents shell access to the phone itself, through Wireless debugging, Shizuku or root. That lets them install apps, read logs and more. See [Device access, Shizuku and root](../05-power-features/07-device-access.md).

### Android automation

**Android automation** lets agents see the screen and tap, type and swipe on your phone, to do tasks in other apps. See [Android automation](../05-power-features/08-android-automation.md).

### REA

**REA** adds tools for examining Android packages you are authorized to review. See [setup and connection status](../05-power-features/06-reverse-engineering.md).

### EGM

**Design reviews (EGM)** brings a planner and fresh reviewers to a proposal. It needs setup, project access and extra model requests. See [Review a design](../04-tools-and-extensions/09-egm.md) before using the commands.

### X11 desktop

The **X11 desktop** is a full Linux desktop (XFCE or LXQt) with windows and Linux apps, shown through the Termux:X11 app. See [Linux desktop (X11)](../05-power-features/14-x11-desktop.md).

### Termux:API

**Termux:API** commands (`termux-toast`, `termux-vibrate`, `termux-clipboard-get`…) let scripts in the terminal use phone features. The common ones are built in; others need a companion app. See [Termux:API](../05-power-features/15-termux-api.md).
