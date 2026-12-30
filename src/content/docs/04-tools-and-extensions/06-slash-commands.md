---
title: Use slash commands in chat
sidebar: Slash commands
description: Ask the app guide, open an agent control, insert a reusable prompt, use plugin skills or ask a side question while an agent works.
updated: 3.0.0-beta.11
aliases: ["slash commands", "commands"]
---

Type `/` at the start of a message. AntiGem shows shortcuts, commands and skills for the selected chat. Type more letters to search. Check the label on the row before tapping.

![Type a slash in chat to see available commands. Review Open and Run actions before tapping.](/screens/b11-slash.webp "phone")

- **Open** opens an app control such as the model picker or an agent's settings.
- **Run** can execute a command immediately in an idle chat. Save important details before running a command such as compact.
- Other entries insert text. Complete the arguments, check the draft and send it. For a command with a task, you can also type the entire line manually.

## Ask about AntiGem

Start a message with `/antigem` in a coding chat and add a question. For example, send **“/antigem Where do I choose which links open in the built-in browser?”** This uses the app's guide for the installed build. The agent can explain menu paths without knowing your current settings. Avoid including secrets in the question.

## Ask without interrupting the main task

1. Open an existing supported chat. Send a regular message first if it is still empty.
2. Remove attachments. Type `/btw What does that warning mean?` and send. You can also pick **/btw** to open the side panel.
3. Read the answer and choose **Copy answer** if you want to keep it. **Stop side question** ends this question separately from the running reply.
4. Hide the panel and send `/btw` alone to reopen it. **Clear side questions** or switching chats clears the temporary panel.

Side questions use model credits. A supported Codex side chat can run tools and change files under the active permissions. Check requests inside the panel. Clearing it does not undo its work. Claude Code can refer to recent side answers. OpenCode and Antigravity begin each question from the main chat. Antigravity cloud chats lack this command.

## Commands supplied by the agent

The list can vary with the installed CLI, model, project and server connection. Use the menu in your current chat to check availability.

### Antigravity

The running hub supplies its current commands and skills. **/context** opens the amount of conversation the model can hold. If **/compact** is listed, it summarizes older material. On an idle chat, tapping an entry marked **Run** can start immediately. To add a follow-up task, type the complete message before sending.

### Claude Code

- `/model` opens the model picker. `/effort` opens model choices. You can type an effort such as `/effort default` to return to the model's own setting.
- `/usage` and `/context` open usage and context details. `/compact`, when offered, summarizes the chat.
- `/mcp` opens tool settings. `/config` opens Claude Code settings. `/clear` starts a new chat.

Claude can also supply commands from installed skills and plugins. A hint after the command can tell you which details to enter.

### OpenCode

OpenCode receives its command and skill list from its own server. Type `/` after the connection is ready. Choose an item, read its description and add the requested arguments. If you want to switch between planning and making changes, use **sliders → Mode → Plan** or **Build**.

### Codex

| Command | Result |
| --- | --- |
| `/plan` | Turn on Plan mode. Type `/plan` followed by a task to plan that work. |
| `/review` | Check uncommitted changes or include a focus such as `/review check documentation links`. |
| `/compact` | Summarize the conversation to make room for more context. |
| `/fork` | Copy an existing conversation into another chat. Send at least one message first. |
| `/model` | Open the model picker. |
| `/status` | Open Codex settings for account and usage information. |
| `/mcp` | Open Codex's MCP servers. |
| `/new` | Start a new Codex chat. |

Wait for the current turn to finish before commands that require an idle conversation. Review what was already done before interrupting a task.

## Use a plugin or skill

Type `/plu:` and pick an enabled AntiGem plugin. When a plugin has skills, a second list lets you choose one guide or the whole plugin. Add the task and send. The selector can narrow its list by plugin name, folder or ID.

For a plugin's own tools, connect **Custom Plugin MCP** on the active agent. If the plugin contains instructions only, the agent uses tools it already has. See [App plugins](/docs/tools-and-extensions/custom-plugins/) and [agent skills](/docs/tools-and-extensions/skills/).

## Reusable commands included with AntiGem

Open **Settings → Extensions → Custom commands** to inspect, edit or remove these defaults. Each expands into instructions. Check the relevant tool connection before requesting an action.

| Command | Try it for | Prerequisite |
| --- | --- | --- |
| `/playground` | A small interactive page such as a unit converter inside an answer | A coding chat that can produce a web page |
| `/browser_mcp` | [Check a page in AntiGem](/docs/guides/test-your-site-in-the-browser/) | Browser MCP |
| `/mini_app` | [Create an installable Mini App](/docs/guides/make-a-mini-app/) | Mini App Developer MCP |
| `/custom_plugin` | [Build an AntiGem plugin](/docs/guides/make-a-plugin/) | Plugin Developer MCP |
| `/automation` | Ask which Android screen is visible | [Android Automation](/docs/power-features/android-automation/) with device permission and Android MCP |

A playground runs inside a chat card. It has no direct access to your editor or other local files. Use **Fullscreen** where offered for a larger view. For a reusable app with an icon and approved permissions, choose a Mini App.

After you install and enable [Design reviews](/docs/tools-and-extensions/egm/), the menu also offers `/egm`, `/egm-lite` and `/egm-review`.

## A command is missing or ran differently

- **Missing default.** **Restore defaults** in **Custom commands** restores deleted built-ins and resets edits to their namesakes. Save any customization first. Other personal commands remain.
- **Missing skill or agent command.** Check the agent, project, server connection and enabled skills. Start a new chat after changes.
- **Only the short name appears in history.** That is expected for custom expansions. Tap your message and look for **View full prompt** to inspect what was sent. Keep that view private.
- **The request says it lacks tools.** Check the active agent's own [MCP configuration](/docs/tools-and-extensions/mcp-explained/) and use a tool-capable model. On-device has no tool server.
- **Offline.** Slash commands require a connection. Return to the original chat and host before sending.

For your own prompt, follow [Make a custom slash command](/docs/guides/make-a-slash-command/).
