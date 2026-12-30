---
title: "Protect your files and recover work"
sidebar: "Data & recovery"
description: "Choose the correct backup, understand shared storage and preview a restore before changing anything."
updated: 3.0.0-beta.11
---

Open **Settings → Data & recovery** on the phone. Check the selected host before choosing an action.

| I need to… | First step |
| --- | --- |
| Undo an agent's file changes | Open a message's [Restore point](../05-power-features/11-project-checkpoints.md) and review which files it can restore. |
| Recover a deleted item | Look in the [Recycle bin](../03-using-the-app/32-recycle-bin.md) on the drive where it was deleted. |
| See what's taking space | Use [Storage Analyzer](../03-using-the-app/31-storage-analyzer.md) or **Analyze this folder** in Files. |
| Move to another phone | [Back up](../05-power-features/12-backups.md) each type of data and verify the copies. |
| Let another app pick a file | Open **File picker**. Show the needed home folder and leave hidden folders off. Select only the file or narrow folder you intend to share. |
| Prevent accidental erasure | Review [Protection](../05-power-features/13-data-protection.md) and how to undo it before enabling. |

![Choose the recovery method before considering a reset.](/screens/b11-data-recovery.webp "frame")

## Before resetting

The Termux **Backups** and **Reset app data** controls require a local installation. If a PC or server is active, check its own backup options. In Ubuntu, open **Ubuntu backup & restore** for that installation.

**Reset app data** removes local work. It cannot repair a provider outage, account limit or a remote host. Try [Troubleshoot](./08-diagnostics.md) first. Store backups away from app storage and verify what each archive contains. Do not rely on a recycle bin to recover a reset.

![Enable access through Android's picker separately from access to hidden folders.](/screens/b11-file-picker.webp "frame")

<!-- release reference -->

## On the main page

**On this screen** Storage manager

- **Storage Analyzer** — AntiGem, phone storage and SD cards

## Backups

**On this screen** Projects · Agent chats · Linux environment · Stop server

- **Back up chats** — Antigravity, Claude Code, Codex and OpenCode
- **Back up environment** — Installed packages, binaries and your home folder
- **Manage projects** — Back up or restore selected projects
- **Restore chats** — From a chats backup zip

## File picker

**On this screen** Open in Files · Show AntiGem in the file picker · Open Ubuntu in Files

- **AntiGem home** — The home folder of AntiGem's own environment: projects, configs and everything the agents keep there.
- **Show hidden folders** — \~/.ssh, \~/.claude, \~/.bashrc and other dot files. They hold keys and logins, and an app you give a folder could change your shell's start files: leave this off unless you need them.
- **Show Ubuntu's home** — As "AntiGem Ubuntu" in the picker

## Project checkpoints

**On this screen** At most per chat · Skip files larger than · Space per project · Try again · Retention

- **Checkpoints** — Checkpoints work in git projects only (a folder with git init done). Nested repositories inside a project are saved too.
- **Delete checkpoints older than** — Old checkpoints are removed automatically (the oldest first when a project uses too much space). Deleting old ones never breaks newer ones: each checkpoint is complete on its own.

## Protection

**On this screen** Accidental Uninstall Protection · Activate Uninstall Protection · Deactivate Uninstall Protection · Open App Info · Open storage manager · Open System Device Admin Apps List

- **App Info Clear Data Shield** — Replaces Clear Data with the Space Manager

## Reset app data

Factory reset and local data removal

**On this screen** Delete all app data (factory reset)…
