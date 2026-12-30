---
title: Open Terminal and run your first commands
sidebar: Terminal
description: Learn where commands run, switch sessions, type special keys, reach phone storage and recover a disconnected shell.
updated: 3.0.0-beta.11
aliases: ["run terminal", "open terminal", "command line", "shell", "terminal tabs"]
---

**Terminal** is a text interface to the computer running your commands. The program that reads them is called a **shell**. You can type commands yourself without sending a message to an AI provider.

Open **Terminal** from your navigation controls or **Settings → Terminal → Open terminal**. To start inside a project, use the **Terminal** button in **IDE → ☰ → Explorer**. In **IDE → Explorer**, use **⋮ → Terminal** beside a folder to start there. This is the editor’s folder menu.

## Start in the right place

1. Open **Settings → Terminal** and read **New tabs open in…**. A tab can use the phone's built-in Termux environment, Ubuntu, an SSH server or a connected PC with shell access.
2. If you skipped Linux setup and want to work on the phone, open **Terminal** and follow the install prompt. You can resume from **Settings → Connections → Where agents run** too.
3. Tap the terminal to show the keyboard. Wait for a prompt, the line where the shell accepts input. On many systems it ends in `$`. Type the command itself without the prompt.
4. Enter `pwd` and press Enter. The output is your current working folder. Then enter `ls` to list the names in that folder.

Every session keeps its own current folder. To see your home directory, type `cd ~` and then `pwd` on the next line. The `~` stands for your home on **that machine**.

### Practice navigating

These commands work in the phone's Termux shell. Enter one at a time and watch the result.

```bash
cd ~
mkdir -p antigem-practice
cd antigem-practice
pwd
ls -la
cd ..
```

This creates a folder called `antigem-practice` if it's missing. The second `cd` enters it, `pwd` prints the path, `ls -la` includes hidden entries and `cd ..` returns to the parent folder. Find the new folder under your home in [Files](/docs/using-the-app/files-and-notes/).

Use quotes around a name containing spaces, such as `cd "My Project"`. If a path fails, use **Files → ⋮ → Copy path** on the folder and confirm it's on the machine where you opened the tab.

![The prompt changes after cd. Check the full path with pwd and use ls to read the filenames.](/screens/b11-terminal-project.webp "phone")

On a fresh installation with Android gesture navigation, start the drawer swipe near the upper left edge just below the status bar. A swipe farther down can trigger Android Back instead. Change **Settings → Terminal → Gestures** to move the drawer area.

## Sessions

A session is one terminal tab. You can leave a server running in one tab while you work in another.

1. Swipe right from the short mark on the **left edge** of the terminal. The sessions drawer opens.
2. Tap **+** for a new session. Tap a session name to switch.
3. Tap its **Rename** icon, type a useful name like `Web server` and confirm **Rename**.
4. Tap the drawer's **Keyboard** icon to show or hide the keyboard.
5. Tap outside the drawer to return to the terminal.

If enabled, the **Floating Session Pill** shows the active session name. Tap the name for **Switch Tab** and **New Session**. Move the pill aside if it covers output. **×** on the floating control leaves the Terminal view. **×** beside an individual session in its menu closes that session.

The default shortcuts work with the extra **CTRL** key or a physical keyboard.

| Shortcut | Action |
| --- | --- |
| **Ctrl+T** | New session |
| **Ctrl+1** | Previous session |
| **Ctrl+2** | Next session |

Customize them or assign **Rename session** and **Open the sessions menu** in [Terminal settings](/docs/using-the-app/terminal-settings/).

![Swipe from the left edge just below the status bar. The plus at the bottom starts another session.](/screens/b11-terminal-drawer.webp "frame")

### Open a phone tab alongside SSH

If **+** normally opens SSH or a server, long-press it for a local tab marked **Termux**. The same shortcut works on **New Session** in the floating menu. The local environment must already be installed. Tap **+** normally for another remote tab. These choices leave the agent connection alone.

When your default environment is Termux, long-press **+** to force a Bash session. This is useful when your usual shell exits immediately.

### Stop a program without losing the output

1. Select its tab. Tap **CTRL**, then type `c`. Many foreground programs stop and return to a prompt.
2. Read or copy the output before closing the session. If the program has its own quit instruction, follow it.
3. Type `exit` at a shell prompt to finish the shell. Press Enter on an ended session to close it, or use its **Close session** icon.

**Close all sessions** stops processes across terminal tabs after confirmation. Check for unsaved work first. For a program started from the [Run page](/docs/using-the-app/run/), open **Runs → Stop**. A command started by an agent has its own activity controls in chat.

## Typing

The extra rows above the keyboard give you keys found on a computer keyboard.

- **↹** sends Tab. Many shells complete a partially typed file or command name.
- **↑** and **↓** step through previous commands in many shells. **←** and **→** move within the input line. Hold an arrow to repeat it.
- **HOME** and **END** jump along the line. **PGUP** and **PGDN** send page keys to the active program. **ESC** leaves modes in programs that support it.
- Tap **CTRL** or **ALT** once to apply it to the next key. Long-press to lock it and tap again to release. If typing suddenly sends shortcuts, check whether a modifier is still highlighted.
- A custom key can have a small second label. Swipe up on the key to send that alternate.

### Use a normal text field, clipboard or dictation

Swipe the extra-key rows sideways. A regular input field appears for your keyboard's suggestions, clipboard or voice typing. Type a single line such as `pwd`. Press Enter once to put the text into the shell line. Check the command. Press Enter again with the box empty to submit it. Swipe back for the extra keys.

Long-press terminal text and drag the selection handles to **Copy** it. Use **Paste** to insert clipboard text. Review commands before pasting, especially text with line breaks that could run more than one command.

![Swipe the extra keys sideways for a standard text entry field.](/screens/b11-terminal-entry.webp "phone")

### Read output with TalkBack

Focus the terminal and use the TalkBack actions **Open terminal sessions** or **Read terminal output**. The latter opens selectable output. Reopen it to see newer lines. To change text size, pinch in or out in Terminal, or use **Settings → Terminal → Text & cursor**.

## Packages

In AntiGem's built-in Termux environment, `pkg` manages software. Use the commands you need in a **local Termux** tab. Ubuntu and other remote operating systems have their own package tools.

| Command | Purpose |
| --- | --- |
| `pkg update` | Refresh the list of available packages. |
| `pkg search python` | Find matching packages. |
| `pkg install python` | Install Python after reviewing the package prompt. |
| `python3 --version` | Check which Python the current shell can run. |

When asked which version of a configuration file to keep, read the prompt. Enter accepts the displayed default. See [Change a mirror or update Linux](/docs/using-the-app/terminal-settings/#change-a-package-mirror-or-update-linux) for slow or failing downloads.

To install a coding agent, use its page in **Settings → Agents**. The app sets up the agent's integration with the rest of AntiGem.

## Phone storage

From the phone's Termux tab, run `termux-setup-storage` to create shortcuts to shared storage. If Android requests storage access, allow it only if desired. Return to the terminal and run the command again after granting access.

- `~/storage/shared` points to the phone's main shared storage.
- `~/storage/downloads` and `~/storage/documents` point to Download and Documents.
- `~/storage/dcim`, `pictures`, `music`, `movies` and `podcasts` under `~/storage` point to the matching media folders. Supported Android versions can also provide `~/storage/audiobooks`.
- Names such as `external-0` and `media-0` refer to app-specific folders on accessible drives.

These are links to live files. Deleting through a link can remove the original. Shell deletion bypasses the [Recycle bin](/docs/using-the-app/recycle-bin/). To open a single file without browsing shared storage from the shell, [share it to AntiGem](/docs/using-the-app/moving-files/).

## SSH terminals and reconnection

**Settings → Terminal → Terminal connection** shows how tabs connect. Follow [Connect only the terminal over SSH](/docs/using-the-app/terminal-settings/#connect-only-the-terminal-over-ssh) to keep local agents and open a remote shell. Use [Connect to PC](/docs/power-features/connect-to-pc/) or [Server mode](/docs/power-features/server-mode/) to move agent work too.

If the remote machine has `tmux`, a program that keeps shell sessions on the host, some tabs can survive a dropped connection. Reconnect to the original machine, reopen Terminal, let **Restoring active terminal sessions…** finish and check the drawer. Inspect any surviving session before starting a second copy of the same process.

## Troubleshoot terminal problems

**No keyboard or letters repeat.** Tap the terminal or the drawer's **Keyboard** button. Try the sideways input field. Under **Settings → Terminal → Keyboard & shortcuts**, enable **Character-Based Input** for dropped or repeated keys. Turn it off if you need the keyboard clipboard.

**My left swipe goes Back.** Start at the faint left-edge line. Change **Settings → Terminal → Gestures → Drawer Swipe Area** or turn on **Show drawer swipe hint**.

**Command not found.** Check the destination and spelling. A package installed on the phone is unavailable in a remote tab until installed on that machine. Open a new tab after installing a different shell.

**SSH not connected.** Check the host and port, verify the account and make sure the SSH server is reachable from your current network. For a managed connection, reconnect in **Settings → Connections**. A paired PC can allow chat while denying shell access.

**A program stopped when I left the app.** Check [background and notifications](/docs/using-the-app/background-and-notifications/). For a local job, `termux-wake-lock` can keep the CPU awake. Release it with `termux-wake-unlock` when done. Wake locks use battery and cannot prevent every Android process or network interruption.
