---
title: "Prevent accidental removal"
sidebar: "Data protection"
description: "Understand why Android might block an uninstall or open a storage manager instead of clearing data."
updated: 3.0.0-beta.11
---

Open **Settings → Data & recovery → Protection**. The two options protect against different actions. Neither creates a backup.

## Android won't uninstall AntiGem

**Accidental Uninstall Protection** uses Android device administrator access. To enable it, tap **Activate Uninstall Protection**, read the system request and confirm only if you want that protection.

To remove it, choose **Deactivate Uninstall Protection**. If the system screen doesn't open, use **Open System Device Admin Apps List** and check the entry for AntiGem. On a managed phone ask the administrator about any remaining restriction. Do a [backup](./12-backups.md) before uninstalling.

![Activate only if you need the extra Android device administrator protection.](/screens/b11-protection.webp "frame")

## Clear data opens a different screen

With **App Info Clear Data Shield** on, the storage action in Android's App Info can open AntiGem's own storage manager. Tap **Open storage manager** to inspect it or **Open App Info** to see Android's view.

If you want to make space, start with [Storage Analyzer](../03-using-the-app/31-storage-analyzer.md) or review temporary cache. Clearing a cache and erasing app data have very different consequences. Moving files to the Recycle bin leaves them on disk.

![Temporary cache and a factory reset have different consequences. The red button erases local app data.](/screens/b11-storage-manager.webp "frame")

## I need to start over

**Settings → Data & recovery → Reset app data** can remove private projects, local packages, chats and account state. Don't use it for connection failures. Review and verify each backup first, including separate copies of notes, Private Space and any items needed from the bin.

A reset doesn't cancel a provider subscription or remove a project already saved on another machine. Revoke access on that service if it should no longer be used.
