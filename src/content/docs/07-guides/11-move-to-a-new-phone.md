---
title: "Move AntiGem to a new phone"
sidebar: "Move to a new phone"
description: "Transfer work in the right order, then check the new phone before erasing the old one."
updated: 3.0.0-beta.11
---

Keep both devices available. Have enough free space for the archives, extracted files and any replaced folders. If the old copy was installed as `com.termux`, start with [moving from the old app](../01-getting-started/08-moving-from-the-old-app.md).

## On the original device

1. Check **Settings → About & help → App information** for architecture and version. In **Connections** check where the agents run. Record the account and project names privately. Don't take pictures of keys or pairing codes.
2. Finish pending sends and save open edits. Check **Files → Places → Recycle bin** and restore anything you intend to keep.
3. Open **Settings → Data & recovery → Backups** for the local installation, then **Stop server**. Use [the backup table](../05-power-features/12-backups.md) to choose the environment, chat and project archives. Include any project outside the home folder separately.
4. Save chat folder assignments, export notes and create a Private Space backup as needed. Check the password or recovery information for that exact backup. Keep recovery information separate from the data.
5. For each signed Mini App, long-press it and use **App info → Share app** to save its package. Export your records separately if the app provides that option. Developers should also save the editable source and keep a protected `.agkey` backup.
6. Under **+ → Voice notes**, use **Attach or save** for recordings you want to keep. Choose an external folder and play the saved copies. The Linux archive misses these recordings.
7. Open **+ → Chat presets** and record each preset’s instructions, model, permission requirement, host and project privately. The device stores these separately. Re-pinning a shortcut alone cannot recover a preset.
8. For a selective move, use **Teams → More → Export everyone**. Review the optional memory and lessons. The export excludes conversations and task history. See [what transfers](../05-power-features/17-teams.md#export-and-import-a-team).
9. Transfer completed archives privately and compare the copied sizes. Keep the originals. A chat ZIP may contain live sign-ins. Avoid sending backups through messaging apps.

![The environment archive excludes several types of data. Read the note before moving.](/screens/b11-backup-linux.webp "phone")

## On the destination

1. [Choose the APK](../01-getting-started/04-downloads.md) for the destination. Install it and grant only the permissions you need.
2. With compatible architectures, choose **From a ZIP file** during Linux setup and select the environment archive. If changing architecture, start with a fresh local environment and restore portable data instead.
3. Enable the agents you used. If your work lives on a computer, reconnect it and check a known project before importing local copies. Pair the new phone separately.
4. Restore selected projects and chats only if needed. An environment archive can already include home projects. Avoid overwriting one restored folder with a second archive until you've compared the contents.
5. Reinstall Mini Apps from the packages you trust. If prompted to clear leftover data, check your export before confirming. [Review Mini App backup limits](../05-power-features/12-backups.md#mini-apps-on-a-new-installation).
6. Import notes and restore Private Space from inside those features. Restore chat folders when the original conversations are available. Recreate Android widgets, permission grants and shortcuts on this phone.

7. Recreate [chat presets](../03-using-the-app/15-chat-presets.md) and pin them again as needed. For Teams, check what is already present after a home folder restore. Use **Teams → More → Import a team** only for missing groups. Check each member’s model and folder. Imported routines start paused.

## Before retiring the old phone

Open a known chat, a file with your most recent edit and a repository with uncommitted changes if applicable. Check the terminal host with `pwd`. Send a harmless question through the expected agent, then check the account and model. Confirm a known note and a Private Space item privately.

Keep protected backups. When everything is accounted for, remove old phone pairings on the computer, revoke sessions you no longer need and [remove the old installation](../01-getting-started/09-updating-and-uninstalling.md#uninstalling) if desired.
