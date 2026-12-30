---
title: Run a Linux desktop with Termux:X11
sidebar: X11 Desktop
description: Install XFCE or LXQt, connect the Android display app, open desktop programs and recover a session that closes.
updated: 3.0.0-beta.11
aliases: ["x11", "desktop"]
---

**X11 Desktop** displays graphical Linux apps on this Android device. AntiGem runs the local Linux programs. Its matching Termux:X11 Android companion shows their windows. This is a local desktop, separate from [Connect to PC](/docs/power-features/connect-to-pc/).

## Find the setup page

- **Built-in Termux** — Open **Settings → Terminal → Linux integrations → Termux Support → X11 Desktop**.
- **Ubuntu chroot** — Open **Settings → Terminal → Linux integrations → X11 Desktop**.

Check **Linux desktop** at the top for the selected environment and the next missing component. If it says **Install the Linux environment first**, follow **Where agents run** and finish local setup. If you usually connect to a remote server, the desktop still uses the phone's Linux tools.

Desktop packages can be a large download. Review free space in [Storage Analyzer](/docs/using-the-app/storage-analyzer/) and save work before starting. In local Termux, setup can upgrade existing packages too.

## 1. Install the display app

1. Under **Termux:X11 app**, tap **Download & install**.
2. Check the Android installation prompt. If Android asks for permission to install apps from AntiGem, review that request and return to the installer.
3. Return to **X11 Desktop**. Wait for **Installed** with a version number. **Update** downloads the compatible display app again when needed.

For manual downloads, choose **Open the download page**. The [AntiGem X11 release](https://github.com/antigem/termux-x11/releases/latest) provides `antigem-termux-x11-sharedUid.apk`. A different Termux:X11 build can be incompatible even if its icon looks the same.

## 2. Install the terminal command for Termux

In the built-in environment, find **termux-x11 command** and tap **Install antigem-termux-x11**. Wait for the package status to update. The companion command launches the display from Linux.

If Ubuntu is active, skip this step. AntiGem starts the display itself and shares it with Ubuntu. You still need the Android display app.

:::gallery
![The display app and terminal command are separate components.](/screens/b11-x11.webp "frame")

![Choose the desktop environment after the prerequisites above it.](/screens/b11-x11-more.webp "phone")
:::

## 3. Choose a desktop

1. Under **Desktop**, choose **XFCE** for a first setup or **LXQt** if you prefer that desktop.
2. Tap **Install XFCE** or **Install LXQt** and let the command finish. Check the output if a package fails to download.
3. Wait for **Ready**. The selected desktop and its supporting packages must be present before the start button becomes available.

To change desktops later, save open files and stop the active desktop first. Select and install the other desktop if necessary.

## 4. Start, reopen and stop

Under **Start the desktop**, tap **Start XFCE** or **Start LXQt**. Wait for the display and session to start. Termux:X11 should open. If you return to AntiGem while the desktop is still running, choose **Open desktop**.

To launch a graphical program from the terminal, use a tab in the same local environment. For example, with XFCE's file manager installed and the desktop running, try the following.

```bash
DISPLAY=:0 thunar
```

The application should appear on the X11 display. `DISPLAY=:0` tells the program which display to use. A remote SSH tab points to a different machine, so confirm the tab destination first.

To end the session, save every open desktop document. Return to **X11 Desktop → Stop desktop** and confirm. Stopping the display closes desktop applications.

## Optional desktop web browser

Under **Web Browser**, choose **Chromium** or **Firefox** and tap the corresponding install button. Check the source and package changes first. The Termux option uses `tur-repo`. The Ubuntu option uses the `xtradeb/apps` package archive. **Reinstall** is available for an installed browser.

For ordinary Android web previews or Browser MCP, you can use [AntiGem's built-in Browser](/docs/using-the-app/browser/) directly.

## Set up manually

Expand **Set up manually → Show**. The displayed commands follow your current environment and selected desktop. Use their copy buttons and run each step in the intended local shell. Read the output before continuing.

- In Termux, the matching terminal package has a name like `antigem-termux-x11-…-all.deb`. Install it from the folder containing that download. The `termux-x11-nightly` package is intended for a different display app.
- In Ubuntu, the app shows the desktop package command for that installation. Use **Start** on the X11 page afterward so AntiGem connects the display to Ubuntu.

## Troubleshooting

**Wrong build.** Check the Android display app's identity. If AntiGem offers **Uninstall Termux:X11**, save work and confirm that removing that companion won't disrupt another setup. Install AntiGem's matching APK. Keep your main AntiGem installation.

**Wrong package.** In **termux-x11 command**, install the named package or choose **Reinstall**. This repairs the Linux command. Check the Android app separately.

**Start is disabled.** Read the next missing component under **Linux desktop**. Finish any active installation. If the packages are already present but a library fails to load, stop the desktop and choose **Repair desktop packages**. For download errors, check storage and the [Termux mirror](/docs/using-the-app/terminal-settings/#change-a-package-mirror-or-update-linux).

**The desktop opens and immediately closes.** Return to the page and read the last lines of the start log. If you use Ubuntu, check root access and the active installation. If the session stops only under load, inspect **If the desktop closes by itself** and [Android child process restrictions](/docs/guides/keep-long-jobs-running/#when-android-stops-child-processes). Changing the process limit affects all apps on the connected device.

**It crashes while returning to a desktop.** If the crash mentions `BadParcelableException`, `ViewPager$SavedState` or a missing `CREATOR`, include the Termux:X11 companion version and Android version in your report. Check the companion release page for an update. Review the report for private information before sharing.

**A program cannot open the display.** Confirm **Running**, the chosen desktop, the terminal's host and `DISPLAY=:0`. If you restarted Ubuntu, stop and start the desktop from AntiGem so it can share the display again.
