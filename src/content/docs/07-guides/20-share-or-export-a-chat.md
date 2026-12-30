---
title: "Share or export a chat"
sidebar: "Share or export a chat"
description: "Save a readable copy, send an AntiGem conversation file or open a chat someone sent you."
updated: 3.0.0-beta.11
---

For a single answer, tap **Copy message** under it or [select just the portion you need](/docs/using-the-app/revisit-a-chat/). For a full conversation, open its **⋮** menu or hold its title in the sidebar.

## Choose a format

| Choose | Good for | What happens |
| --- | --- | --- |
| **Export Markdown (.md)** | Editing, quoting or saving as plain text with formatting | Saves a file you can open in an editor and review before sharing. |
| **Export Standalone HTML** | Reading the conversation in a browser | Saves one HTML file. Content linked from the file can still need the original host or internet access. |
| **Share** | Another AntiGem user | Prepares a `.antigem` file, tries to save a copy in Downloads and opens the Android share menu. |

A chat file can include much more than the visible answer. Check the title, prompts, paths, account details, tool results, file contents and generated material. For a public question, use a short reviewed excerpt or edit a Markdown copy to remove sensitive details. Never attach sign-in files or a backup containing credentials to a support request.

![Long-press a chat to choose Share, Export Markdown or Export Standalone HTML.](/screens/b11-history-actions.webp "frame")

## Save Markdown or HTML

1. Open the [sidebar](/docs/using-the-app/chat-history/) and locate your chat. Confirm that the original host is connected. Wait for active work to finish if you want the final answer included.
2. Hold the conversation. Select **Export Markdown (.md)** or **Export Standalone HTML**. Wait for the saved-filename notice.
3. Tap **Open**, or find the file in **Downloads → AntiGem → Exports** on this phone. Choose a text editor for Markdown or a browser for HTML.
4. Check the beginning and end of a long conversation before relying on the export. Long replies can span several assistant blocks. Large HTML text blocks can keep plain text and line breaks.

These are readable copies. To migrate agent histories and projects, use [Backups](/docs/power-features/backups/) and [Move to a new phone](/docs/guides/move-to-a-new-phone/). Folder assignments have their [own backup](/docs/using-the-app/chat-history/#save-your-folder-layout).

## Send a conversation to another AntiGem user

1. Choose **Share** in the conversation menu.
2. Wait for **Preparing .antigem share...**. In Android's share sheet, check the recipient and filename. Cancel if you need to review the file first.
3. Look under **Downloads → AntiGem → Exports** for the saved copy. Canceling the share sheet can leave that local copy behind.
4. Tell the recipient which agent produced it. A full Antigravity archive can include associated files and logs. The same file extension can also contain a transcript for viewing only.

## Open a received .antigem file

Open the file from the receiving app or your Android file manager and choose AntiGem. **Import this chat?** identifies the incoming conversation. Only choose **Import** for a file from someone you trust. A restored chat can contain instructions that an agent may follow when you continue it.

### A read-only transcript opens

If the header says **READ-ONLY**, you can browse the transcript but cannot continue it from this viewer. Use **Previous page** and **Next page** on large files. A record above the **8 MiB preview limit** may be skipped on its own page. The original file still contains the record. Use the close button when done.

### AntiGem restores an Antigravity archive

A full archive can restore through the connected bridge. Check **Settings → Connections** before opening it to make sure you're on the intended host. If **Replace the existing chat?** appears, cancel unless you intend to lose the existing copy. Preserve the original first. **Replace** overwrites it.

After **Chat restored**, wait for the Antigravity hub to start. If the chat does not open automatically, check the sidebar. Read the messages and inspect the project and permissions before sending anything. A shared archive cannot substitute for a separate copy of a project's working folder.

## Fix an export or import error

- **No messages to export** or **No messages to share** can appear for an empty draft. Open the conversation and check that its messages have loaded.
- **Failed to load conversation** means you should reconnect to the original host and check the agent before trying again. Keep that connection selected throughout the export.
- **Failed to save export to Downloads** can mean there is too little room for the temporary data and finished file. Check free space and storage access. Retry once and look for the saved filename.
- **Part of this chat is too large to export safely** means no partial file was saved. Copy the relevant answer or ask for a shorter summary.
- **No app found to open file** can occur after a successful save. Open the file from Downloads in a matching viewer.
- **Failed to load shared chat file** can indicate a damaged, incomplete or oversized file. Confirm the transfer finished and ask for a new copy or a Markdown export. For a full archive, check the original destination and server first.
