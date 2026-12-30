---
title: Save and restore project checkpoints
sidebar: Project checkpoints
description: Save a project's files before chat messages, preview a restore, manage history and limit storage on the project host.
updated: 3.0.0-beta.11
aliases: ["checkpoints", "restore point", "undo files"]
---

A **checkpoint** records project files around the time you send a message. If an agent changes more than you wanted, you can compare the current files with that saved point before deciding whether to restore them.

Checkpoints are off by default. Enable them **before** the work you want to protect. For an existing problem, start with [Undo what an agent did](/docs/guides/undo-what-an-agent-did/).

## Turn on checkpoints for one project

1. Check **Settings → Connections**. Connect to the machine containing your project. Its bridge keeps the checkpoint copies there.
2. Open your project in **IDE → ☰ → Git**. A cloned Git repository is ready. For a new project that you want to track, choose **Initialize Git Repository**. Check the path before initializing.
3. Open **Settings → Data & recovery → Project checkpoints → Checkpoints** and choose **Projects I choose**.
4. Start a new chat with a coding agent such as Claude Code, Codex, OpenCode or Antigravity. Select that project. When **Keep checkpoints for…?** appears, check the path and choose **Keep checkpoints**.
5. Send a message. A saved copy adds **Restore point** under the message. In Settings, check **Projects** for **Saving checkpoints**, the count and the time of the latest copy.

**Not for this project** records a decision to skip it. Change it later with the project's switch. To include eligible Git projects by default, select **All git projects** and turn off individual exceptions. **Off** stops new checkpoints.

![The first control sets the scope. The retention limits below determine which snapshots remain available.](/screens/b11-checkpoints.webp "frame")

## Preview a restore from chat

> [!WARNING]
> A file restore affects the project folder shared by your editor, other chats and running processes. It can remove newer files and overwrite later edits by you or a different agent. Save work and make a separate copy of anything you need to keep.

1. Stop the active turn. Check for other chats, commands and tools writing to the same folder.
2. Find the message that **started** the work you want to reverse. Tap **Restore point** under that message. The comparison goes back to the point before it.
3. Read all warnings. Tap a changed file to inspect the diff. A plus marks text that will come back. A minus marks text that will go away. Check files listed for removal or recreation separately.
4. Under **What goes back**, select the scope you want. The options below depend on how you opened the preview.
5. Confirm with **Restore files**, **Restore chat** or **Restore chat & files**. If any change surprises you, tap **Cancel** instead.

| Choice | Result |
| --- | --- |
| **Files only** | Restores saved project files. Keeps the conversation so you can explain what went wrong. |
| **Chat only** | Rewinds the conversation and puts the chosen message back in the composer. Files stay as they are. |
| **Chat and files** | Rewinds the conversation and restores project files. Later turns can disappear from the chat. |

The file list is a preview. Tapping a file shows details without limiting the restore to that file. If you only want one change back, consider copying the relevant lines from [Git history](/docs/using-the-app/git/#read-an-older-version).

## Undo a restore

Read the result before leaving the screen. **Files restored** summarizes the work. **Files restored, with problems** means you need to inspect the reported paths. Avoid repeating the operation blindly.

When an undo point was saved, tap **Undo restore** after a file-only restore, or **Undo files** after restoring both chat and files. Both actions put the files back as they were immediately before the restore. The chat rewind cannot be undone here.

If you already closed the result, open **Settings → Data & recovery → Project checkpoints**, find the project and tap **History**. Look for a **Before a restore** entry marked **undo point** and check the timestamp. Tap it to preview the file changes. A restore from this history affects files only.

## Understand the limits

- Checkpoints cover eligible files saved on disk in the selected Git project, including nested repositories. They leave your Git branches, commit history, staging and stashes alone. After a restore, changes can show up in Git again.
- Ignored files and common dependency or cache folders such as `node_modules`, `.gradle` and `.venv` are excluded. Oversize or unreadable files may also be skipped. Check the preview warnings.
- **Sent while working** means earlier work may have been in progress when the copy was made. A late checkpoint can already include some first edits. Compare the contents before relying on that point.
- Checkpoints cannot reverse installed packages, running processes, files outside the project or external actions such as a push. For long-term protection, keep Git commits and a separate [backup](/docs/power-features/backups/).

## Set how much history to keep

In **Project checkpoints → Retention**, adjust the following choices. One limit can remove an old checkpoint even if another limit allows it.

| Control | Default | Choices |
| --- | --- | --- |
| **Delete checkpoints older than** | 30 days | 7, 30 or 90 days, or Never |
| **At most per chat** | 100 | 50, 100, 200 or No limit |
| **Space per project** | 500 MB | 200 MB, 500 MB, 1 GB, 2 GB or No limit |
| **Skip files larger than** | 20 MB | 5, 20, 50 or 100 MB |

Under **Projects**, check the path, number of checkpoints and space used. **Clean old** lets you remove copies older than a chosen interval for one project. To remove one checkpoint, open **History**, tap the entry and choose **Delete** only after checking the date and preview.

**Delete all** removes that project's checkpoint history while leaving its current files and Git history intact. If tracking stays enabled, the next eligible message can create a new copy. **Also forget my answer for this project** clears the saved choice.

## Find a missing restore point

- **No button on old messages** — Enabling checkpoints cannot recreate earlier states. Check **History** for the first saved message.
- **Not a git repository** — Confirm the exact chat project. Open its Git tab before initializing anything. A sidebar chat folder alone isn't a project.
- **Off for this project** — Review the mode and the project's switch. For selective tracking, answer the prompt in a fresh chat.
- **The bridge did not answer** — Reconnect to the original host. Open **Settings → About & help → Troubleshoot**, then return to checkpoints and tap **Try again**. Update the host's bridge if AntiGem reports an older version.
- **No file changes** — The files covered by this point already match. Check for excluded files, an unsaved editor tab, a different working folder or the wrong timestamp.
