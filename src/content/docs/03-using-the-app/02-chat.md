---
title: "Start a chat and guide the agent"
sidebar: "Chat"
description: "Pick an agent and project, send your first message, follow the reply and decide when to interrupt it."
updated: 3.0.0-beta.11
aliases: ["chat", "new chat", "send message"]
---

Try this in a new chat. It asks for an answer you can recognize and gives the agent no reason to touch your files.

> Explain what a project folder is in two short sentences. Use an example called garden. Please answer from this message alone.

## Start a chat

1. Open the **sidebar → +** or use **New chat** in the header or its **⋮** menu. Your old conversation stays in [chat history](/docs/using-the-app/chat-history/).
2. Tap **Choose agent** or an agent icon on the empty chat. An **agent** is the program that handles your conversation and any tools it can use. A saved conversation keeps its agent. To switch agents, start a new one.
3. Tap **Select Project** under the title if you want the agent to work on files. Pick a recent folder or choose **Open Folder**, browse to it and tap **Use this folder**. You can also [clone a repository or start without a workspace](/docs/using-the-app/projects/). For the example above, leave the project unset.
4. Tap the model name in the message box. Pick a model you have access to. A **model** generates the reply. A **provider** supplies that model and can charge for its use.
5. Open the sliders beside the model name. For a first question, keep approvals conservative. In Codex, for example, choose **Approvals → Read only**. See [controls for each agent](/docs/using-the-app/chat-controls/) for the other choices.
6. Type the example and tap the **Send** arrow. Wait for a reply about the *garden* folder. A second message in this chat can refer to the first. Try “Now give me three possible filenames for that project.”

If a **Sign in**, **Install** or **Set up** prompt replaces the empty chat, follow [the setup guide for your agent](/docs/agents/overview/) first. If you can type but cannot send, use [chat troubleshooting](/docs/using-the-app/chat-troubleshooting/).

### Choose another agent or change the picker

Open **Settings → Agents → Manage agents**. Select at least one agent. Finish running replies before choosing **Apply and restart app → Restart app**. An agent you turn off and its history disappear from the picker and list. Its chats stay on disk.

In **Settings → Chat & navigation → Agent picker**, choose **Compact** for a menu or **Icon row** for direct selection. Swipe the row for more choices. **Use color in the icon row** changes the badges. The status dots keep their colors. With a single choice the row may be absent. Close an expanded text box to see the picker again.

### Work on a file for the first time

Open a fresh chat with a [coding agent](/docs/agents/overview/) and select a project you control. Check the folder in the header and **Settings → Connections** to confirm where the agent runs. Try this on a sample project with a README.

> Read README.md and tell me how to open this project. Quote the line that helped you decide. Leave the files as they are and ask before running any commands.

Expand the agent's steps to confirm which file it read. Then ask for a proposed edit in chat. If you want to apply it, specify the exact file and change. Review any request and inspect the result in [IDE](/docs/using-the-app/editor-and-git/). For an undo option on Git projects, set up [project checkpoints](/docs/power-features/project-checkpoints/) before asking for changes.

![Check the draft, agent and model before tapping the blue Send button.](/screens/b11-codex-draft.webp "phone")

## The message box

Tap inside the box to type or paste text. After three displayed lines, tap **Expand the text box** for more space. **Shrink the text box** or Back returns to the conversation with the draft intact.

| Tap or type | Use it for |
| --- | --- |
| **+** | [Add files or pictures](/docs/using-the-app/attachments/), [record a voice note](/docs/using-the-app/voice-and-audio/), [use a preset](/docs/using-the-app/chat-presets/) or find [Offline messages](/docs/using-the-app/message-queue/). |
| `@` followed by a name | Look up a file or folder in the current project. |
| `/` followed by a name | Find commands, shortcuts, skills and enabled plugins. |
| Model name | Search available models or switch providers. Check any warning about sending conversation history. |
| Sliders | Change [thinking, effort, approvals and modes](/docs/using-the-app/chat-controls/), see context use or jump to earlier prompts. |
| Waveform or call button | [Dictate, record or make a supported voice call](/docs/using-the-app/voice-and-audio/). Look under the message box's **⋯** on small screens. |

### Ask for help inside the app

Type `/` at the beginning of a message. Choose `/antigem` and add a question such as “How do I find chats that I archived?” Send it. The built-in guide gives the agent app-specific instructions. Always check the active agent and connection when a procedure depends on them.

### Use a slash command

Type more of the command name to narrow the list. Read the action shown on the row. A shortcut can open a page immediately, an argument-free command can run on tap and a text expansion can go into your draft for editing. Back closes the suggestions.

Try `/playground` with “Make a small checklist I can tick off here.” Use `/plu:` to browse enabled plugins and their skills. A slash command can describe a task, but the agent still needs the tool and any required permission. See [Slash commands](/docs/tools-and-extensions/slash-commands/) and [MCP explained](/docs/tools-and-extensions/mcp-explained/).

## While the agent replies

- **Watch work.** Tap the progress summary above a reply, then an action to inspect it. Read [tool output and permission requests](/docs/using-the-app/chat-controls/) when a reply seems to be waiting.
- **Add a follow-up.** Type the next request. [Queue it](/docs/using-the-app/message-queue/) to send after the current work or use the early-send option where available. Confirm an interruption only if you want to stop work.
- **Ask a quick question.** In a supported conversation, send `/btw` followed by the question. [Side questions](/docs/using-the-app/revisit-a-chat/#ask-a-side-question) use the chat's context and can consume model credits.
- **Catch up.** Scroll up to read a previous answer. Use **Jump to Bottom** to see the latest one. To change where the button sits, open **Settings → Chat & navigation → Jump to bottom** and adjust **Position**, **Distance from edge** or **Height above input**. Try **Background opacity**, **Idle opacity** and **Fade after** if the button obscures text. **Try fade** previews the result and **Reset** restores the defaults.

### Stop a reply

Tap the square **Stop** button while a reply runs. Read the confirmation and choose **Stop Output** if shown. When you are typing a follow-up, look for Stop beside the send or queue button. Stopping a turn can interrupt tools. A command already running in the background may continue. [Check running commands](/docs/using-the-app/chat-controls/#stop-a-command-or-the-whole-turn) separately.

The outgoing bubble can appear during preparation. If cancellation happened before submission, look for the returned draft and files. If delivery is uncertain, reopen the conversation and read the latest messages before sending again. Check the queue separately. Files already changed stay changed.

:::gallery
![The stop control replaces Send while the agent works.](/screens/b11-codex-working.webp "frame")

![After a reply you can copy, play or regenerate it. This answer came from a local simulator.](/screens/b11-codex-sample.webp "frame")
:::

## After the reply

[Copy a sentence, edit a prompt or repeat a request](/docs/using-the-app/revisit-a-chat/). For code, tables, images, playable media and downloadable results, see [Read rich replies](/docs/using-the-app/rich-replies/). Use [Share or export a chat](/docs/guides/share-or-export-a-chat/) to keep a readable copy.
