---
title: Send your first message
sidebar: First chat
description: Connect one agent, pick a model, get a reply and check which machine it can use.
aliases: ["first message", "new user", "first reply"]
---

A **chat** is one conversation. Its **agent** is the program that handles the conversation. The **model** generates replies. Start with a short question that needs no access to files or tools.

![Open the top-left menu for agents, past conversations and Settings. The first chat can offer an Install button.](/screens/b11-first-entry.webp "frame")

## 1. Connect one agent

1. Open the sidebar from chat and tap the gear. Under **Settings → Connections**, confirm you are using the intended device. If you skipped Linux, [finish setup](./06-first-launch.md) or connect the selected computer.
2. Open **Settings → Agents**. If your preferred agent is absent, choose **Manage agents**, select it and follow the restart prompt. Save your work first.
3. Choose one row below and complete its setup. A command-line program (CLI) can be installed and still need an account or provider.

| What you have | Go to Settings → Agents, then… |
| --- | --- |
| An eligible Google account | [Antigravity](../02-agents/02-antigravity.md) → **CLI & updates**, then **Google account → Sign in with Google** |
| A Claude subscription or Console access | [Claude Code](../02-agents/03-claude-code.md) → **Account & CLI**. Install and choose your sign-in method. |
| ChatGPT access for Codex | [Codex](../02-agents/05-codex.md) → **Account & CLI**. Install and choose **Sign in with ChatGPT**. |
| A provider login or an available free model | [OpenCode](../02-agents/04-opencode.md) → **OpenCode CLI**. Install, start and check the models before adding a provider. |
| An API key | [Match your endpoint to an agent](../02-agents/08-bring-your-own-models.md). Use the provider form. Keep keys out of messages. |
| A compatible local model | [On-device](../05-power-features/22-on-device-models.md) → **Runtime**, then **Models**. Download both before going offline. |

If sign-in opens a browser, complete the provider's own flow and return to AntiGem. Look at the account status. You don't need an AntiGem subscription to open a chat. The selected provider may charge for requests.

![Tap the agent name above the composer. Each row shows the status of that agent.](/screens/b11-agent-menu.webp "phone")

## 2. Start a conversation

![The status has changed from Install to Sign in. You can open the account flow from the chat.](/screens/b11-codex-fresh.webp "frame")

1. Return to chat. Tap **+** in the sidebar for a new conversation. The **+** by the message box adds things to a draft.
2. Choose the agent before sending. If you see a row of icons, swipe sideways for more. In an existing conversation the agent stays fixed.
3. Leave the project unset for this question. If a workspace is required, select an empty practice folder you can identify. Check the path before sending.
4. Tap the model name, select a model you can use and close the picker. Use the sliders for this agent's controls. For example, in Codex choose **Approvals → Read only** for a first look.
5. Send the question below. Read the reply in the same chat.

> In one sentence, what is a project folder? Please answer without using tools.

A reply confirms that the message reached a model. It doesn't establish file access. If an unexpected tool request appears, decline it and review the selected agent and prompt.

## 3. Try a project

Start a **new** coding-agent chat. [Choose a practice folder](../03-using-the-app/04-projects.md) before sending. Try this request.

> List the names in the current project and tell me which folder you checked. Don't change any files.

Check the requested command and path. Approve only if they match the task. Expand the tool result and compare it with **Files** on the same host. For a first edit, ask the agent to create one short README in the empty folder, review the change and open it in the editor. On-device chat has no project tools.

## If nothing comes back

- **No agent or no model** — Check the enabled agents, the installation status and the provider's model list. Signing in to a browser tab alone may leave the agent waiting.
- **Disconnected** — Go to **Settings → About & help → Troubleshoot**. Fix the first failing connection and tap **Run again**. Return to the same conversation before retrying.
- **Waiting** — Look above the message box for an approval or question. Check for a queued message. Read the transcript before resending to avoid paying twice.
- **Error in a tool** — Expand the step. A reply and a failed command can both be real. Check the host, path and permissions. [Troubleshoot by symptom](../08-help/01-troubleshooting.md).

Continue with [chat controls](../03-using-the-app/02-chat.md) or [find this conversation later](../03-using-the-app/03-chat-history.md).
