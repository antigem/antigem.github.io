---
title: Set up and manage Ubuntu on a rooted phone
sidebar: Ubuntu chroot
description: Install or restore Ubuntu, switch the agent host, choose shared folders and recover a stopped session.
updated: 3.0.0-beta.11
aliases: ["ubuntu", "chroot", "rooted phone"]
---

**Ubuntu chroot** runs a separate Ubuntu filesystem on this Android device. It uses the Android kernel and has its own Linux home, packages, projects and agent sign-ins. This can help when a tool needs Ubuntu's `apt` packages or `glibc`.

The x86_64 APK includes the Ubuntu bridge. A working root manager must still grant AntiGem root access. For ordinary coding and terminal use without root, choose **AntiGem environment** in **Settings → Connections → Where agents run**.

> [!WARNING]
> Root access and writable shared folders can expose real phone files to programs and agents inside Ubuntu. A chroot is unsuitable for running untrusted software in isolation. Keep separate backups. Avoid sharing a whole home directory, private account folders or more phone storage than the task needs.

## Choose a new or existing installation

1. Finish active work and save your files. If using a [paired PC](/docs/power-features/connect-to-pc/), switch back to your own setup.
2. Open **Settings → Connections → Where agents run**. Under **Agents run on**, select **Ubuntu chroot**.
3. Tap **Add or find Ubuntu**. On **This phone**, tap **Check access and refresh**. Review your root manager's prompt and allow only if you intend to give this app that access.
4. Check the processor, **Mount tools** and **Free on /data**. Setup checks for at least 1 GiB free. Allow extra room for the downloaded archive, extraction, packages and your projects.
5. Choose **New installation** to set up a fresh system. If you already have a compatible environment, see [Reuse an existing installation](#reuse-an-existing-installation). For a saved archive, see [Backup and restore](#backup-and-restore).

![Add or find Ubuntu and Restore a backup are separate choices. This example stops before root setup.](/screens/b11-chroot-draft.webp "phone")

## Install Ubuntu

### Source & location

For a first installation, start with **Ubuntu 24.04 LTS (Noble)**. The app looks for an official Ubuntu Base archive for your architecture and checks its checksum. Other release choices depend on available images. The x86_64 build uses Ubuntu's **amd64** archives.

- **AntiGem Ubuntu (prebuilt)** offers preconfigured tools when a compatible image has been published. If it is unavailable, use an official Ubuntu Base option.
- **Another URL** accepts a compatible Linux root filesystem archive. Use a trusted source and its published SHA-256 digest in the checksum field. A root filesystem is unpacked with elevated privileges.
- **A file on this phone → Choose a file** lets you select a compatible `.tar.gz` or `.tar.xz` archive. ZIPs for the built-in Termux environment belong in the Termux restore flow.

Review **Location** before continuing.

| Choice | What happens |
| --- | --- |
| `/data/local/antigem/<name>` | The recommended location. It can survive clearing AntiGem data or uninstalling the app. AntiGem can find it again after reinstalling. |
| **AntiGem's app storage** | Removed when the app is uninstalled or its data is cleared. Requires a private mount namespace. |
| **Another folder on /data** | For a custom, dedicated installation path. Choose a fresh folder away from Android and root-manager files. |

Use a unique name such as `ubuntu-work`. Check **Installs into**. The root filesystem needs Linux file permissions and cannot live on `/sdcard`.

### User & access

Enter a **User name** such as `ubuntu`. The bridge, coding agents and normal terminal use this account. AntiGem associates the account with its own Android user ID.

Review **sudo: no password** carefully. With this option enabled, a program using the account can request elevated privileges without typing a password. To require a password, set one here and turn off that option. Keep passwords out of chat.

### Storage & mounts

Review **Phone storage at /sdcard**. Leave it off if Ubuntu does not need phone files. If it only needs to read them, enable **Read-only**. This also disables the broad **USB drives and SD cards (/storage)** mount to avoid a second writable path.

Use **Shared folders** for narrower access. Mounting a folder makes the real files available inside Ubuntu. Deleting a file through a writable mount also deletes it on the phone.

### Network & isolation

Leave **Automatic DNS** enabled to refresh DNS servers from the phone at startup. If your network needs specific resolvers, turn it off and enter the approved addresses separated by commas.

For **Mount namespace**, choose **Private (recommended)** when supported. This limits where the mounts appear. If the device lacks the required mount tools, only **Global (whole phone)** may be available. Global mounts can be visible outside Ubuntu. Avoid app storage in that mode. Never manually delete a mounted Ubuntu folder with a root file manager.

### Packages and review

1. Keep **Essentials** and select the optional packages you need, such as Python or Node.js. Extra package names go in **More packages (space separated)**.
2. Tap **Review Ubuntu setup**. Check the source, destination, account, elevated access, mounts and package list. Choose **Change options** if anything is wrong.
3. Tap **Install**. Follow the download, checksum, extraction, user setup and package steps. **Continue in background** lets you leave the installer. Return to check the result.
4. Wait for **Ubuntu chroot is ready**, then tap **Done**.

## Switch to the installed Ubuntu

Adding an installation from Settings places it in the draft. Apply it to start using it.

1. In **Where agents run**, check **Ubuntu chroot** and select the correct installation by name and path.
2. Tap **Save Server & Security Settings**. Review the location and choose **Save** if prompted, then **Reopen Now**.
3. Check **Settings → Connections → Running on**. It should show the chosen Ubuntu installation.
4. Open a new terminal tab and enter `pwd`. Check that it opens the expected account's home. If it opens an SSH server, check **Settings → Terminal → Terminal connection**.
5. Open **Settings → Agents**, select a coding agent and install or sign in within this environment if needed. Select a project in Ubuntu for the new chat.

To switch back, choose **AntiGem environment** on the same page, save and reopen. Files in each environment stay under their original paths. Keep an independent copy of important work before switching.

## Reuse an existing installation

On **Add or find Ubuntu → This phone**, run the access check. Under **Found on this phone**, read the path and architecture for each entry.

- For an AntiGem installation that already has its setup information, choose **Add installation** if offered.
- For an existing Linux folder offered for adoption, back it up first. **Adopt…** stops its running processes, writes AntiGem's configuration and associates the selected user and home files with AntiGem's user ID. Review **User** before confirming.

Select the resulting installation under **Where agents run** and apply it. If you have several copies, the **in use** marker identifies the active one.

## Manage a session

In **Where agents run → Ubuntu chroot**, tap **Manage** beside the intended installation. Use **Check access and refresh** to read the current state. Then open **Session**.

- **Start** starts a stopped installation. **Restart bridge** can recover an unavailable bridge in the active Ubuntu. It interrupts agent replies.
- **Terminal** opens a normal user session. **Root shell** requests an administrator shell. Keep everyday commands and agents on the normal user account.
- **Stop** stops processes and unmounts folders. Save files and finish tasks before confirming.

Under **When AntiGem exits**, choose **Keep running**, **Stop the bridge and agents** or **Stop everything**. This applies to an explicit exit from the menu or notification. Swiping the app away does not perform a full Ubuntu shutdown.

## Share just one folder

1. Open **Manage → Storage & mounts → Shared folders → Add a folder**.
2. For **The folder on the phone**, choose **Browse…** and select a folder containing only files you want to share.
3. Under **Path inside Ubuntu**, enter a free location such as `/mnt/photos`. Enable **Read-only** for viewing.
4. Tap **Add**, then **Save settings**. Check the other mounts so the same folder isn't also shared through a writable path. Drives mounted within a shared folder can retain their own settings.
5. Save work and use **Session → Stop**, then **Start**. Reopen **Storage & mounts** to inspect **Mounts**. In Ubuntu Terminal, `ls /mnt/photos` should list the intended files.

For permanent changes, edit the saved sharing list. **Unmount** affects a current mount and can interrupt programs using it. A bridge restart alone does not apply all mount and namespace changes.

## Manage storage, packages and networking

- **Storage & mounts → Storage** breaks down home, installed programs and APT data. **Measure again** refreshes the sizes. **Clean apt cache** removes downloaded package archives. Use [Storage Analyzer](/docs/using-the-app/storage-analyzer/) for a particular project.
- **Packages & account** lets you choose package groups or enter names in **Packages (space separated)**, then **Install**. These actions run with root privileges inside Ubuntu. **Update & upgrade all** updates Ubuntu packages. Review output before starting another package operation.
- To change the account password, fill **New password** and choose **Set password**. Set a password before using **sudo: ask password**.
- **Network & isolation** controls DNS, the mount namespace and **/dev/shm size (MB)**. Leave shared-memory size unchanged unless a program needs a different limit. Choose **Save settings** and fully stop and restart Ubuntu after changing the namespace.
- For graphical programs, see [X11 Desktop](/docs/power-features/x11-desktop/). The Termux:API setup page belongs to the built-in environment.

## Backup and restore

An Ubuntu backup includes its own home, settings, packages and Linux file ownership. It excludes phone storage mounts, external drives, virtual filesystems and shared folders. Back up those originals separately. The archive can include sign-ins and private project data. Keep it in a protected location.

1. Save work and stop active processes. If Android-wide mounts are present, use **Session → Stop** before backing up.
2. Open **Manage → Ubuntu backup & restore**. Choose **.tar.gz** for speed or **.tar.xz** for a smaller, slower archive.
3. Tap **Back up…** and choose a destination outside the installation. Wait for a successful completion message. Keep another copy away from this device.
4. To restore, choose **Restore a backup…** from that page or the Ubuntu section of **Where agents run**. Pick the archive, review root access and select a separate new folder.
5. Review **Restore as a new copy**. After restoration, choose the new installation in **Where agents run**, save and reopen. Check your files, user, mounts and packages before deleting an older copy.

**Export a clean image…** is intended for a reusable installation image. It leaves out home folders, logins, history and other user data. Use a normal backup to preserve your own work. Review a clean export independently for private files before sharing it.

## Troubleshooting and removal

**No root access.** Check that your existing root manager grants AntiGem permission. Tap **Check access and refresh**. If root is unavailable, return to **AntiGem environment**.

**Download failed or checksum mismatch.** Verify the source, internet connection and free space. Use **Retry** for a new attempt or **Change options** to select an official image. Avoid bypassing a failed checksum.

**Installing packages failed.** Read **Log**. Check DNS and available space, then tap **Retry**. The installer can continue from the package step. The Termux mirror setting is separate from Ubuntu's package sources.

**Mounted, nothing running.** Open **Manage → Session**. Confirm the installation is selected and saved, then choose **Start**. For a working Ubuntu with a stalled bridge, use **Restart bridge** after saving work. If it still fails, **Maintenance → Repair** reapplies account, network group, DNS and bridge setup. Back up important files before repair.

**A process won't exit.** In **Maintenance → Processes**, check the process name and ID. Close it normally if possible. **Kill** stops the selected process and can lose unsaved work. **About this phone** shows the mount tools and kernel details for troubleshooting.

**I want to remove the installation.** Back up first. Switch to another environment and stop the old one. Under **Maintenance**, **Forget (keep files)** removes an inactive entry from AntiGem while preserving its files. **Delete this Ubuntu…** removes the installation, including its home, packages, agent sign-ins and chats. Confirm only after checking the full path and the list of mounts. If unmounting fails, stop and resolve that problem before trying again.
