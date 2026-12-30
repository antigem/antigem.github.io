---
title: Prepare AntiGem on a PC for Android
sidebar: AntiGem for PC
description: Get the computer ready for Connect to PC and decide whether your phone needs terminal access.
updated: 3.0.0-beta.11
---

[AntiGem for PC](https://github.com/antigem/antigem_for_pc) lets an Android device work with agents, chats and project files that live on your computer. You only need this companion if you intend to use **Connect to PC**. For an independent Linux server, use [Server mode](/docs/power-features/server-mode/).

## Prepare the computer

1. Open AntiGem on your computer. If you're using VS Code, install the AntiGem extension through the project's [VS Code Marketplace listing](https://marketplace.visualstudio.com/items?itemName=santoshkurmi.antigem-vscode-extension) or [Open VSX listing](https://open-vsx.org/extension/santoshkurmi/antigem-vscode-extension). The PC project also documents its browser-based option.
2. Start AntiGem and open a project. Make sure at least one agent can answer a simple question on the computer before pairing the phone.
3. Make the computer's **SSH server** available to the intended user on your trusted local network. SSH provides the ongoing connection between the phone and PC. On a managed computer, ask its administrator about permitted access.
4. Connect the phone to the same network. Open **Connect phone** in AntiGem on the computer and keep the pairing code visible only to you.
5. On Android, open **Settings → Connections → Connect to PC → Add a PC**. Follow [Pair for the first time](/docs/power-features/connect-to-pc/#pair-for-the-first-time).

### Where to look for SSH

| Computer | What to check |
| --- | --- |
| Linux | The OpenSSH server package and its service, often called `ssh` or `sshd`, must be running. |
| macOS | Look for **Remote Login** under **Sharing** and check that the intended account is allowed. |
| Windows | Look for **OpenSSH Server** under **Optional features** and check that the OpenSSH SSH Server service is running. |

Use a trusted network and the PC's displayed pairing address. Pairing nearby devices does not require publishing the bridge on the internet.

## Decide what the phone can do

A connected chat works with the PC's project files under the PC agent's permissions. Review the operations a coding agent can perform before approving changes.

**Allow terminal from phone** is an additional PC permission. Grant it only if the phone should also open a shell or run commands through **Run**. Reconnect after a permission change, then check whether Android offers **Open terminal on PC**. Without that grant, the Terminal page can open local tabs while chats still use the computer.

## First connection checklist

- **PC missing** — Open **Connect phone**, choose **Retry** on Android and try **Not listed? Enter the address shown on the PC**. Avoid guest networks that isolate clients.
- **Paired but SSH failed** — The code step may already have succeeded. Fix the SSH service or local network route, then use **Retry SSH**.
- **Connected but no agent replies** — Keep AntiGem running on the PC. Confirm its own agent login and model first. On Android, check **Settings → Connections → Running on**.
- **Old phone still paired** — Remove its entry from **Connect phone** on the PC to revoke that phone's access.

Continue with [Use a PC conversation on Android](/docs/guides/use-agents-on-your-pc/). For a browser task, see [Which browser will an agent use?](/docs/other-apps/chrome-extension/).

![This is the phone side of pairing. Keep the code on the PC until the phone asks for it.](/screens/b11-pc-guide.webp "frame")
