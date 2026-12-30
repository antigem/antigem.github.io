---
title: "Connections and where agents run"
sidebar: "Connections"
description: "Choose a host, tell a draft from a saved profile and recover a lost connection without moving project data."
updated: 3.0.0-beta.11
---

Open **Settings → Connections**. **Running on** identifies the machine you are using. The host provides the agent, project files and usually the terminal. Changing it can make the chat list look empty. Switch back to find work left on a different host.

![Running on shows the actual destination. This example has a working bridge even though the Antigravity hub is offline.](/screens/b11-connections.webp "frame")

## Choose a destination

| Goal | Route |
| --- | --- |
| Work locally without root | **Where agents run → AntiGem environment**. [Install Linux](../01-getting-started/06-first-launch.md) first. |
| Use the agents already on your computer | [Connect to PC](../05-power-features/03-connect-to-pc.md) from Connections. Have the computer ready for pairing. |
| Use your own Linux machine | [Server mode](../05-power-features/02-server-mode.md). Prepare the bridge and verify the remote identity before saving. |
| Run Ubuntu on a rooted phone | [Ubuntu chroot](../05-power-features/04-ubuntu-chroot.md). Review what mounts expose before starting. |
| Change only the shell | [Terminal connection](./06-terminal.md). A terminal-only SSH connection leaves chat on its previous host. |

![Choose the environment on the device that will run the agents.](/screens/b11-where-run.webp "frame")

## Apply changes and reconnect

1. Save open files and let active requests finish. Under **Where agents run** select or edit the profile. A loaded **Draft** is pending.
2. Test the intended SSH connection and compare any host fingerprint with a trusted value for that machine. Check the address, port and user before saving. Don't accept a changed fingerprint on guesswork.
3. Choose **Save Server & Security Settings**, review the destination, then **Save → Reopen Now** where offered. **Server control** operates on the saved destination while editing.
4. Reopen **Connections**, check **Running on** and open **Files**. Look for a known folder on the host. Use **Test Bridge** and **Test Hub** where offered. An Antigravity hub failure and a failed bridge affect different things.
5. If the PC owns the active connection, use its connection controls. To return to the phone, leave the PC connection and select the local environment. Reopen the original chat to review pending sends.

Git hosting is separate. Use [GitHub](../05-power-features/10-github.md) or [GitLab](../03-using-the-app/36-gitlab.md) to connect a repository account on the intended host.

![Keep Editing returns to the draft. Discard Changes leaves the original host selected.](/screens/b11-host-back.webp "phone")

<!-- release reference -->

## On the main page

**On this screen** Running on

## Connect to PC

**On this screen** Retry · Add a PC · Open terminal on PC

- **Connect to PC** — Use the agents running on your PC (AntiGem in VS Code) from this phone: the same chats on both.

## GitHub

**On this screen** Copy code & open GitHub · Install gh · Install GitHub CLI · Sign in with browser · Sign in with token · Token

- **Sign in to GitHub** — Sign in with your browser: GitHub shows a short code to confirm, then git, the terminal and your agents can use your repositories, private ones too.

### GitHub → Git identity

**On this screen** Save · Commit email · Commit name · Use private email · Commit identity · Set up git

- **Git** — Without this, git asks for a password (and fails) on private repositories and on push.

### GitHub → GitHub account

GitHub profile, scopes and CLI sign-out

**On this screen** Account · Sign out · Open profile

### GitHub → Repositories

Find, clone and open repositories

**On this screen** Search repositories

## GitLab

**On this screen** Copy code & open GitLab · Install GitLab CLI · Install glab · Sign in with browser · Sign in with token · Token

- **GitLab host** — Use gitlab.com, or enter your self-hosted GitLab domain (for example gitlab.example.com).
- **Sign in to GitLab** — Sign in with your browser: GitLab shows a short code to confirm, then git, the terminal and your agents can use your repositories, private ones too.

### GitLab → Git identity

**On this screen** Save · Commit email · Commit name · Use private email · Commit identity · Set up git

- **Git** — Without this, git asks for a password (and fails) on private repositories and on push.

### GitLab → GitLab account

GitLab profile, host and CLI sign-out

**On this screen** Account · Sign out · Open profile

### GitLab → Repositories

Find, clone and open repositories

**On this screen** Search repositories

## Where agents run

**On this screen** Ubuntu chroot · Get the chroot build · Install AntiGem's environment · Restore a backup… · Add or find Ubuntu · Agents run on · Save Server & Security Settings · Saved profiles

- **Save as profile** — Picking a profile switches to its mode. Profiles are saved only when you tap Save as profile, and only on this phone.

### Where agents run → Addresses

Bridge and hub addresses for the app

**On this screen** AGY Hub address · Bridge bind address · Bridge listens on · Hub listens on · IDE Bridge address · Ports on the server · Server addresses · Test Bridge · Test Hub

### Where agents run → Advanced paths

**On this screen** Claude Code · Codex · OpenCode · Reset server paths · AGY Hub binary on the server · Claude Code binary on the server · Codex binary on the server · OpenCode binary on the server · Advanced (server paths and ports) · AGY Hub (agy) · AGY Hub Binary Path · Bridge binary on the server · Bridge folder (in the server home) · Claude Code Binary Path · Codex Binary Path · IDE Bridge · IDE Bridge Binary Path · OpenCode Binary Path · Reset All to Defaults · Reset to defaults

- **Agent paths in AntiGem** — For advanced use only: leave them empty and the defaults (shown in grey) are used
- **Agent paths in the Ubuntu chroot** — For advanced use only: leave them empty and the defaults (shown in grey) are used

### Where agents run → Connection security

**On this screen** Copy · Secrets · Copy Header · Copy nginx rule · Generate · Header name · Header value (secret) · 12-Character Secret Token · New key · Randomize · Security Token (Header Obfuscation)

- **Phone tools key** — Protects this phone's tools: agents send it (X-Device-Id) when they use the AntiGem MCP servers (browser, terminal, Android, Jarvis and the others), and so do rish, android-su and browser plugins. Requests without it are refused. Make a new one if you think it leaked.
- **Proxy access header (second layer)** — Optional. The app adds this header to every request to the bridge and the hub. Make nginx / Apache / Caddy refuse requests without exactly this value, so strangers never reach the bridge or agy. Leave the value empty if your proxy does not check it.

### Where agents run → Port forwards

Map server ports to this phone over SSH

**On this screen** Add · Name (optional) · Phone port · Port forwards (server → this phone) · Server port

### Where agents run → SSH access

**On this screen** Port · User · Host verification · Choose key file · Key passphrase (if it has one) · Password (optional when a key is set) · Paste key · Private key (recommended) · SSH host · Test SSH

- **Forget host key** — The server's SSH key is pinned the first time you connect; a different key later is refused.
- **SSH access** — Used to install, start and stop the bridge, for the terminal and to let the server's agents use this phone's MCP tools.

### Where agents run → Server control

Start, restart, stop and server log

**On this screen** Restart · Start · Stop · Server control · Server log

### Where agents run → Ubuntu chroot

Status, mounts, shared folders, storage, packages and settings of the rooted Ubuntu

**On this screen** Check access and refresh

### Where agents run → Ubuntu chroot → Maintenance

**On this screen** About this phone · Delete this Ubuntu… · Forget (keep files) · Processes · Check access and refresh

- **Repair** — Sets up the network groups, the user (AntiGem's uid), DNS and the bridge again

### Where agents run → Ubuntu chroot → Network & isolation

**On this screen** DNS servers · Mount namespace · Save settings · Check access and refresh · /dev/shm size (MB)

- **Automatic DNS** — The phone's DNS servers at every start

### Where agents run → Ubuntu chroot → Packages & account

Packages, password and sudo

**On this screen** New password · Packages · Packages (space separated) · Set password · sudo: ask password · sudo: no password · Update & upgrade all · Check access and refresh

### Where agents run → Ubuntu chroot → Session

**On this screen** Start · Stop · Terminal · Restart bridge · Root shell · Check access and refresh

- **When AntiGem exits** — Exit from the menu or the notification (the Exit dialog can override it once). Swiping the app away keeps everything running.

### Where agents run → Ubuntu chroot → Storage & mounts

**On this screen** Add a folder · Clean apt cache · Mounts · Phone storage at /sdcard · Save settings · Storage · USB drives and SD cards (/storage) · Check access and refresh

- **Shared folders** — Folders of the phone (yours, or Android's own like /system) shown inside Ubuntu, with any drives mounted inside them. Inside Ubuntu they are the real folders: what is deleted there is deleted on the phone (choose read-only to prevent it). Deleting the Ubuntu install never touches them.
- **Read-only /sdcard** — Programs in the chroot cannot change or delete the phone's files

### Where agents run → Ubuntu chroot → Ubuntu backup & restore

**On this screen** Back up… · Clean image (to share) · Export a clean image… · Restore a backup… · Check access and refresh

- **Backup & restore** — One file with everything of this Ubuntu (owners and permissions kept). It never contains /sdcard, USB drives, /proc or the shared folders.
