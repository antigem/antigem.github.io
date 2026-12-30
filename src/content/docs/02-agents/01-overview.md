---
title: Choose and set up an agent
sidebar: Choose an agent
description: Match an account, API key or offline model to an agent. Enable it, send a first message and find out why an agent or chat is missing.
updated: 3.0.0-beta.11
aliases: ["agents", "switch agent", "change agent", "manage agents", "enable agent", "agents missing"]
---

If you already have an account, start with the agent that can use it. If you want to try a chat before signing in, check [OpenCode's free models](/docs/guides/use-free-models/). For offline questions, try [On-device](/docs/power-features/on-device-models/).

## Which agent should I choose?

| Start here | What you need | A good first task |
| --- | --- | --- |
| [Antigravity](/docs/agents/antigravity/) | A Google account with access to Antigravity | Review a project, inspect a proposed edit or work from a cloud repository |
| [Claude Code](/docs/agents/claude-code/) | A Claude subscription, Anthropic Console sign-in or an API that speaks Anthropic Messages | Plan a change, set rules for individual tools and give Claude project instructions |
| [OpenCode](/docs/agents/opencode/) | An available free model, a supported provider login or an API endpoint | Compare providers or use a model on your own computer |
| [Codex](/docs/agents/codex/) | ChatGPT sign-in or an API that supports OpenAI Responses | Inspect a folder in Read only, then implement a reviewed plan |
| [On-device](/docs/power-features/on-device-models/) | AntiGem's own local Termux environment, a runtime and a downloaded model | Summarize a paragraph offline. This agent has no shell or project tools. |

The first four are coding agents. They can read files, suggest edits and use tools if the model supports the task and the agent has permission. Start with a practice folder and read any request before allowing changes.

![In the sidebar, Accounts shows the status for each agent. Expand a row to reach its settings.](/screens/b11-sidebar-accounts.webp "phone")

## Agent, model, provider and host

Suppose you chose OpenCode and then selected a model served by your computer.

- **OpenCode** is the agent. It manages the chat and decides when to call tools. Its **CLI** is the program AntiGem starts for you.
- The **model** writes the response. Some models can also understand images or request tools.
- The **provider** runs the model. In this example, the provider is your model server on the computer. A commercial provider may bill a subscription or API account.
- The **host** runs the agent and stores its working files. OpenCode can still run on your phone while your computer generates the response. The agent's **project** is a folder on its host.
- The **bridge** connects AntiGem to programs on that host. An online bridge tells you AntiGem can reach the machine. You still need a working agent and model.

Check **Settings → Connections** for the current destination. Choosing a different terminal connection alone does not move your agent. See [Where agents run](/docs/settings/where-agents-run/) before changing hosts.

## Turn an agent on or off

1. Let active replies finish. Open the chat sidebar, tap the gear and choose **Agents → Manage agents**.
2. Select the agents you want. At least one must remain selected. A disabled entry with a device notice cannot run in your current setup.
3. Tap **Apply and restart app**, then **Restart app**. This stops the local server and interrupts running replies. **No changes** means your choices are already saved.
4. Reopen **Settings → Agents**. Each enabled agent has a setup page. Install its CLI or download its runtime there. Enabling an agent by itself does not complete installation or sign-in.

Turning off an agent hides its settings and chats. Its chats stay on the host. To see them again, reconnect to that host, enable the agent and return to the original account.

![Choose an agent before the first send. The checkmark shows the active choice.](/screens/b11-agent-menu.webp "phone")

## Send a first message

1. In the sidebar start a **new chat**. Tap the agent selector or an agent icon before sending anything. If you see a row of icons, swipe it sideways. The layout is under **Settings → Chat & navigation → Agent picker**.
2. If a setup card appears, use its action. Follow the agent guide above for **Install**, **Sign in** or **Providers**. For a first text reply you can leave the project unselected.
3. Tap the model name near the message box. Choose a model from the intended provider. Check its cost or plan limits before sending.
4. Tap the sliders beside the model. Choose a cautious [permission mode](/docs/agents/permissions/) if the agent offers one. Tap **Settings** at the bottom of this menu to open that agent's full setup.
5. Send **“Explain what a README is in one sentence. Don't use any tools.”** A text answer checks that this model can reply. It uses the selected account or API.
6. To practice with files, start a new coding chat, choose a folder containing a sample README and ask **“Read README.md and list the headings. Don't change any files.”** Expand the steps to see which file the agent read. Decline any unrelated action.

A conversation keeps its agent. Start another chat to try a different one. [Changing the model](/docs/agents/models-and-usage/) inside one agent is a separate action.

## The dot says Offline or an agent is missing

Tap the status dot in chat and read the line for the affected agent. Use the action beside that line first.

| What you see | Next step |
| --- | --- |
| Starting or checking | Wait for the check to finish. If it repeats, read **Server logs** and the installer output on the agent's CLI page. |
| Not installed | Check the target machine, then install the agent there. An installation on another machine won't satisfy this check. |
| Sign in required | Use the agent's account page. For a custom API, check that you saved at least one model and selected that provider in the draft. |
| Ready, but the request fails | Test a short text question in a new chat on the same model. Then follow [API errors and reconnection](/docs/agents/provider-errors/). |
| Several agents offline | Check **Settings → About & help → Troubleshoot**. For phone setup, complete the Linux installation if skipped. For PC or server, reconnect to that host. Save active work before restarting the server. |
| The agent appears in Settings but I cannot switch to it | Start a blank draft. Check **Manage agents**, finish any pending restart and clear filters. |
| A conversation vanished | Return to its host and account. Choose **All chats**, **All projects** and **All folders** in the sidebar. Look under **Archived** too. |

## Update an agent without reinstalling AntiGem

Open **Settings → Agents → Agent updates** or **Settings → About & help → Updates**. Tap **Check agents now**, review the machine and versions, select the updates and tap **Update selected**. Finish active work first. Updating Antigravity restarts the server.

**Automatically check for agent updates** checks versions while the app is open, connected and idle. Set **Check every (days)** from 1 to 365. **Later** defers the offer. **Skip these versions** hides those automatic reminders. A manual check still lists them.

The phone environment and remote servers keep separate settings. Manage agents on a connected PC from that computer. If AntiGem asks for a newer IDE bridge, update the bridge on the machine where the agent runs first.

## Remove a coding agent and keep its chats

If all you want is a shorter agent picker, turn the agent off in **Manage agents**. To recover storage from the installed program, use its own uninstall option.

1. Back up anything you may need from the affected host. On a local Termux installation see [Backups](/docs/power-features/backups/). Keep chat archives private because they can include sign-ins and settings.
2. Finish running work. Open the agent's settings. Choose **CLI & updates** for Antigravity, **Account & CLI** for Claude Code or Codex, or **OpenCode CLI** for OpenCode.
3. Tap the agent's uninstall button. Read the detected machine, paths and file sizes. Leave **Also delete chats, settings, and login data** unchecked to preserve those files. If you cannot verify the target, cancel.
4. Tap **Continue**, read the final confirmation, then type the exact phrase shown and tap **Uninstall** only when the outcome is correct.
5. To use the agent again, reinstall it on the same host. Check the account and saved conversations before starting new work.

On-device has separate model and runtime removal controls. See [Freeing space for on-device models](/docs/power-features/on-device-models/).
