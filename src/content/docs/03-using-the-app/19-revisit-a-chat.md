---
title: "Find a prompt, ask a side question or undo a turn"
sidebar: "Revisit, edit & undo"
description: "Jump between prompts, inspect the full message, compare retry with file recovery and understand context usage."
updated: 3.0.0-beta.11
aliases: ["btw", "cost", "copy message", "edit prompt", "regenerate"]
---

The same conversation contains several different records. Your **history** is what you can scroll through, **context** is what the model can use now, and **project files** are the actual files on the working machine. Decide which one you want to change before you undo anything.

## Jump between your prompts

1. Open the conversation. Tap the sliders beside the model name and choose **Prompts**.
2. In **Your prompts**, tap the question you want to revisit. An attachment-only message may be labeled **Attachment**.
3. To move repeatedly, hold **Prompts** in the sliders menu. Use **Previous prompt** and **Next prompt**. Tap the counter to open the list again.
4. Close the arrows with **×**. They can also disappear when you return to the end of the conversation.

Only loaded prompts appear. Scroll further back and let older history load before reopening the list. To find a sentence in an unknown chat, use [Search message contents](/docs/using-the-app/chat-history/#search-message-contents).

![Select a previous prompt to jump back to it.](/screens/b11-prompt-list.webp "phone")

## Copy a reply or a few words

Tap **Copy message** under a finished answer. If you want only part of it, hold a word, move the selection handles and choose **Copy** or **Play**. Selecting the main reply skips separate thinking and tool cards. To copy part of a thinking step, wait for it to complete, expand it and select the text inside.

For a command's result, expand the tool and use **Copy Output**. A fenced code example has its own **Copy code** button. Check paths, credentials and private content before pasting any output elsewhere.

![Drag the selection handles to choose the words you want to copy or hear.](/screens/b11-folder-menu.webp "phone")

### See what AntiGem sent with your message

Tap your message bubble to show its actions. Tap the eye, **View full prompt**, or the context count when shown. **Full prompt** can reveal global instructions, memory, command expansions and a list of referenced files that were collapsed in chat. Attachments sent separately are counted without displaying their contents. Older messages may contain only the text that was stored.

If a short command produced an unexpected answer, check the expansion and project first. Review [Global context](/docs/tools-and-extensions/global-context/) or [Agent memory](/docs/tools-and-extensions/agent-memory/) if the same extra instructions appear repeatedly. **Copy all** can include private data. Keep this view out of public bug reports.

## Ask a side question

In a supported conversation that already has a message, remove attachments and send a text question such as this one.

> /btw What does “working directory” mean in this step?

The answer appears in a separate panel. You can ask while the main task runs. A side question uses model credits and chat context, but it stays out of the main message queue and transcript.

- **Codex** opens a temporary copy of the conversation. Follow-ups stay in that side thread. **Codex can run tools and change files under the current permissions.** Inspect any approval in the side panel.
- **Claude Code** uses the current session and can refer to recent side answers. **OpenCode** and **Antigravity** answer each question from the main conversation. These quick questions use text without tools.

Use **Copy answer** to keep the result. **Stop side question** stops that request alone. Dismiss the sheet and send `/btw` by itself to reopen it. **Clear side questions** or switching conversations clears the temporary panel. This cannot undo a file change.

If the command is missing, first send a normal message in an editable chat. Check the agent and bridge versions on the connected host. It requires a supported Codex or OpenCode version, an active Claude session or an Antigravity hub chat. Cloud and On-device chats lack this side panel.

## Edit, repeat or recover

| Your goal | Use |
| --- | --- |
| Keep an answer and explore a different approach | **⋮ → Fork Conversation** when available. Both conversations may still edit the same files. |
| Correct the wording of an earlier message | Tap your message → **Undo and edit prompt**. |
| Request another answer to the same message | **Regenerate response** under the answer. |
| Recover files as they were before the request | **Restore point** under the original message, if a checkpoint exists. |

### Edit a sent message

1. Wait for active work to stop. Copy or [export](/docs/guides/share-or-export-a-chat/) anything you need from subsequent turns.
2. Tap the original message, then **Undo and edit prompt**. When **Edit Message?** appears, review which later messages will be removed. Confirm with **Edit** or **Edit & Delete** as shown.
3. Review the text returned to the message box. Check existing files and attachments, revise the wording and send it.

Files already written remain in place. If you only need a clarification, sending a follow-up preserves the original exchange.

### Regenerate a reply

Tap the circular arrow beneath a finished reply. Choose **Regenerate** to send the same prompt again and replace the answer. Antigravity and On-device chats may also offer **Retry prompt** on the user message when idle. Read-only chats lack these editing controls.

Repeated requests can consume credits or repeat actions. Before retrying after a connection drop, check for a partial reply and any completed work. Use [chat troubleshooting](/docs/using-the-app/chat-troubleshooting/) when you need to reload the original conversation.

![Regenerate resends your message and replaces the existing reply.](/screens/b11-retry-dialog.webp "phone")

### Restore project files

Open **Settings → Data & recovery → Project checkpoints** before starting work in a Git project. A **Restore point** beneath a message means a checkpoint exists. Stop work affecting the project, tap the point, inspect its preview and choose **Files only**, **Chat only** or **Chat and files** where offered. Confirm only after saving any later changes you want to keep.

Undo after restoring can recover files, but it cannot bring back rewound chat messages. Ignored files, oversized files, installations and remote actions may be outside the checkpoint. See [Project checkpoints](/docs/power-features/project-checkpoints/) for recovery choices.

## Understand context, cost and cache

### How much can the model still read?

Tap **Context** in the sliders menu or the quick controls above the message box. A token is a small unit of text or other input. The context window limits how much the model can use in one request. **Waiting** can appear before the first usage report. **Unavailable** means there is no current reading for that chat and model.

If the window fills, save key decisions and filenames. Use **Compact** or **Compact now** where offered. Earlier turns are summarized and details can be lost even if the transcript remains visible. When Codex shows **Compacting**, wait for the summary and the next usage report. On-device users can adjust **Chat settings → Auto-compact** if available.

### What did this reply use?

Enable **Settings → Chat & navigation → Message details → Show Message Stats**. Tap the numbers beneath a reply to open **Reply details**. Depending on the agent you may see the model, input and output tokens, cache reads and writes, time, requests and cost. **Show cost** adds the price beside supported replies when pricing data is available. A missing price doesn't mean the request was free.

One reply can involve several model calls. Its total can be much larger than the latest **Context** reading. An account's remaining quota is another limit. Open the model picker to inspect reported usage and [model limits](/docs/agents/models-and-usage/).

![The reply details show input and output separately. These sample numbers came from a simulator and do not represent a charge.](/screens/b11-claude-stats.webp "phone")

### Why does the cache say Expiry unknown?

**Sliders → Prompt cache** shows when a provider reports reuse of earlier input. **Expiry unknown** means the report lacks enough timing data. A countdown is an estimate, and reopening the chat doesn't restart it. A provider can report no cache data at all. Clearing a local draft or changing the sidebar organization does not change those provider reports.
