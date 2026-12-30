---
title: Restore deleted files or empty the Recycle bin
sidebar: Recycle bin
description: Undo a move, recover a folder under a different path, choose when items expire and free space on the right device.
updated: 3.0.0-beta.11
aliases: ["trash", "deleted files", "restore file", "empty recycle bin"]
---

Just moved the wrong item? Tap **Undo** on the message at the bottom of the screen. If the message has already disappeared, open **Files → Places → Recycle bin** on the machine where you deleted the item.

## Move an item to the bin

1. Save open edits. Stop any tasks using the files, including agent work and programs in **Run** or **Terminal**.
2. Long-press an item in **Files** or [Storage Analyzer](/docs/using-the-app/storage-analyzer/). Tap any others to include them.
3. Tap **Delete**. In **Review selection**, check the location, the number of items and the paths shown. A selected folder includes its contents.
4. Keep **Move to Recycle bin** selected. Check the retention notice, then tap **Move to Recycle bin**.
5. Check the completion message. If some items failed, confirm which ones are still present before retrying. A failed move does not switch to permanent deletion.

If the button is disabled, look for an unsaved file in the IDE, including tabs inside a selected folder. Save the file or cancel the deletion.

## Restore to the original folder

1. Open **Files → Places → Recycle bin**. You can also tap the bin icon in **Storage Analyzer**.
2. Review the original folder, name, size and date for each item. Tap the items you want back.
3. Tap **Restore** with the selected count. Return to the original folder in Files and refresh it.

**A file with that name already exists.** Keep the existing file while you compare the two. Tap **Restore to…**, open a different existing folder on the same drive and tap **Restore**. You can create a recovery folder in Files beforehand. If the original folder has disappeared, use the same method.

**Restore to… is disabled.** Clear the selection, then select items from one storage location at a time. To move an item to another device, restore it on the original drive first and [copy it across](/docs/using-the-app/moving-files/).

## Choose how long the phone keeps deleted files

In the phone's **Recycle bin**, select **7 days**, **15 days**, **30 days** or **Never**. The default is 30 days. Read **Change automatic deletion?** before confirming. Shortening the interval also affects items already in the bin. Restore anything you want to keep first.

With **Never**, you manage deletion yourself. A date beside **Expires** tells you when an item will be eligible for automatic deletion under the current setting.

Ubuntu, each connected PC and each server have their own bins. Items there remain until restored or permanently removed. Reconnect to the same environment to see them.

![The selected retention policy applies even when the bin is empty.](/screens/b11-recycle.webp "phone")

## Free space from the Recycle bin

Moving a file into the bin keeps its data on the original drive. To release that space, select only the items you've checked, choose **Delete permanently** and confirm the count. Then refresh Storage Analyzer.

> [!WARNING]
> **Empty Recycle bin** permanently removes every listed item in the current bin. The phone's list can include several accessible drives. Check the full list and restore anything you need first.

For a direct permanent deletion from Files or Storage Analyzer, the review asks you to acknowledge that the items cannot be restored. Use **Cancel** if you're unsure.

## Find an item missing from the bin

- **Another device or drive** — Reconnect the same server, PC or Ubuntu environment. For a removable drive, remount it and return to the phone's bin.
- **Shared phone files** — AntiGem keeps these in a hidden folder on their drive. Other file managers may see them. Restore shared files before clearing AntiGem data or uninstalling.
- **Deleted in the IDE, a terminal, another app or a remote tool** — These operations can bypass the bin. Look for an earlier [project checkpoint](/docs/power-features/project-checkpoints/), Git commit or [backup](/docs/power-features/backups/).
- **An edited file was overwritten** — The bin tracks removals. For an earlier version of the same file, see [Recover an agent's changes](/docs/guides/undo-what-an-agent-did/).
- **Deleted note** — Notes has its own **Undo** prompt and [export and import](/docs/using-the-app/notes-and-to-dos/) feature.
