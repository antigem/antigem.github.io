---
title: "Set up Jarvis for typing or voice"
sidebar: "Jarvis"
description: "Connect an agent to AntiGem’s controls, try a first question and choose how much context and access to share."
updated: 3.0.0-beta.11
aliases: ["jarvis", "jarvis setup"]
---

Jarvis lets you ask an agent to operate AntiGem. You can ask which project is open, follow another chat or give several tasks to other agents. For ordinary dictation or listening to a reply, use [chat voice controls](/docs/using-the-app/voice-and-audio/). Jarvis adds a separate conversation, app controls and optional hands-free listening.

## What you need first

Choose an enabled [coding agent](/docs/agents/overview/) and get a reply in an ordinary chat on the intended host. Choose **Claude Code**, **Antigravity**, **OpenCode** or **Codex** for Jarvis tools. Have an account or a configured model for that agent. The on-device text model lacks the tools to control the app.

Jarvis uses the selected agent and its provider. Messages, delegated work and some task reports can consume model credits. The **Jarvis MCP server** supplies the tools for controlling AntiGem. [Android Automation](/docs/power-features/android-automation/) is separate and unnecessary for this setup.

## Set it up

1. Open the chat sidebar, tap the gear and choose **Jarvis → Turn on Jarvis**. It starts off.
2. For typing only, turn off **Floating button & voice**. The page should show **Chat only**. For the small round button and spoken replies, leave it on.
3. Open **Agent & model → Agent**. Select a working agent. Check its status, then choose **Default model** or an available model. Switching agents resets the model choice. Confirm that you recognize the host and account.
4. Go back and open **Setup for this agent**. Confirm **Selected agent**. Under **1. Add the Jarvis MCP server**, tap **Add**. An existing connection shows **Added** with status information when available. Use **Refresh** if it reports an error.
5. In Claude Code, review **2. Let Jarvis' tools run without asking**. **Allow** adds an exception for Jarvis tools so each spoken response needn't trigger a new prompt. Only grant it if you intend this access. Other agents manage their own tool permissions.
6. For voice use, tap **Allow microphone access → Allow** and approve Android's request. If you prefer typing, skip the microphone by using chat-only mode.
7. Tap **Check setup again**. Look for **Required setup steps checked** on the Jarvis page. The optional Jarvis skill provides a separate guide. A fresh Jarvis chat already receives instructions with its first message.

:::gallery
![Enable Jarvis and choose an agent. Voice has an independent switch.](/screens/b11-jarvis-main.webp "frame")

![Choose a ready agent and check its model before setup.](/screens/b11-jarvis-codex.webp "phone")

![Check setup again after adding the server. Microphone access is for speech.](/screens/b11-jarvis-setup-ok.webp "frame")
:::

## Ask your first question

### Type in a Jarvis chat

Open the sidebar, choose **All chats → Jarvis → New Jarvis chat**. Pick the agent and model on the empty chat. The typed chat has its own selection. If you choose another agent, check its Jarvis tool connection too.

> Which project is open? Tell me its name and whether any chat is waiting for me. Leave everything as it is.

Compare the answer with the project shown in AntiGem. For a simple action, ask “Open the Terminal settings page. Leave all switches as they are.” Use Back to return to chat. If the agent describes how to do it but cannot open the page, check its MCP connection and start a fresh Jarvis chat.

### Speak using the orb

The **orb** is the small Jarvis button on the screen edge. Tap it once, wait for **Listening…**, say your question and tap **Send**. Listen for the reply or read the transcript. Hold the orb to open the panel, where you can type, inspect **Tasks** or choose **Open chat** to read the voice session.

See [Wake and talk to Jarvis](/docs/power-features/jarvis-voice/) for headphones, send phrases, speech recognition, voice selection and microphone problems. For a guided example, [review a project hands-free](/docs/guides/code-hands-free/).

## Set your boundaries

Open **Settings → Jarvis → Approvals** before asking for changes. Keep **Approval policy → Ask me each time** for a first task. Check the agent's [own permissions](/docs/using-the-app/chat-controls/) too. Jarvis can decide how to handle requests that reach it. A tool an agent already has permission to run can proceed without a request. Jarvis's own app-control tools are handled separately.

**Let Jarvis change app settings** permits supported changes such as theme, chat text size, switcher and default new-chat agent. Keep this off if you want to make those changes manually. Jarvis can change its own voice and listening preferences. Approval and security choices stay under your control in Settings.

For a job that needs several steps, open [Jarvis tasks and approvals](/docs/power-features/jarvis-tasks/) before using **Autopilot**.

## Decide what Jarvis remembers

### Personality & you

Open **Settings → Jarvis → Personality & you**. **Jarvis speaks as** sets the grammatical gender used when referring to itself. Choose **Not set**, **Female**, **Male** or **Neutral**. Choose the sound of the voice separately under **Voice output**.

In **About you and extra instructions**, try “Use short sentences and name the file before explaining an edit.” These instructions reach new Jarvis chats with the first message. Changes reach an open chat with the next message. Avoid putting passwords, API keys or private records here.

### Context & memory

Open **Jarvis → Jarvis chat → Context & memory**. **Send live context with every message** can include the current screen, project, open conversation, tasks, approvals and timers in what the agent receives. Turn it off if you prefer to describe the relevant context yourself.

Review **Jarvis memory** here. Jarvis can update this note too. Remove outdated preferences. [Agent memory](/docs/tools-and-extensions/agent-memory/) is managed separately.

### Fresh chat

Under **Jarvis chat → Fresh chat**, choose an idle time or a message count to start a fresh voice session. Both triggers initially use **Never**. Switching happens on a later message, so an active task can finish. **Carry the conversation over** adds the memory note and recent lines to the new session. Turn it off if you want to leave those lines behind.

Choose **Start a fresh chat now** for the next message, or **New session** in the orb panel. A fresh session leaves the older chat available in history. It does not erase a saved memory note.

### Find the previous session

Open **Jarvis chat → Visibility → Jarvis chats in the chat list**. With **Only under Jarvis**, look in the Jarvis sidebar filter. **My Jarvis chats in All too** also lists your typed chats under **All chats** and their agents. **All Jarvis chats in All too** includes automatically opened voice chats. Ordinary task conversations remain separate. If Jarvis is disabled, look in **All chats**.

:::gallery
![Check what you want to share before adding personal instructions.](/screens/b11-jarvis-profile.webp "phone")

![Visibility, Context & memory and Fresh chat are separate choices.](/screens/b11-jarvis-chat.webp "phone")
:::

## Fix a missing connection

- **Setup for this agent is missing.** Enable **Turn on Jarvis**. If speech pages are missing, also check **Floating button & voice**.
- **Selected agent is off.** Enable it under **Settings → Agents → Manage agents** or choose a different one. Finish running work before a restart.
- **A saved model is missing.** Confirm the agent's account and provider, refresh its model list, then choose a current model under **Agent & model**.
- **Added appears but the tools are unavailable.** Read the status beside the server. Open **Settings → Agents → your agent → MCP servers** and check that Jarvis is enabled and connected on the correct host. For Codex, use **Retry MCP reload** if offered. For Antigravity, try **Test & Refresh**. Run **Check setup again** and open a new Jarvis chat.
- **The regular chat fails too.** Follow [chat troubleshooting](/docs/using-the-app/chat-troubleshooting/) first. Resetting the app can remove local data and should not be your first recovery step.

## Turn it off

Turn off **Hands-free mode** under **Wake Jarvis** to stop the background microphone service. Turn off **Floating button & voice** to keep only typed Jarvis chats. To disable Jarvis, turn off **Turn on Jarvis**. Check [delegated tasks](/docs/power-features/jarvis-tasks/#stop-work-without-losing-track-of-it) separately and stop any work you no longer want. To withdraw an agent's saved tool access, review its MCP entry and permission rules on the host where you added them.
