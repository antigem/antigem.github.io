---
title: "Fix a chat that won’t connect, send or finish"
sidebar: "Chat troubleshooting"
description: "Work out whether an error comes from the device, bridge, agent, provider, attachment or current conversation. Reconnect without duplicating work."
updated: 3.0.0-beta.11
aliases: ["chat stuck", "chat not working", "no reply", "stuck on thinking"]
---

**If you already tapped Send, first reopen the same conversation.** Check the latest messages and the files the agent may have changed. A dropped connection can hide a reply after the agent has begun work. Sending a second request can repeat the task.

## Start with the symptom

| Symptom | Check first |
| --- | --- |
| Every agent is offline | [The selected host and IDE bridge](#check-the-host-and-bridge) |
| Only one agent fails | [That agent's install and sign-in](#repair-one-agent) |
| A model is missing or rejects a request | [The provider, model and API type](#an-api-model-fails) |
| Text sends but a file fails | [Attachment preparation and destination](/docs/using-the-app/attachments/#fix-a-failed-attachment) |
| The agent appears busy without progress | [Approvals, tools and context](#the-agent-stopped-mid-reply) |
| A message is stuck above the text box | [The message queue](/docs/using-the-app/message-queue/#find-out-why-a-message-is-waiting) |
| One old chat is gone or won't open | [History, filters and reload](#one-chat-will-not-open) |
| Replies stop only when the screen locks | [Battery and background access](/docs/using-the-app/background-and-notifications/) |

![Look for the first failure. Here all agents are offline because the local server is stopped.](/screens/b11-offline-status.webp "frame")

## Check the host and bridge

The **host** is the machine running your agent. The **IDE bridge** connects the Android app to that machine's files and agent programs. A **provider** supplies model replies. A working terminal can still coexist with an offline bridge or an expired provider sign-in.

1. Open **Settings → Connections**. Check **Running on**. If the project belongs to a PC or server, reconnect to that destination. A terminal connected over SSH can point somewhere else.
2. In Chat, tap the status dot under the title or use the status action under **⋮** on a narrow screen. Check the label next to your agent. If it is still starting, wait for startup to finish.
3. Open **Settings → About & help → Troubleshoot**. Checks start when you open the page. Read the first problem, then expand the relevant section, such as **IDE bridge**, **Internet from the agents** or **Processes**.
4. Apply one targeted fix below and tap **Run again**. Before restarting a server or agent, let other replies finish and save work. A shared server restart can stop more than the chat you're looking at.
5. Return to the original conversation to look for an answer or approval. If needed, try a new chat with the same agent and model. Ask for a one-line greeting without tools. A provider can still charge for that request.

### Linux setup was skipped

For local operation, choose **Install bootstrap** if offered, or use **Settings → Connections → Where agents run** to install AntiGem's environment. Then install the agent itself. For PC or server use, finish the connection to that machine instead. See [First launch](/docs/getting-started/first-launch/).

### The bridge is not running

Use **Start** in the agent status list or **Restart server** in **Troubleshoot** after saving work. If it stops again, read **Logs → Server log (Server Runner)**. Look for missing components, a port error, low storage or a stopped process. If **The bridge program is missing** appears, restart the app so it can copy the bridge again.

### The bridge answers, but the chat shows it offline

Tap **Retry** in chat. If the problem persists on the local phone, check **Troubleshoot** for **An older bridge is running**, **More than one bridge is running** or **The bridge has a different security token**. Save work and restart the local server. If two local instances still appear, finish all local jobs before using Android's force-stop action and reopening AntiGem. A bridge security-token error concerns the app's connection to the server. Changing the model's API key will not fix it.

### The server's bridge does not answer

Confirm that the remote machine is awake, reachable and running its bridge. For [Connect to PC](/docs/power-features/connect-to-pc/), check pairing and SSH status. For a [server](/docs/power-features/server-mode/), check the saved host, address, tunnel and bridge there. If **Internet from the agents** shows a failed host, check the agent machine's internet, VPN, proxy or DNS. The phone's browser can work while that machine has no network access.

## Repair one agent

Open the sliders beside the model and tap **Settings**. You can also go through **Settings → Agents**. A missing agent may be turned off under **Manage agents**.

### Codex

Open **Codex → Account & CLI**. Check whether Codex is installed and **Sign in with ChatGPT** is complete. If the browser cannot return, try **Use a code**. For an API model, check **Providers** and choose a model from the configured provider.

If local Termux reports missing `libssl.so.4` or `libcrypto.so.4`, use **Refresh and update Codex and OpenSSL**. For a failed tool connection, open **MCP servers → Details**, correct the entry and choose **Retry** or **Retry MCP reload** as offered. Open a new chat if the older one still lacks the tool. See [Codex](/docs/agents/codex/).

### Antigravity

Check **Antigravity → CLI & updates** for the installed `agy` program, then **Google account**. Finish the browser sign-in and tap **Check** if the status still says signing in. Verify **Saved accounts → Signed in now** before looking for account-specific history.

If the hub stopped or the app reports a stale session, save your work and restart the server. For **Other programs are running agy**, finish any terminal session using that program before the restart. For a failed MCP connection, use **MCP Servers → Test & Refresh**. See [Antigravity](/docs/agents/antigravity/).

### Claude Code

Check **Claude Code → Account & CLI**. If the browser cannot return, use the sign-in code option. If only a custom model fails, check **Providers**. After correcting a provider, let active work finish and use the affected conversation's **⋮ → Restart chat** to reload that process. If a tool is denied without a prompt, check **Permissions** in the chat and **Permission rules** in Settings. See [Claude Code](/docs/agents/claude-code/).

### OpenCode

Open **OpenCode → OpenCode CLI**. Install or start it if required. Check the connected account under **Providers**. A provider error can include **Reconnect in Settings**. Use it to return to the provider, complete sign-in and choose the model again. Before using **Restart OpenCode**, finish running replies. See [OpenCode](/docs/agents/opencode/).

### On-device

Confirm that agents run on this phone in AntiGem's Termux environment. Open **On-device → Runtime** to install the runtime and **Models** to finish a download. Give the first load time. Check storage and available memory. If GPU loading fails, try CPU or a smaller model. Test with a short plain-text message. This agent offers local chat without shell or MCP tools. See [On-device models](/docs/power-features/on-device-models/).

## An API model fails

1. Tap the model name. Clear provider filters and check the active account, exact model ID and whether the model is hidden. With an API-only account, select one of your configured models.
2. Verify the provider's API type. Codex needs a Responses-compatible service. Claude Code custom providers use Anthropic Messages. OpenCode offers several API types. A compatible model list alone doesn't prove that the chat endpoint accepts that format.
3. Check the base URL for a duplicate path, the key's access to that model and whether the **host running the agent** can reach the service. A laptop's local address is not automatically available to a phone.
4. Use a short text request without files, tools or an explicit reasoning level. If that works, restore one feature at a time. A service can reject images, tools or reasoning settings independently.
5. Check the provider's status, quota and error details before retrying. For an authorization error, inspect credentials in **Providers**. For a rate limit, look for a reset time. For a missing model, recheck its exact ID and endpoint. See [Bring your own models](/docs/agents/bring-your-own-models/).

## The agent stopped mid-reply

- **Waiting for your answer** or **Pending Approval** means you need to use the panel above the message box. Scroll that area if several controls are stacked. [Read the request before allowing it](/docs/using-the-app/chat-controls/).
- A long-running command can be waiting for input or still producing output. Tap the command counter and open the tool result. Use **Stop command** for one process where available. **Stop turn** can interrupt other work.
- **Compacting** means the agent is preparing a summary. Wait for it to finish. Preserve essential instructions before switching to a fresh conversation.
- **Preparing context** can involve a saved instruction or script. Check [Global context](/docs/tools-and-extensions/global-context/) for missing variables or a script that has not returned. If cancellation happened before submission, check whether the draft came back.
- If the connection dropped, read the transcript and queued items before repeating the request. A partial answer can still accompany real changes on disk.

## One chat will not open

For **Unable to Load Chat**, tap **Retry** to reload that conversation. Confirm you are on its original host and account. For an Antigravity cloud conversation, saved messages can appear before the live history. Let the cloud agent wake up and check for an approval. **Retry** on the failed history view reloads it without submitting the question again.

If other conversations work, check the [sidebar filters and archive](/docs/using-the-app/chat-history/#find-a-missing-chat). If the only missing item was an unsent offline draft, see [Recover here](/docs/using-the-app/message-queue/#recover-a-new-chat-that-disappeared-before-its-first-send).

## Ask for help without exposing a private chat

Record the app version, agent, model, host type, first failing step and exact short error. If the message shows **View Error Details & Stack Trace**, inspect it privately. **Copy Error Details** can include a full trace, identifiers or raw service data. Remove secrets, prompts, account details and personal file paths before sharing an excerpt.

**Settings → About & help → Troubleshoot → Share** prepares a report with common secrets masked. Review it before sending. Filenames, local addresses and details about your environment can still be sensitive. Keep authentication files and backup archives private. See [Get help](/docs/help/get-help/) or [Troubleshooting](/docs/help/troubleshooting/) for other app issues.
