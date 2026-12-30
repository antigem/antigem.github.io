---
title: Moving from the old app
description: The old AntiGem was installed as com.termux. Here is how to move your setup to ai.antigem.
updated: 3.0.0-beta.11
---

From **v2.0.0**, AntiGem has its own package name, `ai.antigem`. The old app was installed as `com.termux`, the Termux project's name, which we used only so Termux packages could run at full speed. AntiGem now rewrites `com.termux` to `ai.antigem` inside each package as it installs it, with no proot and no slowdown.

> [!IMPORTANT]
> The old app keeps working, but its last version is **v1.2.1** and it gets no more updates. New features and fixes only come to `ai.antigem`.

Both apps can be installed at the same time, and nothing in the old one is touched. Move over whenever you're ready.

![The From a ZIP file option is inside Other ways to install.](/screens/b11-linux-variants.webp "frame")

## Move your setup

:::steps
### Back up the old app

In the old app, open **Settings → Backups & Restore → Back up environment**. Leave SSH keys and sign-ins out unless you need them and can secure the archive. The backup is saved to `Download/Antigem/backups`.

> [!CAUTION]
> A backup with sign-ins contains your keys. Never share that file.

### Install the new app

Use the [APK chooser](./04-downloads.md). This edition uses the file ending in `-x86_64.apk` on an x86_64 device. [Install the APK](./05-installation.md) alongside the old app. Check the architecture of the original environment before restoring it. If the architecture changes, install fresh tools and transfer portable projects separately.

### Restore the backup

On the new app's setup screen, open **Other ways to install → From a ZIP file → Choose a ZIP file** and pick your backup. Tap **Install from ZIP**. AntiGem adapts older Termux paths. Check custom scripts and sign in again where needed.

### Clean up

Open a project, check chats and run a familiar command before removing the old app. Keep a protected backup until you know your work is safe.
:::

## Companion apps

If you used **Termux:API** or **Termux:X11** with the old app, download them again for the new one: the old copies only work with `com.termux`. See [Termux:API and Termux:X11 for AntiGem](../09-other-apps/03-termux-companions.md).
