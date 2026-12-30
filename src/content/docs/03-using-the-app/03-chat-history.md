---
title: "Find and organize a conversation"
sidebar: "Sidebar & chat history"
description: "Search inside messages, sort chats into folders, reopen archived work or trace a subagent from its parent chat."
updated: 3.0.0-beta.11
aliases: ["chat history", "sidebar", "chat folders", "advanced search", "chat search", "history", "archives"]
---

Tap the menu at the top left of **Chat**. Tap a conversation to reopen it. To act on a chat, **hold its title in the sidebar** or open that chat and tap **⋮** in its header. The **Options** button beside the Settings gear controls the sidebar as a whole.

## Find a missing chat

1. If the chat is already open, use **Options → Current Chat** when available to jump to its place in the sidebar.
2. Reset **All chats**, **All projects** and **All folders**. A single remaining filter can hide results. Expand a collapsed folder or project.
3. Tap **Search** at the bottom. Try a word from the title. Use **Advanced Search** below if you remember only a phrase inside the conversation.
4. Check **All chats → Show Archived Chats**. To bring a conversation back, hold its row, choose **Unarchive**, then return to **Show Chats**.
5. Check **Settings → Agents → Manage agents**. If the agent is disabled, its history is hidden. Save active work before applying a change that restarts AntiGem.
6. Check **Settings → Connections** and the account in use. Reconnect to the original phone environment, PC or server. A conversation stored on another machine can disappear from this list until you reconnect.

If you never sent the first message, check [Offline messages](/docs/using-the-app/message-queue/) before looking for a transcript. If **Unable to load chats** appears, [restore the connection](/docs/using-the-app/chat-troubleshooting/) before changing or deleting data.

### Search message contents

Suppose the title is “Fix startup” and you remember the phrase “port already in use.” A quick title search can miss that chat.

1. Tap **Options → Advanced Search**, or tap the sliders beside the active sidebar search.
2. Type the phrase. Start with **All** and **All projects**. To shorten a long search, choose **Today**, **Past 7d** or **Past 30d** and the project. The time filter uses the chat's last activity.
3. Immediate results can match titles, summaries, agent roles or models. Tap **Search message contents** to read the transcripts in the chosen set. Stay connected while the progress count advances. **Stop** ends the scan.
4. Read the short preview and tap the matching chat. The result opens the conversation. Use [Prompts](/docs/using-the-app/revisit-a-chat/) to move among questions.

A scan can skip chats it cannot load. Reconnect, clear unnecessary filters and scan again. A different phrase or filter starts a new search. For a [Teams](/docs/power-features/teams/) conversation, try its title or a member's name in the main sidebar search.

![Options opens Advanced Search. Current Chat returns to the selected conversation.](/screens/b11-drawer-options.webp "phone")

![Enter a word, select the time and project, then tap Search message contents to look inside transcripts.](/screens/b11-history-search.webp "phone")

## Separate the project, folder and grouping

| Control | What changes |
| --- | --- |
| **Select Project** on a new chat | The working directory the agent will use. |
| **All projects** in the sidebar | Which chats appear in the list. |
| Folder icon beside **All projects** | Which personal collection of chats appears. |
| **By date**, **By project**, **By folder** | How matching chats are arranged. |

For example, put chats about a website and an Android project in one folder called *Release*. Filtering by *Release* and the website project together shows only the website conversations in that folder. **All projects** brings both projects back. Moving a chat never moves the project's files or interrupts a reply.

:::gallery
![Filter by agent and choose how conversations are grouped.](/screens/b11-chat-filters.webp "frame")

![The folder button opens Manage folders, grouping options and the current folder filter.](/screens/b11-chat-folders.webp "frame")
:::

## Create and manage chat folders

1. Tap the folder icon beside **All projects → Manage folders** or choose **All chats → Manage folders**.
2. Tap **New folder**. Enter a name, choose an icon and color, then save. Use the arrows in **Manage folders** to reorder folders.
3. Hold a chat and choose **Move to folder**. Select the new folder. Choose **General** later to remove the assignment. A pinned chat stays near the top, and subagents follow their parent.
4. To move several at once, hold a chat, tap **Select chats**, select more rows, then tap **Move to folder**.
5. Switch to **By folder**. Hold the drag handle beside a chat and drop it on another visible heading. Tap the handle instead to pick from the full list. Tap a heading to collapse or expand it.

Hold a folder heading to edit or delete it. Deleting the folder returns its conversations to **General**. Use **Undo** immediately to reverse a move or folder deletion. Another change to folders ends the undo window.

### Start a draft in the right folder

Choose **New chat** from **Manage folders**, or select the folder filter and use **+** at the top of the sidebar. Use the new draft's **⋮ → Folder** to change the assignment. Pick the actual working project in the header before sending.

### Change folder icons, counts and filters

Open **Settings → Chat & navigation → Sidebar**. Use **Group chats by** for your usual layout. Choose whether to show the folder filter, names beneath titles, icons, icon colors, chat counts, running counts and drag handles. With the folder filter hidden, go to **All chats → Folder filter**.

**Show agent filter row** puts an agent selector above the list. Swipe sideways for more agents. The first icon restores **All chats** and keeps your project filter. Set color for this row separately from **Show agent icons on chats** and **Use color for chat icons**. You can show agent names, project names and time since activity independently. A project already selected or used for grouping can be omitted beneath each title.

### Save your folder layout

In **Settings → Chat & navigation → Sidebar**, choose **Back up chat folders** and save the file privately. It contains folder names, order, icons and chat assignments on this device. Use [Backups](/docs/power-features/backups/) separately for conversations and project files.

Before choosing **Restore chat folders**, save your current layout. Restoring a trusted folder file replaces the organization for **all hosts and accounts on this phone**. Reconnect to each matching account and host to see the conversations. Restoring the layout cannot recover a deleted chat.

:::gallery
![Give a new folder a name, icon and color.](/screens/b11-folder-edited.webp "phone")

![Move to folder changes the sidebar grouping. The files and project stay in place.](/screens/b11-folder-move.webp "phone")

![Use Undo at the bottom if you moved the wrong conversation.](/screens/b11-folder-moved.webp "frame")
:::

## Keep, copy or remove a conversation

Open the chat's **⋮** menu or long-press its sidebar row.

- **Rename** changes the title after you tap **Save**. Try a project name and outcome you can remember.
- **Pin to top** moves a chat to **Pinned**. **Unpin** restores the usual order. To put a chat beside your app pages, [pin it to the bottom bar](/docs/using-the-app/main-screen/#pin-a-conversation-for-one-tap-access).
- **Add to home screen** creates an Android launcher shortcut for an eligible top-level chat. Accept the launcher prompt. You can also hold the title at the top of an open chat.
- **Archive** takes a chat out of the main list. Use **Show Archived Chats** to find it again.
- **Fork Conversation** creates a separate conversation where supported. Give the copy a different title and confirm which one is open. Both can refer to the same project files. Make a separate project copy first if you need isolated changes.
- **Restart chat** in Claude Code reloads the process for that conversation while keeping its history. Let current work finish before applying provider or tool changes.
- **Copy Conversation ID** copies the identifier. Keep it private when posting screenshots.
- **Export Markdown (.md)** and **Export Standalone HTML** create readable copies. **Share** can prepare a restorable `.antigem` archive with additional files or logs. It can save a local copy before you pick a recipient. For public help, review a short Markdown excerpt and remove private information. [Choose an export format](/docs/guides/share-or-export-a-chat/) before deleting anything.
- **Delete Conversation** asks for confirmation. This removes the chat's messages permanently. It cannot reverse file edits. Archive instead if you may need the chat later.

Read-only sessions, subagents and Teams chats have fewer or different actions. If a running Antigravity session offers **Active CLI Process**, inspect the title, model and uptime. Choose **Keep Running** to leave it alone. **Terminate & Free RAM** ends that running instance.

## Find a Codex subagent

A subagent is an extra worker started by a parent conversation. To see what it did, expand the number and arrow beside the parent in the sidebar, then tap the child. A child with its own number can expand again. Use Back to return.

If a tool card in the parent identifies a single thread, tap **Open subagent chat** there. If an update is missing, reopen the parent to load saved activity. Clear all three filters if the parent seems to have disappeared. [Read the work behind a reply](/docs/using-the-app/chat-controls/) for command output and approvals.

## Artifacts

When an agent makes a document or other output available as an artifact, tap the layers icon beneath a completed reply. [Open and save rich replies](/docs/using-the-app/rich-replies/) explains the difference between an artifact, a file link and a preview.
