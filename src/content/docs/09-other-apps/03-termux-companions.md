---
title: Choose the right Termux companion
sidebar: Termux companions
description: Decide when you need a separate Android APK, a command package inside AntiGem or an X11 desktop.
updated: 3.0.0-beta.11
---

AntiGem includes its own Termux-based Linux environment. For everyday terminal commands, coding agents and the built-in browser, you can start with AntiGem alone.

![Use Linux integrations to find the display and phone tool settings.](/screens/b11-integrations.webp "phone")

## Which download do I need?

| What you want | What to use |
| --- | --- |
| Run a shell, Git or Python | Install the phone's environment from **Settings → Connections → Where agents run → AntiGem environment** if needed. |
| Show a toast, read battery status or use supported clipboard commands | [Termux:API → Built-in](/docs/power-features/termux-api/) and the `termux-api` command package in local Termux. |
| Use a Termux:API command that reports it needs the companion | AntiGem's matching [Termux:API APK](https://github.com/antigem/termux-api/releases) and the `termux-api` command package. Select the external handler after installing. |
| Open a Linux desktop in local Termux | [X11 Desktop](/docs/power-features/x11-desktop/) installs an Android display app, its matching terminal command and XFCE or LXQt. |
| Open a Linux desktop in a configured Ubuntu chroot | Use **X11 Desktop** with the Android display app and Ubuntu desktop packages. AntiGem starts the display itself. |

An **APK** installs through Android. A **.deb** supplies software inside Linux. A GitHub source archive contains project code. Choose the file for the step you are on.

## Find the setup screens

1. In AntiGem open **Settings → Terminal → Linux integrations → Termux Support**.
2. Choose **Termux:API** for Android functions from the shell, or **X11 Desktop** for graphical Linux applications.
3. Read the status of each component. An installed Android app and an installed terminal command are separate checks.

With Ubuntu active, **X11 Desktop** appears directly under **Linux integrations**. Termux:API applies to the built-in environment. A connection to a computer doesn't make the phone companion an installation on that computer.

## Choose a compatible APK

The Android release in this guide uses `ai.antigem`. It looks for its companion packages `ai.antigem.api` and `ai.antigem.x11`. Similar-looking downloads for a separate Termux installation may have different package identities or signatures.

- For **Termux:API**, follow **Get the app** to the [AntiGem companion releases](https://github.com/antigem/termux-api/releases). Return to the settings page and check **Companion app**.
- For **X11**, use **Download & install** on the X11 page. For manual setup, the [AntiGem X11 release](https://github.com/antigem/termux-x11/releases/latest) uses `antigem-termux-x11-sharedUid.apk`. The matching `antigem-termux-x11-…-all.deb` is for the Termux command step.

Only approve companion permissions you understand. A compatible companion can work closely with your Linux environment and files.

## If you migrated from another installation

Keep your old installation and data until you have confirmed you can open the projects you need. A restored environment may contain commands that expected a different Android companion. Reopen the target setup page in AntiGem and review each status before reinstalling anything.

**Wrong build** on the X11 page means you should check the display app's compatibility. **Wrong package** concerns the Linux command. Removing an Android companion can affect a separate setup that still uses it. Save work and confirm the package name before approving any uninstall prompt.

For a missing command, follow [Termux:API troubleshooting](/docs/power-features/termux-api/#troubleshooting). For a desktop that starts and closes, see [X11 troubleshooting](/docs/power-features/x11-desktop/#troubleshooting).
