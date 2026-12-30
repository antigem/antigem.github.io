---
title: "Back up and restore the right data"
sidebar: "Backups and restore"
description: "Pick the archive for an environment, chats or selected projects. Learn what each copy contains before restoring it."
updated: 3.0.0-beta.11
aliases: ["backup", "backups", "restore", "restore chats", "back up"]
---

Open **Settings → Data & recovery → Backups** with the local Termux environment installed. Check **Settings → Connections** first. In Ubuntu use **Where agents run → Ubuntu chroot → Ubuntu backup & restore**. A PC or server needs its own backup on that host.

## What goes in each copy?

| What you need | Choose | Important boundary |
| --- | --- | --- |
| Installed packages, binaries and the home directory | **Back up environment** | Sign-ins and SSH keys are optional. Home can contain private project files even with that option off. |
| One or more agents' history and setup | **Back up chats** | Includes settings, skills and sign-ins. Leaves out the installed program, caches and logs. |
| Selected project folders | **Manage projects** | Clean and full archives include different files. Check nested projects. |
| Folder names, icons and chat assignments | **Chat & navigation → Sidebar → Back up chat folders** | Doesn't copy message history. |
| Notes or to-do lists | [Notes → Export notes](../03-using-the-app/33-notes-and-to-dos.md) | Treat the exported JSON as private text. |
| Voice recordings | **+ → Voice notes → Attach or save** | Save to a folder outside the app and play the copy before uninstalling. |
| Reusable chat presets | **+ → Chat presets → Edit** | Record their choices privately. These device preferences must be recreated. |
| Team definitions | **Teams → More → Export everyone** | Review any included memory. Conversations and task history stay out of this export. |
| Mini Apps | Long-press a signed app and choose **App info → Share app** | The signed package contains the app. Export personal data from inside that app separately when available. |
| Passwords and secure notes | [Private Space](./20-private-space.md) backup | Requires that backup's master password or recovery key. |

Shared storage outside the environment, including your own downloads, needs its own copy. Keep important material in a protected location outside the phone. Don't assume a ZIP of Linux also saves Android preferences, paired computers, widgets or a remote project.

## Before you start

1. Save editors and stop active jobs. Check **Offline messages** for unsent attachments and keep their source files.
2. If the page shows **Server is running**, tap **Stop server**. Wait until the page allows the operation. This prevents an agent from writing to its files mid-copy.
3. Check available internal storage and space at the destination. Read **Saves to** or the folder shown on the page. If permission is requested, review the scope, return and repeat the action.
4. Keep the old installation and a copy of current files until you have inspected the result. Restore only archives you trust. They can contain executable startup files and usable sign-ins.

## Linux environment

Choose **Back up environment**. Review the destination. Leave **Include SSH keys and sign-ins** off unless you have a specific reason and a secure way to store the archive. Choose **Start backup**. Wait for success and check the finished ZIP. Don't share it as a troubleshooting attachment.

Restore during [Linux setup](../01-getting-started/06-first-launch.md#other-ways-to-install). Choose **Other ways to install → From a ZIP file → Choose a ZIP file**, select the intact archive and tap **Install from ZIP**. Use compatible architectures. On a different architecture install a fresh environment, then move portable project files and reinstall their dependencies. Avoid resetting a working phone just to try a backup.

![Stop the server before copying local data. Check where the archive will be saved.](/screens/b11-backups.webp "phone")

![Note the excluded data. The separate option to include SSH keys and sign-ins starts unchecked.](/screens/b11-backup-linux.webp "phone")

## Chats and credentials

1. Select **Back up chats**. Choose the agents that have data on this phone. An empty entry means the current environment has no data for that agent yet.
2. Use a password if offered. An unprotected archive can expose account access. Even with a password, filenames may remain visible. Store the password separately.
3. Tap **Start backup** and wait for the saved file. Transfer it privately. Do not attach it to a chat or public issue.
4. On the destination, stop the server, select **Restore chats** and choose the chats ZIP. Review **In this backup**. Select only the agents you intend to restore.
5. Supply the archive password when requested. Tap **Start restore**. Replaced folders are kept with a `.bak.<time>` suffix. This takes additional space. Secure those copies too.
6. Restart the environment as prompted. Install missing agent programs, check account status and open one known conversation per restored agent. Sign in again if credentials are no longer valid.

Older Antigravity-only chat backups are supported. A transcript exported as Markdown or HTML is for reading. It cannot replace a chat backup. See [sharing and conversation archives](../07-guides/20-share-or-export-a-chat.md).

:::gallery
![Select just the agents you need. The archive contains sign-ins.](/screens/b11-backup-chats.webp "phone")

![Choose the chats ZIP. The note explains how replaced folders are saved.](/screens/b11-restore-chats.webp "phone")
:::

## Manage projects

1. Open **Manage projects**. Pick each project and inspect any nested repository. Check the actual paths before continuing.
2. Choose **Git-Aware (Clean)** when you can reinstall generated dependencies. Inspect ignored local files separately. Choose **Full Raw Archive** when you need the complete folder, including generated files and possible secrets.
3. Choose a destination and start the backup. Keep a note of the project names and whether external resources or dependencies were excluded.
4. For recovery, choose **Restore Projects** and select the projects ZIP. Review the detected projects and **Review destinations**. A plain ZIP may need a parent folder instead of automatic mapping.
5. Prefer moving a conflicting destination to a timestamped backup. Overwriting can destroy local changes. Check each project in Files and the editor before removing old copies.

:::gallery
![Compare Git-Aware and Full Raw Archive, then inspect the selected project paths.](/screens/b11-backup-options.webp "frame")

![Restore Projects expects a projects archive.](/screens/b11-project-restore.webp "phone")
:::

## Mini Apps on a new installation

An environment archive can include Mini App folders in Home. The installed packages and their registry live separately. Before moving, keep a copy of the signed `.agapp` for each installed app and use any data export the author provides. If the installer warns about existing data for an app ID, stop and protect that data. A fresh install can clear it. For a development app, copy its source folder and keep an encrypted developer-key backup separately. See [Mini App updates and removal](./09-mini-apps.md#update-or-remove-a-mini-app).

## I restored a backup and something is missing

| Symptom | Next check |
| --- | --- |
| No supported projects or no chats found | Check the archive type. Choose the ZIP from the matching backup action. Confirm the file finished copying. |
| Password rejected | Check which archive was selected and use the password valid when it was created. Keep the original unchanged. |
| Files visible but no chat | Select the original agent, host and account, clear sidebar filters and check archived chats. Restoring projects alone doesn't recreate conversations. |
| Chat present but commands fail | Install the CLI and missing tools, recheck project location and review any sign-in prompt. A clean project archive may omit dependencies. |
| Folder layout missing | Restore chat folders separately after chats are available. Review the warning because it replaces this phone's organization for all hosts. |

[Move to a new phone](../07-guides/11-move-to-a-new-phone.md) · [Protect against accidental removal](./13-data-protection.md)
