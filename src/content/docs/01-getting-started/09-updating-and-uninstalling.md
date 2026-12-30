---
title: Update AntiGem or remove it safely
sidebar: Updates and uninstall
description: Check the app version, understand beta updates and keep important data before changing installations.
---

## Update the Android app

1. Save open files and let active turns finish. Check **Settings → About & help → App information** for your version and architecture.
2. Open **Settings → About & help → Updates → Check for Updates**. Read the release notes and tap **Update**.
3. AntiGem downloads the matching APK and checks its size and checksum. If the download fails verification, check again after the release finishes uploading. Don't install the rejected file.
4. If Android asks to allow this source, review the source, grant the permission for this update and return. Confirm **Update**. Reopen AntiGem and check the version again.

If the updater cannot reach GitHub, download the [same APK variant](./04-downloads.md) manually. Use the official release and choose **Update** over the current copy. Android refusing an update is a reason to [check the file and signature](./05-installation.md#android-says-app-not-installed) before removing anything.

![Check for Updates appears above the two beta preferences.](/screens/b11-updates.webp "frame")

![If AntiGem is already installed, Android offers Update. Check the app name before you confirm.](/screens/b11-apk-confirm.webp "phone")

## Beta updates

**Get beta updates** opts into previews for this release cycle. **Always get beta updates** keeps offering them across stable releases. Confirm with **Turn on**. Turning off the persistent option can leave the temporary one active.

While running a beta, you must update when AntiGem finds a newer compatible beta or stable release. To return to stable without losing local data, turn off the persistent option and wait for the next compatible stable release. Turning a switch off doesn't downgrade the installed APK.

## Background checks

Use **Check in the background**, **Every** and **Time unit** on the Updates page to schedule notices. Check Android notification permission if notices never appear. **Settings → About & help → What's new** lists changes by version.

## Update an agent

The Android app and the command-line agents have different versions. Use **Check agents now** under Updates. Confirm the affected host, select the agents and tap **Update selected**. An Antigravity update restarts the server. A connected PC manages its agents on that computer.

**Later** defers a reminder. **Skip these versions** hides those versions from automatic reminders. A manual check still shows them. Automatic checks run while connected, open and idle, starting no earlier than two minutes after launch. The default interval is 30 days.

![Check the current host and tick only the agents you want checked.](/screens/b11-agent-updates.webp "frame")

## Uninstalling

1. Review [backup types](../05-power-features/12-backups.md). Save projects and chats, any Private Space backup and recovery information, and other local data you need outside app storage. Restore anything important from the Recycle bin.
2. Confirm that you can read the copies. Keep passwords separate. To remove your analytics record, use **Settings → Privacy & analytics → Delete my analytics data** and wait for confirmation before uninstalling.
3. If uninstall is blocked, open **Settings → Data & recovery → Protection → Deactivate Uninstall Protection**. The Clear Data shield is a separate setting.
4. Open Android Settings, select AntiGem in **Apps**, then **Uninstall**. If you used a separate server, review its access and data separately. Removing the phone app does not clean up that machine.
