---
title: "Set up the terminal"
sidebar: "Terminal"
description: "Choose where a shell opens, adjust input and gestures, and control what starts with the app."
updated: 3.0.0-beta.11
---

Open **Settings → Terminal**. The terminal runs commands on a particular machine. Check **Terminal connection** before installing anything. A new tab uses the current destination. Changing the default shell affects new tabs.

![Check where a new tab will open. Local and remote shell choices are separate.](/screens/b11-terminal-settings.webp "frame")

## Common changes

1. For a local tab while SSH is selected, open the sessions drawer and hold **+**. Choose the local Termux session where available.
2. If your keyboard duplicates letters, try **Keyboard & shortcuts → Character-Based Input**. For custom Esc, Tab or Ctrl combinations use **Extra keys and shortcuts**. Save the layout before leaving.
3. If the side swipe goes Back, adjust **Gestures** and use **Try opening the drawer**. The drawer starts at the edge marker.
4. Under **Startup commands**, check the host and each enabled command. Start with something harmless such as `pwd`. Disable an entry that starts unexpectedly on launch. A running command must be stopped separately.
5. Open **Sessions & history** to adjust scrollback. For a package download problem, use **Change package mirror** on local Termux. Read the error before replacing a package configuration file.

[Terminal walkthrough](../03-using-the-app/07-terminal.md) · [Detailed keyboard and session settings](../03-using-the-app/37-terminal-settings.md) · [Termux Support](./07-termux-support.md)

![Check the sample prompt to see font size and cursor changes.](/screens/b11-term-text.webp "frame")

<!-- release reference -->

## On the main page

**On this screen** Open terminal · Update Linux system

- **Change package mirror** — Choose a Termux download server on this phone or compare mirror speeds.
- **Default shell** — Applies to new tabs. If the shell is missing, the tab uses the system default and your choice stays saved.
- **Local shell** — Applies to new tabs. If the shell is missing, the tab uses the system default and your choice stays saved.
- **Server & SSH shell** — Applies to new tabs. If the shell is missing, the tab uses the system default and your choice stays saved.

## Gestures

**On this screen** Try opening the drawer

- **Drawer Swipe Area** — With gesture navigation, a swipe from the left edge is Back. Android lets an app keep only part of the edge (200dp) for itself: in that part, marked by a small line on the edge, the swipe always opens the sessions drawer.
- **Show drawer swipe hint** — Show the faint vertical bar on the left edge marking where the drawer swipe works

## Keyboard & shortcuts

- **Character-Based Input** — For keyboards that misbehave in the terminal (letters doubled or lost, autocorrect). On: the keyboard sends single key presses only, like Termux; its toolbar and clipboard are hidden, so paste with a long press. Off: the keyboard's clipboard works.

### Keyboard & shortcuts → Extra keys and shortcuts

The keys above the keyboard and the CTRL shortcuts for sessions: change, add or remove them (like Termux's extra-keys).

**On this screen** Delete · Add a key · Add row · Change the key · Copy as Termux settings · Delete row · Extra keys · Import from Termux… · Key or text · Label (optional) · Move down · Move left · Move right · Move up · New session · Next session · Open the sessions menu · Previous session · Rename session · Reset to default · Session shortcuts · Several keys in a row (macro) · Swipe up (optional) · Move key to row · Save shortcuts

## Linux integrations

Termux:API and the X11 desktop

### Linux integrations → Termux Support

Termux:API and the X11 desktop

### Linux integrations → Termux Support → Termux:API

**On this screen** AntiGem's Termux:API app · Get the app · Install termux-api · termux-api package · Companion app

- **Built-in** — AntiGem handles clipboard, toast, torch, vibration, text to speech, battery, volume and notifications. Other commands (location, camera, sensors, SMS, …) say they need AntiGem's Termux:API app.

### Linux integrations → Termux Support → X11 Desktop

**On this screen** Reinstall · Update · Remove the ADB override · termux-x11 command · Repair desktop packages · Stop desktop · Desktop · Download & install · Install the Linux environment first · Open desktop · Open the download page · Start the desktop · Termux:X11 app · Turn off the limit · Uninstall Termux:X11 · Web Browser

- **If the desktop closes by itself** — Android 12 and newer can stop child processes when many are running. A desktop starts several. Changing the limit affects every app on the connected device.
- **Set up manually** — Prefer the terminal? These are the same steps as commands.

## Sessions & history

**On this screen** Scrollback Buffer

- **Floating Session Pill** — The session name at the top right of the terminal, to switch and close sessions. Off: a plain terminal like Termux; swipe right from the left edge for the sessions drawer.

## Startup commands

**On this screen** Open terminal · Add command · Run on startup · Tab name (optional)

- **Command** — Enter one line as you would type it in Terminal. Use environment variables for secrets.
- **Start after (seconds)** — Measured from app startup. Enter 0 to open the tab immediately.
- **Managing commands** — Open Terminal to view output or stop a command with Ctrl+C. Switching a command off only affects future starts.
- **On a fresh start** — Each command’s delay starts when you open AntiGem. Enabled commands run in separate Terminal tabs. Returning to the app won’t run them again.

## Terminal connection

Use Terminal via SSH

**On this screen** Port · User · Host verification · Password · Save SSH Settings · SSH Host · Test SSH Connection · Use Terminal via SSH

## Text & cursor

**On this screen** Cursor Style · Font Size

- **Use app theme** — Use the app’s terminal colors. Turn off to use Termux’s own look (\~/.termux/colors.properties)
