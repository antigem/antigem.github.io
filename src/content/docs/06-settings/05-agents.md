---
title: "Agent settings by task"
sidebar: "Agents"
description: "Enable a coding agent, find its account and provider controls, and decide which instructions or memories it receives."
updated: 3.0.0-beta.11
---

Open **Settings → Agents**. Start with **Manage agents**. Select at least one, let running replies finish and apply the restart. Only enabled agents appear. Disabling one hides its entries and conversations. Re-enable it on the same host to find them again.

![Open a specific agent to configure it. Shared instructions, environment variables and memory sit below the list.](/screens/b11-agents-page.webp "frame")

## Choose your setup

- [Antigravity](../02-agents/02-antigravity.md) uses **Google account**. Use **CLI & updates** for the program and **Saved accounts** for switching.
- [Claude Code](../02-agents/03-claude-code.md) and [Codex](../02-agents/05-codex.md) have separate **Account & CLI** and **Providers** pages. Match the provider format before entering a key.
- [OpenCode](../02-agents/04-opencode.md) has **OpenCode CLI** and **Providers**. Connect an account or add a compatible endpoint manually.
- [On-device](../05-power-features/22-on-device-models.md) needs a runtime and a model. Try short text first.

## Before starting another chat

Use [permissions](../02-agents/09-permissions.md) to choose what actions need approval. Check **Global context** for instructions sent to a model. **Environment variables** affect programs and can have a narrower scope. Keep secrets out of instructions. **Agent memory & history** controls stored material agents can look up. A sidebar conversation and a saved memory serve different purposes.

If sign-in worked but the model still fails, follow [API errors and reconnection](../02-agents/10-provider-errors.md). For skills, plugins or MCP presets, start with [Extensions](./17-extensions.md).

## How to read this list

Every heading below starts inside **Settings → Agents**. A button such as **Uninstall** or **Switch to ChatGPT** appears only in the matching state. Some entries open another screen. The available MCP presets depend on the agent and installed tools.

<!-- release reference -->

## Agent memory & history

- **Agent memory** — Shared by every agent
- **Memories listed per chat** — Memories set to Always are always included in full and do not count.
- **Save chat history** — A cleaned copy of every chat (your messages and the replies, no tool output) the agents can read when you refer to earlier work.
- **Use with** — A weak model may not follow the memory rules. Turn it off for that agent.

### Agent memory & history → Manage memories

Search, add, edit and remove memories

**On this screen** Add · Memories · Search memories and past chats

### Agent memory & history → Saved chats

The chat history the agents can look up: read, edit or remove it

**On this screen** Filter by title, project or agent · Remove all saved chats

## Antigravity

Google account, CLI & updates, MCP servers, skills, plugins and command permissions

### Antigravity → CLI & updates

Google sign-in, agy version and install, on this device or the server

**On this screen** Antigravity CLI (agy) · Uninstall Antigravity CLI · Check for updates · Update

### Antigravity → Cascade MCP Catalog

**On this screen** Search MCP packages (e.g. Firebase, BigQuery, Firestore)... · Add Server

- **Custom Plugin MCP** — Pick an installed plugin

### Antigravity → Cloud agents

- **Cloud agents** — Antigravity chats can run on a Google cloud machine with your GitHub repos (Antigravity's Remote Agents) and keep working while the phone is off. Needs Google AI Pro or Ultra on a personal account.

### Antigravity → Commands & Permissions

**On this screen** Files outside the workspace · Terminal command execution

- **Artifact Review Policy** — Controls whether the assistant asks you to review and approve documents it creates.
- **Review File Edits & Writes** — Prompt for confirmation before assistant applies file edits or writes code to disk.
- **Security Presets** — Choose command and file permissions. Global Turbo also offers a separate choice to allow all MCP tools.
- **Terminal Sandbox Isolation** — Isolates commands in a sandbox without host network access. Keep it off for Hub: commands then run directly in your Termux / Linux environment.

### Antigravity → Commands & Permissions → Approval duration

- **Default Approval Scope** — When you click approve on a tool prompt, how long should permission remain granted?

### Antigravity → Commands & Permissions → Permission rules

**On this screen** Filter rules · Add Rule

- **Granular Permission Grants** — Explicit Allow, Deny, and Ask rules for commands, MCP tools, and file paths.

### Antigravity → Commands & Permissions → Projects

- **Project Overrides & Inheritance** — Choose the global policy or a separate policy for each project.

### Antigravity → Connection & privacy

- **Browser access** — Opens Antigravity's own web page, with the same chats, in a browser on this device: use the Browser chip in an Antigravity chat.
- **WebSocket connection** — AntiGem talks to the Antigravity hub over gRPC. Google's own Antigravity app already uses a WebSocket instead, and a future agy version may remove gRPC, so this connection would stop working.
- **Disable AGY telemetry uploads** — Blocks Clearcut uploads from hubs AntiGem starts to save data on metered connections. Normal model requests still go to Google.

### Antigravity → Google account

Google sign-in, agy version and install, on this device or the server

**On this screen** Account

### Antigravity → MCP Servers

**On this screen** Custom server · Browser · Jarvis · Language · Mini App Developer · Notes & To-dos · Plugin Developer · Stitch · Terminal · Theme · Network Interceptor · Pets · Android · Quick Presets & Templates · Test & Refresh · REA

- **Custom Plugin MCP** — Pick an installed plugin
- **Add Bearer prefix** — Copy a variable into an MCP environment, SSE or HTTP header, or raw JSON.
- **Header name** — Copy a variable into an MCP environment, SSE or HTTP header, or raw JSON.
- **Use saved variable** — Copy a variable into an MCP environment, SSE or HTTP header, or raw JSON.

### Antigravity → Plugins

**On this screen** Installed · Store

- **Install a plugin from GitHub** — Antigravity or Claude Code plugins, with agy's own installer

### Antigravity → Saved accounts

Google sign-in, agy version and install, on this device or the server

**On this screen** Saved accounts

### Antigravity → Skills

**On this screen** Refresh · Skill scope

- **Add skills from GitHub** — Pick skills from any repository; update or remove the ones you added

### Antigravity → Voice calls

- **Call from anywhere** — The Voice call tile in Quick Settings and the "Voice call" shortcut (long-press the AntiGem icon) call Antigravity in the last chat that had a call, or a new chat the first time. When AntiGem is running the call starts without opening it; otherwise the app opens and calls once the server is up. During a call, a tap on the tile ends it.
- **Floating call window** — While a call runs and AntiGem is not on screen, the call shows over other apps: a panel on the lower half of the screen with the status (and when the agent is working), the voice's orb, live captions and the call's buttons. Minimize it (⌄ or drag it down) to a small circle you can drag anywhere; tap the circle to open the panel again. Calls from the tile or shortcut open as the panel; leaving the app during a call shows the circle.

## Claude Code

Account, models, permissions, MCP, plugins & memory

### Claude Code → Account & CLI

**On this screen** Claude Code CLI · Plan usage · Uninstall Claude Code · Check for updates · Update

- **Account** — Sign in with your Claude subscription or an Anthropic Console account.

### Claude Code → Advanced

**On this screen** Validate & save · Reload

- **Settings JSON** — Every Claude Code setting lives here: permissions, hooks, env, model, statusLine… Changes apply to new Claude chats.

### Claude Code → Chat defaults

**On this screen** Default effort · Default model · Default permission mode

- **Dictation language** — Language code for voice input in Claude chats (e.g. en, es, de, ja)
- **Output style** — How Claude writes its replies
- **Thinking** — Reason before answering

### Claude Code → MCP servers

**On this screen** Android · Custom server · Browser · Custom Plugin MCP · Jarvis · Language · Mini App Developer · Notes & To-dos · Plugin Developer · Quick presets · Stitch · Terminal · Theme · Network Interceptor · Pets · REA

- **Add Bearer prefix** — Copy a variable into an MCP environment, SSE or HTTP header, or raw JSON.
- **Header name** — Copy a variable into an MCP environment, SSE or HTTP header, or raw JSON.
- **Use saved variable** — Copy a variable into an MCP environment, SSE or HTTP header, or raw JSON.

### Claude Code → Memory

**On this screen** Project notes

- **Instructions (CLAUDE.md)** — Rules Claude follows in every chat. New chats read them right away; a chat that is already running reads them the next time its Claude process starts.

### Claude Code → Permission rules

- **Add a rule** — Rules use the CLI syntax: Bash(npm test), Bash(git log \*), Read(./src/\*\*), Edit(docs/\*\*), WebFetch(domain:github.com), mcp\_\_server\_\_tool. Deny wins over ask, ask wins over allow.
- **Sandbox commands** — Run Claude's shell commands in an isolated container (no network, limited files). Commands that stay inside it run without asking.

### Claude Code → Plugins

**On this screen** Discover · Marketplaces · Installed

- **Add a marketplace** — GitHub owner/repo, a git URL, or a URL to marketplace.json

### Claude Code → Providers

**On this screen** Add a provider

- **Response timeout** — Sets API\_TIMEOUT\_MS for new and restarted Claude chats. Custom providers without their own timeout inherit this value.

### Claude Code → Skills

Add skills from GitHub, update or remove them

**On this screen** Add skills from GitHub · Filter skills

## Codex

Account & CLI, usage limits, permissions, MCP

### Codex → Account & CLI

**On this screen** Sign in with ChatGPT · Switch to ChatGPT · Uninstall Codex · Check for updates · Update · Refresh and update Codex and OpenSSL

- **Codex CLI** — Restarting ends replies that are running. Codex keeps its chats and sign-in in \~/.codex on the server.

### Codex → MCP servers

**On this screen** Android · Custom server · Retry MCP reload · Browser · Custom Plugin MCP · Jarvis · Language · Mini App Developer · Notes & To-dos · Plugin Developer · Quick presets · Stitch · Terminal · Theme · Network Interceptor · Pets · REA

- **Startup timeout (seconds)** — Optional. Leave blank to use the Codex default. This only affects startup.
- **Add Bearer prefix** — Copy a variable into an MCP environment, SSE or HTTP header, or raw JSON.
- **Header name** — Copy a variable into an MCP environment, SSE or HTTP header, or raw JSON.
- **Use saved variable** — Copy a variable into an MCP environment, SSE or HTTP header, or raw JSON.

### Codex → Permissions

- **Approvals** — What Codex asks before acting. Each chat can change it from the chip above the message box.

### Codex → Plugins

**On this screen** Discover · Include remote catalog when browsing · Marketplaces · Search local and remote plugins · Installed · Next page · Previous page

- **Add a marketplace** — GitHub owner/repo, owner/repo@branch, or a git URL

### Codex → Providers

**On this screen** Add a provider

- **Response timeout** — Default stream idle timeout for custom providers that leave theirs blank. Built-in ChatGPT/OpenAI chats always use Codex's own 5-minute limit.

### Codex → Skills

Add skills from GitHub, update or remove them

**On this screen** Add skills from GitHub · Filter skills

### Codex → Usage limits

How much of your plan's limits is used, and when they reset

## Design reviews (EGM)

Plan a design and have fresh reviewers attack it before any code (/egm)

### Design reviews (EGM) → Instructions

**On this screen** Preview instructions · How to use EGM · Jarvis chats · Normal chats

- **Jarvis** — Who is the Elephant (writes and fixes the design) when you type an EGM command in a Jarvis chat. The reviewers are always separate chats that Jarvis starts.
- **Instructions** — What each command tells the agent after the facts from this page (where EGM is, the reviewers, the limits). Edit it to change how the agent or Jarvis runs EGM.

### Design reviews (EGM) → Reports

- **Folder for designs and reports** — In the project folder; each topic gets its own folder inside. You may want to add it to .gitignore.

### Design reviews (EGM) → Review process

- **Goldfish reviewers** — Which of EGM's reviewer personas look at a design (/egm and /egm-review). Each is a separate reviewer run that costs tokens. /egm-lite always uses one reviewer.
- **Re-reviews after fixes** — How often a review stage may run again once the document is fixed. 0 = never.
- **Reviewers at the same time** — Each running reviewer is a full agent: more at once is faster but needs more memory.
- **Stop after each review stage** — On: you see every stage's report before the next stage runs. Off: all stages run, then one combined report.
- **Use the EGM commands** — Type one at the start of a message in any chat; the rest of the message is the task.

### Design reviews (EGM) → Setup

- **Install** — Downloads EGM from GitHub (the skills, the reviewer personas and the review standards) into a folder every agent on this phone can read. Pick where it comes from:
- **Remove EGM** — Deletes EGM and its rules files from the phone. Design documents and reports in your projects stay.

## Environment variables

**On this screen** Add variable · Variable name · Scope · Value

- **Private** — Encrypt on this phone and hide the value in Settings. Programs that receive it may pass it to child processes, including MCP servers.
- **On this phone** — Global variables go to local terminals, runs and agents. An agent’s own value overrides a global variable with the same name.
- **MCP configurations** — Use saved variable copies a non-private value into the MCP configuration. If you change or delete the original, update or remove each saved copy separately.
- **When changes take effect** — Running processes keep their old values. Open a new terminal, start a new run or restart the affected agent.

## Global context

**On this screen** Add · Preview · Add variable · Your variables · Context variables · Show exactly what is sent

- **Built-in variables** — Date, time, timezone and device language when the message is sent.
- **Fill context variables** — Fill placeholders in Your context when sending to a regular agent chat.
- **Insert variable** — In Your context, add or edit an entry to insert a variable or preview the draft.
- **Preview draft** — In Your context, add or edit an entry to insert a variable or preview the draft.
- **Built-in context** — By AntiGem · read-only · first message
- **Your context** — Your own instructions for every chat

## Manage agents

Enable or disable agents

**On this screen** Apply and restart app · Antigravity · Claude Code · Codex · On-device · OpenCode

## On-device

Models on this phone's GPU, chat settings

### On-device → Chat defaults

Temperature, Top-K and Top-P: the model's own defaults.

**On this screen** Auto-compact · Chat settings · Reply length · Reset all to the model's defaults · Reset to default · Save · System prompt · Temperature · Thinking · Compact at · Top-K · Top-P

### On-device → Models

Downloaded models show in an On-device chat's model picker. Check your phone has the RAM listed.

**On this screen** Add a model by link · Hugging Face token · Link to the .litertlm file · Models · Name (optional)

### On-device → Runtime

The GPU is much faster. If a model fails on the GPU, it runs on the CPU instead.

**On this screen** Download runtime · Engine · Runtime

## OpenCode

CLI, providers, custom OpenAI-compatible endpoints & approvals

### OpenCode → MCP servers

**On this screen** Browser · Custom Plugin MCP · Jarvis · Language · Mini App Developer · Notes & To-dos · Plugin Developer · Quick presets · Stitch · Terminal · Theme · Network Interceptor · Android · Custom server · Pets · REA

- **Add Bearer prefix** — Copy a variable into an MCP environment, SSE or HTTP header, or raw JSON.
- **Header name** — Copy a variable into an MCP environment, SSE or HTTP header, or raw JSON.
- **Use saved variable** — Copy a variable into an MCP environment, SSE or HTTP header, or raw JSON.

### OpenCode → OpenCode CLI

**On this screen** Check for updates · Update · Uninstall OpenCode

- **Restart OpenCode** — Running replies stop when OpenCode restarts.

### OpenCode → Permissions

- **Approvals** — Applies to new chats and to the chat on screen.
- **Agent for new chats** — Build makes changes; Plan only reads and plans. Switch any time from the chip above the message box.

### OpenCode → Providers

**On this screen** Connect · Your providers

- **Response timeout** — Stops waiting when a model sends nothing for this long (active streaming, thinking, tools and approvals do not count). Set to Off to use OpenCode's own timeout; custom providers can override this individually.
- **Manual** — Any OpenAI-compatible API (Ollama, LM Studio, vLLM, LiteLLM, a company gateway…) or an Anthropic-compatible one, added by its address. It must be reachable from the server.
- **Models** — Turn providers or single models off to keep them out of the model picker. Tap a provider to see its models.

### OpenCode → Skills

Add skills from GitHub, update or remove them

**On this screen** Add skills from GitHub · Filter skills
