---
title: Use Termux:API commands from AntiGem
sidebar: Termux:API
description: Install the shell commands, try the built-in handler and select the companion for additional Android features.
updated: 3.0.0-beta.11
---

Termux:API lets a local terminal command ask Android to do something, such as show a brief message or return battery information. It uses command-line programs inside AntiGem and a handler on the phone. This is separate from the provider API used to send a chat message.

Open **Settings → Terminal → Linux integrations → Termux Support → Termux:API**. Use the phone's built-in Termux environment for this guide.

## Check the command package

1. Look under **termux-api package**. If the Linux environment is missing, install it first through **Settings → Connections → Where agents run → AntiGem environment**.
2. If the command package says **Not installed**, tap **Install termux-api**. Wait for the installation output and check for **Installed**.
3. Choose **Built-in**. This uses AntiGem itself for supported actions.
4. Open a local **Terminal** tab and try the following commands one at a time.

```bash
termux-toast "Hello from AntiGem"
termux-battery-status
```

The first displays a brief Android message. The second prints battery information in the terminal. A command that displays a notification or a toast may return to the prompt without printing text.

If your Terminal normally uses SSH, open the sessions drawer and long-press **+** for a local **Termux** tab when available. A command on a server runs in that remote environment.

![Here the command package is installed and the built-in handler is active. The companion app is a separate choice.](/screens/b11-termux-api.webp "frame")

## Built-in commands

| Command | What it can do |
| --- | --- |
| `termux-toast` | Display a short on-screen message. |
| `termux-battery-status` | Return the phone's battery information. |
| `termux-clipboard-get` and `termux-clipboard-set` | Read or replace clipboard text. Keep secrets away from commands that print the clipboard. |
| `termux-vibrate` | Request vibration on supported hardware. |
| `termux-torch` | Switch a supported camera light on or off. |
| `termux-tts-speak` | Speak text using Android's text-to-speech service. |
| `termux-volume` | Set a supported audio stream's volume. |
| `termux-notification` and `termux-notification-remove` | Post or remove a notification by ID. |

To try a notification that you can remove, first make sure AntiGem has Android notification permission. Use a spare notification ID.

```bash
termux-notification --id 731 --title "Practice" --content "The task finished"
```

Look in the Android notification shade, then run the following to remove the sample.

```bash
termux-notification-remove 731
```

Hardware features vary by device. Your agent's tool permissions and the permissions Android grants an app are separate. Only run a script after checking which phone features and data it requests.

## Install the optional companion

If a command reports that its method isn't built into AntiGem, check whether you need the Android companion. Location, camera and sensor commands are examples that can require it.

1. Under **Companion app**, tap **Get the app**. This opens [AntiGem's Termux:API releases](https://github.com/antigem/termux-api/releases).
2. Choose the AntiGem companion APK for the installed release. Confirm the Android install prompt after checking the source. The release package expected by beta.11 is `ai.antigem.api`.
3. Return to **Termux:API** in AntiGem and let the status refresh. Check **Companion app → Installed**.
4. Choose **AntiGem's Termux:API app** as the handler. Check that **termux-api package** is also installed.
5. Repeat a harmless command such as `termux-battery-status` from the phone's local Termux tab. Review each Android permission request individually when using additional features.

The selected handler receives Termux:API calls, including common commands. If you remove the companion later, return to this page and select **Built-in** to restore supported local commands.

## Troubleshooting

**Command not found.** Check the terminal tab's destination. In local Termux, inspect **termux-api package** and install it if requested. The APK alone does not put commands in your shell. If package downloads fail, [change the Termux package mirror](/docs/using-the-app/terminal-settings/#change-a-package-mirror-or-update-linux).

**The command says the app isn't installed.** Confirm which handler is selected. Check the Android package on the **Companion app** card. A separate Termux installation can have its own similarly named companion. Choose **Built-in** if you only need supported commands.

**Access was denied.** Check Android permissions for the selected handler and whether the feature exists on the device. Try a simple toast before troubleshooting a hardware action. Some actions depend on the phone being unlocked or AntiGem being visible.

**The built-in notification is missing.** Check Android's notification permission and the **Termux API Notifications** channel for AntiGem. An in-chat notification setting does not control every Android channel.

**The page is missing in Ubuntu.** Termux commands belong to the built-in environment. Save work before changing **Where agents run**. See [Choose the right companion](/docs/other-apps/termux-companions/) for the available options.
