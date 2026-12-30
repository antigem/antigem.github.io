---
title: Customize Terminal and connect over SSH
sidebar: Terminal setup and SSH
description: Choose a shell, customize shortcuts, start commands automatically, fix package downloads and reconnect remote sessions.
updated: 3.0.0-beta.11
---

Open **Settings → Terminal**. Read the destination beside **New tabs open in…** before making changes. To practice session gestures and keyboard controls first, see [Use Terminal](/docs/using-the-app/terminal/).

## Choose a default shell

A shell interprets what you type. Under **Default shell**, choose which one new tabs should start.

- **Local shell** applies to the phone's Termux and Ubuntu tabs.
- **Server & SSH shell** applies to remote servers, SSH and connected PCs with terminal access.

Choose **System default**, **Bash**, **Zsh**, **Fish** or **Nushell (nu)**. The choice saves immediately. Open a new tab to use it.

If a selected shell isn't installed on the target machine, AntiGem keeps your preference and opens the system default. Install the shell there and try another new tab. Restored tmux windows and existing sessions keep their earlier shell. Startup commands have separate behavior.

## Connect only the terminal over SSH

SSH gives you a command prompt on another machine. Use this option when you want the agents to keep working locally while you use a separate server shell.

1. Verify that an SSH server is running on the intended machine. Get its hostname, port and username from its owner. Check its expected host key fingerprint through a trusted channel.
2. In **Settings → Terminal → Terminal connection**, turn on **Use Terminal via SSH**.
3. Enter **SSH Host**, **Port**, **User** and the login details in **Password** as appropriate. Keep credentials out of chat and screenshots.
4. Review **Host verification**. The first connection can save a fingerprint for that host and port. Verify that you're connecting to the expected server.
5. Tap **Test SSH Connection**. If the identity or connection is wrong, stop and check the information with the host owner.
6. After a successful test, choose **Save SSH Settings**. Open **Terminal** and start a **new** session. Check the working directory with `pwd`.
7. To return future tabs to the local environment, turn off **Use Terminal via SSH**. To keep both open, long-press **+** in the sessions drawer for a local Termux tab when supported.

### When SSH settings are unavailable

- A server connection or connected PC can manage the SSH destination. Use **Settings → Connections** to change that login.
- A PC without shell permission can still handle agent work. New terminal tabs use the phone in that case. Review the PC's permission settings before reconnecting if you need its shell.
- If you see **The saved connection changed**, cancel the stale edits, reopen the page and review the latest login before saving.
- If a host key changes unexpectedly, verify the new fingerprint and server identity before reconnecting. A different machine may have taken the old address.

For agent access to remote files and tools, see [Connect to PC](/docs/power-features/connect-to-pc/) and [Server mode](/docs/power-features/server-mode/).

:::gallery
![Check which machine will receive a new terminal tab.](/screens/b11-terminal-connection.webp "phone")

![Review Host verification before using Test SSH Connection or saving a new destination.](/screens/b11-term-ssh-extra.webp "phone")
:::

## Add a key or a macro

Open **Settings → Terminal → Keyboard & shortcuts → Extra keys and shortcuts**. The sample lets you try keys without sending text to a live terminal.

1. Select a row by tapping its handle. Choose **Add a key**. Use **Add row** to begin another row instead.
2. In **Key or text**, enter `ls -la`. Under **Label (optional)**, type `List`.
3. In **Swipe up (optional)**, enter `pwd`. Tap **Save**.
4. Try the sample key and its alternate. In a live terminal at an empty prompt, tap **List** to type `ls -la`. Review the command before pressing Enter. On the next empty prompt, swipe up on **List** to type `pwd`.

You can select named keys from the editor instead of typing them. **DRAWER** opens the sessions drawer, **KEYBOARD** toggles the keyboard and **PASTE** inserts the clipboard contents. Choose a key and tap **Change the key** to edit it.

**Several keys in a row (macro)** sends a sequence. For example, `HOME SHIFT END` sends Home followed by Shift+End. The active program decides how to interpret those keys. A macro containing `ENTER` can submit a command immediately. Avoid putting credentials in key text or macros.

### Move, delete or restore keys

Select a key and use **Move left**, **Move right** or **Move key to row**. Select a row handle for **Move up**, **Move down** or **Delete row**. You can also hold and drag a key or row one position at a time. Leave at least one key.

**Copy as Termux settings** copies compatible properties to the clipboard. To bring keys over, tap **Import from Termux…**, paste the `extra-keys` line or relevant lines of `termux.properties` and choose **Import**. The imported layout replaces the key rows when supplied, and updates the listed shortcuts. Back up the old layout first.

**Reset to default** restores the original keys and shortcuts. If another window changed the layout, **Reload saved keys** discards your pending changes and reloads the saved layout.

### Change Ctrl shortcuts

Under **Session shortcuts**, enter one character beside **New session**, **Next session**, **Previous session**, **Rename session** or **Open the sessions menu**. Clear a field to disable that assignment. Tap **Save shortcuts**.

Defaults are **Ctrl+T** for new, **Ctrl+1** for previous and **Ctrl+2** for next. Each assignment intercepts that combination before a program can use it. If an editor's shortcut stops working, clear the matching assignment. Resolve duplicate assignments and save or cancel pending shortcut changes before importing a layout.

:::gallery
![Use the preview to try keys without sending anything.](/screens/b11-term-keys.webp "frame")

![Set the shortcut or extra key on its own page.](/screens/b11-term-extra.webp "frame")
:::

## Adjust text, history and gestures

- **Text & cursor** — Use the sample to set **Font Size** and **Cursor Style**. Choose a block, underline or bar. **Use app theme** follows AntiGem's terminal colors. Turn it off for Termux colors from `~/.termux/colors.properties`. For the typeface, open **Settings → Appearance → Custom fonts**.
- **Sessions & history** — **Floating Session Pill** shows the session switcher in Terminal. **Scrollback Buffer** controls how many output lines each terminal retains. Larger values use more memory. **Unlimited** keeps up to 100,000 lines in this version. Save an important log separately.
- **Gestures** — Set **Drawer Swipe Area** to the top, middle or bottom of the left edge. Use **Show drawer swipe hint** to mark that area. **Try opening the drawer** lets you practice without changing live sessions.
- **Keyboard & shortcuts** — **Character-Based Input** helps when an Android keyboard doubles or drops letters. With it enabled, use long-press Paste or the sideways text box to access clipboard text.

For a separate launcher entry, open **Settings → Home screen → Terminal icon**. Enable **Separate Terminal App Icon** and choose **Launcher Icon & Name Style**. **AntiTerm** and **Termux** both open AntiGem's terminal.

:::gallery
![Use Try opening the drawer to test the selected swipe area.](/screens/b11-term-gestures.webp "frame")

![Scrollback Buffer controls how much output you can revisit.](/screens/b11-term-history.webp "frame")
:::

## Start a command when AntiGem launches

Try a non-destructive command first so you can see where and when it runs.

1. Choose **Settings → Terminal → Startup commands → Add command**. Check the destination. It follows the current terminal connection, including SSH.
2. Set **Command** to `pwd` and **Tab name (optional)** to `Working folder`. Use a single line. The form accepts up to 4,096 characters.
3. Set **Start after (seconds)**. The default is 3. Use 0 for an immediate tab.
4. Leave **Run on startup** on and tap **Save**.
5. On the next fresh app launch, open **Terminal** and find the named tab. Check the printed folder. Returning to an already running app doesn't launch another copy.

Each enabled command gets its own interactive tab. Delays all count from launch. With delays of 3 and 10 seconds, the second tab is due 10 seconds after the app starts. It doesn't wait for the first command to finish.

Use **Edit** to change a command or **Delete** to remove it from future starts. To stop the current job, switch to its tab and use **Ctrl+C**. If an SSH startup tab survives in tmux, AntiGem reconnects without resending the command. Close that tab after finishing work if the command should run again on the next fresh launch.

**Startup command skipped** means the terminal wasn't ready. Check the active connection, open a tab manually, resolve any login or shell error, then review the delay. If **Save** stays disabled, check for duplicate commands, line breaks and invalid delay values.

## Change a package mirror or update Linux

These controls apply to the built-in Termux environment on this phone. They affect downloads for its package manager. Initial environment downloads, GitHub releases, remote hosts and Ubuntu have separate sources.

1. In **Settings → Terminal → Change package mirror**, check **Current source**.
2. Pick a region and **Automatic** to rotate within it, or select one specific server.
3. Optional **Test speed** checks the listed HTTPS mirrors and samples up to three reachable servers. It can use up to 768 KiB plus connection overhead. Tap **Stop** to cancel. Choose the result yourself.
4. Tap **Apply & refresh**. To return to worldwide rotation, select **All regions → Automatic** and apply again.
5. For a system package update, choose **Settings → Terminal → Update Linux system → Update**. Read the terminal output and respond to any configuration prompt. Avoid starting another package operation during the update.

With TalkBack, choose **Read terminal output** to open a selectable copy and reopen it for newer lines. If the connection fails, check storage and internet access, try another mirror and retry the update. **Another package operation is running** means you should let that operation finish first.

## Add phone and desktop integration

Under **Settings → Terminal → Linux integrations**, open **Termux Support** for [Termux:API](/docs/power-features/termux-api/) and [X11 Desktop](/docs/power-features/x11-desktop/). In Ubuntu, X11 Desktop is directly under **Linux integrations**. These integrations run on the phone even when an agent is connected elsewhere.

![Add command sets up future launches. Inspect the destination before enabling it.](/screens/b11-term-startup.webp "phone")
