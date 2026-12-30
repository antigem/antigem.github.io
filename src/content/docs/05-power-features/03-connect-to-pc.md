---
title: Connect your phone to a PC
sidebar: Connect to PC
description: Pair AntiGem with a computer, continue its chats, find the right files and reconnect when SSH fails.
updated: 3.0.0-beta.11
aliases: ["pc", "connect pc", "pair pc", "pairing code"]
---

Use **Settings → Connections → Connect to PC** when [AntiGem for PC](/docs/other-apps/vscode-extension/) already runs the agents you want. The PC keeps the projects, agent accounts and chat history. Your phone connects to that workspace over SSH.

For a Linux host you manage yourself, see [Server mode](/docs/power-features/server-mode/). For a remote command line with your agents still on the phone, use [Terminal connection](/docs/using-the-app/terminal-settings/#connect-only-the-terminal-over-ssh).

## What the PC needs

- AntiGem running on the PC with at least one working agent. Start it from VS Code or the PC setup that provides **Connect phone**.
- The PC's SSH server running and reachable. This provides the connection after pairing. A computer can display a pairing code even when its SSH service is unavailable.
- Both devices on the same trusted Wi-Fi or accessible local network for pairing. Guest Wi-Fi can prevent devices from reaching one another.

Check [Prepare the computer](/docs/other-apps/vscode-extension/) if your PC doesn't have these yet. Save open edits and finish important local tasks before switching. AntiGem reopens and stops agents running on the phone when you switch to a PC.

## Pair for the first time

1. On the phone, open **Settings → Connections → Connect to PC**. Enable **Connect to PC**. This adds a computer button to the chat sidebar. You still choose which computer to use.
2. On the computer, open AntiGem's **Connect phone**. Keep that screen open while it shows the six-digit code.
3. On the phone, tap **Add a PC**. Choose the correct computer from the list. If it doesn't appear, use [manual entry](#enter-the-pairing-address-manually).
4. Check the computer name. Enter the **6-digit code shown on the PC** and tap **Pair**.
5. Wait for the code check and connection test. On Windows, look for an administrator prompt on the PC and review it before approving. When you see **Paired with** and the correct name, choose **Connect now**. **Later** saves the pairing without switching.
6. Review the switch confirmation. Tap **Reopen now**. When AntiGem returns, open **Settings → Connections** and check **Running on**. On the **Connect to PC** page, look for the computer's name and **Connected**.

Pair only with a computer you trust. Keep the code private. AntiGem uses a key for this phone, so the phone doesn't need your PC account password for this flow.

### Enter the pairing address manually

In **Add a PC**, tap **Not listed? Enter the address shown on the PC**. Enter exactly the hostname or address and pairing port shown on the computer, for example `192.168.1.10:1250`. Tap **Next**, then enter the current code.

Use the pairing address displayed by **Connect phone**. The SSH port and the agent bridge address serve other purposes. Manual entry can help when discovery is blocked, but it cannot bypass network isolation.

:::gallery
![The switch exposes Add a PC. This phone remains active until you connect.](/screens/b11-pc-start.webp "phone")

![Keep the code on your computer private and enter it on your own phone.](/screens/b11-pc-guide.webp "frame")
:::

## Check the connection before working

A paired computer can exist in the list while disconnected. Use these indicators to decide what to do next.

| Status | Meaning and next step |
| --- | --- |
| **Reachable** | The phone can reach the PC's SSH port. Tap **Connect** to use its workspace. |
| **In use · connected** | AntiGem is using this PC. Open a familiar chat or project to confirm. |
| **In use · not reachable** | The selected PC has lost contact. Reconnect before resending a message or retrying a file transfer. |
| **terminal on PC** | The PC has also allowed a shell from this phone. Check the current terminal tab before running commands. |

Try [Continue a PC chat on Android](/docs/guides/use-agents-on-your-pc/) to confirm that the correct chat and project are open.

## Use files and the terminal

**Files** has separate tabs for the PC and **Phone**. Open one, choose **Copy**, switch tabs, enter the destination and choose **Paste**. Verify the copied file before deleting the original. See [Copy between machines](/docs/using-the-app/moving-files/).

**Terminal** needs additional permission. If you intend to run commands from this phone, review **Allow terminal from phone** on the computer, then reconnect. When the PC allows a shell and SSH is connected, **Open terminal on PC** appears on the phone's **Connect to PC** page.

Without shell permission, new terminal tabs use the phone. The **Run** page can report that the PC doesn't allow the phone to run commands. A working chat alone doesn't establish shell access.

## Switch between the PC and this phone

Open the computer button in the chat sidebar.

- To switch to another paired PC, tap its name and confirm **Reopen now**.
- To return, choose **Use this phone**, **Use this phone (AntiGem)**, **Use this phone (Ubuntu chroot)** or **Use my server**, whichever matches your saved setup. Confirm **Reopen now**.
- To manage the list, choose **Manage PCs…**. On the **Connect to PC** page, the same list appears under **Paired computers**.

Returning to the phone restores your previous host settings. The PC's own agents can keep working there. Checking the chat history on one host doesn't move chats to another. While a PC is active, the saved **Where agents run** configuration is kept for your return.

## Rename, disconnect or revoke access

**Rename** in a computer's **⋮** menu changes its display name on this phone. Use distinct names for machines with similar names.

To hide the PC switcher, turn off **Connect to PC**. If the PC is active, confirm **Turn off & reopen**. This keeps the pairings for later.

To forget the computer, switch back first, then use **Paired computers → ⋮ → Remove**. To revoke the phone's access, also remove the phone in the computer's **Connect phone** screen. If the phone is lost, do the computer-side removal immediately.

## Troubleshooting

**The computer isn't listed.** Keep **Connect phone** open on the PC. Check both devices are on the same network, tap **Retry** and try manual entry. If that also fails, check local network isolation and whether the PC's firewall permits the intended local connection.

**The code expired or was refused.** Use the code currently displayed. A code can change after three wrong attempts or when you reopen the pairing screen. Tap **Try again**. If the computer sends an unexpected reply, update AntiGem on the PC and reopen pairing.

**Paired. SSH login failed.** The phone can already have the PC saved. Fix the PC's SSH service, host access or network first. Use **Retry SSH** in the pairing dialog, or choose **Later** and connect from the saved list. Repeating the code won't start a stopped SSH server.

**The PC's SSH host key changed.** Stop and verify the identity of the computer. If you know the PC or its SSH server was reinstalled and confirmed the change, pair the computer again. If the change is unexpected, ask its owner before proceeding.

**PC not reachable.** Wake the computer, start AntiGem there, check SSH and restore the network. Choose **Retry** or **Keep waiting**. If you need local work immediately, use the offered switch back to your saved setup. When reconnecting, reopen the original chat and check for the missing reply before sending it again.

**SSH works but no chat answers.** Check the PC's AntiGem session and agent account there. On the phone, open **Settings → About & help → Troubleshoot**. A successful connection to the computer can coexist with a stopped bridge, an unavailable agent or an expired provider login.

**My phone's chats disappeared.** Check **Running on**. Switch back to the original host, then clear any project, folder and agent filters in the sidebar.
