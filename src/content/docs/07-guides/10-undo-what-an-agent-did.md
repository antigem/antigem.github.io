---
title: Undo what an agent did
description: Stop an unwanted change, recover the right version and preserve other people's work.
updated: 3.0.0-beta.11
---

If work is still happening, **stop the active turn first**. Check for background commands, another chat using the project, running jobs on **Run** and programs in **Terminal**. Stopping a reply can leave a background process running.

Before restoring anything, check the machine and project path. Keep a separate copy of the files you want to preserve, including unsaved editor text. A second chat or editor may have changed the same files.

## Choose what needs to go back

| What went wrong | First action |
| --- | --- |
| I sent the wrong prompt. The files are fine. | Tap your message and use **Undo and edit prompt** if available. Check which later replies will be removed. |
| A few lines in one file are wrong. | Open the file's diff in **IDE → Git**. Recover only the lines you need. |
| Several project files changed after one prompt. | Preview the **Restore point** under that message. |
| I moved a file to the bin in Files. | Tap **Undo** or open [Files → Places → Recycle bin](/docs/using-the-app/recycle-bin/). |
| The agent installed a package, sent a message or pushed a commit. | Check the external action separately. Restoring a chat or project cannot recall it. |

## Use a checkpoint for the whole project

Suppose message one changed a heading and message two removed a form. You want the heading **and** the form. Choose the restore point under message two.

1. Tap **Restore point** below the prompt that started the unwanted work.
2. Select **Files only** to keep the conversation as a record. Choose **Chat and files** only if you also want to rewind the chat.
3. Review every affected path. Pay special attention to files that will be removed or changes from another chat. Open a file in the preview to see its difference. Cancel if the restore would erase unrelated work.
4. Tap **Restore files** or **Restore chat & files**. Read the result and any reported errors.
5. If that was the wrong point, use **Undo restore** or **Undo files** while offered. This recovers the pre-restore files only.

If there is no button, check **Settings → Data & recovery → Project checkpoints → Projects → History** for the correct folder. Checkpoints had to be enabled when you sent the message.

## Recover one file or paragraph from Git

1. Open **IDE → ☰ → Git** and refresh it. Look under **CHANGES**, **STAGED CHANGES** and **UNTRACKED**.
2. Tap the file to compare the current changes. If the edit is staged, **Unstage** takes it out of the upcoming commit while preserving the edits.
3. To copy an older paragraph, expand **COMMIT HISTORY**, choose a commit containing the version you need and open its changed file. Inspect **Open Revision File (Read-Only)**.
4. Copy the relevant text. Return to **Open Current File (Editable)**, replace only the affected lines and save.
5. Review the diff again. Confirm that other changes remain.

If an entire tracked file has only unwanted edits, you can use its individual **Discard** action after backing up anything important. An untracked file has no committed version to restore. Discarding it can delete it permanently.

> [!WARNING]
> Avoid **Discard All** for selective recovery. In beta.11 it can also remove untracked files and directories. Git discard and terminal deletion bypass AntiGem's Recycle bin.

## Ask for a recovery plan without changing files

If it is difficult to separate your work from the agent's, try a read-only review with a coding agent. Review any approval request before granting access.

```text
Inspect the saved Git changes and the last task. Explain which edits
might have removed the form. List the files and suggest the smallest
repair that keeps the new heading. Do not edit, stage, discard, commit
or push anything.
```

Check the suggested lines yourself. Git records differences and commits, but it may have no record of who wrote each uncommitted edit.

## If the change was already published

Save the commit ID from **COMMIT HISTORY**. Check the repository's branch and review process. A corrective commit or a reviewed revert can preserve shared history. For a service change, verify what happened there before retrying or undoing anything.

If a credential was published, revoke or rotate it through the account that issued it. Removing a line from the current file alone leaves previous copies available.

![Check the first switch and retention settings before your next change.](/screens/b11-checkpoints.webp "frame")

## Protect your next task

Use **Settings → Data & recovery → Project checkpoints → Projects I choose** and enable the project in a fresh chat. Save editor tabs and make a [Git commit](/docs/using-the-app/git/) at a known good point. For an important project, keep a separate [backup](/docs/power-features/backups/) off that machine.
