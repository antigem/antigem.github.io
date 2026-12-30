---
title: "Reconnect without moving or repeating a task"
sidebar: "Reconnect a host"
description: "Fix offline chat, bridge failures, SSH problems and stale sessions while preserving the original conversation."
updated: 3.0.0-beta.11
aliases: ["offline", "cannot connect", "cant connect", "connection refused", "server offline", "bridge", "reconnect", "disconnected", "connection lost", "restart server"]
---

A **bridge** connects the Android app to the computer or phone running the agent. A **provider** answers model requests. A working terminal can use another connection altogether.

## First, keep your place

1. Note the chat name, agent, project and selected host. Open **Settings → Connections** and read **Running on**.
2. Save edits. If a message is queued, pause automatic sending where available. Check the original transcript and Files before resending a request that may have started.
3. Open **Settings → About & help → Troubleshoot**. Use the first failure below. Keep the page visible while it checks.

:::gallery
![A stopped local server takes multiple agents offline. The status menu offers Start.](/screens/b11-offline-status.webp "frame")

![After reconnecting, a manual queue still waits for you to choose an item.](/screens/b11-after-restart.webp "frame")
:::

## This phone

| Finding | Recovery |
| --- | --- |
| **The Linux environment is not installed** | [Resume Linux setup](../01-getting-started/06-first-launch.md). If you intended to use a PC, reconnect it instead. |
| **The bridge address is not this phone** | Confirm the selected profile is for local work. In **Where agents run** review **Addresses**. The local bridge and hub use loopback, usually `127.0.0.1`. Do not apply local addresses to a remote profile by guesswork. |
| **The bridge program is missing** | Close and reopen AntiGem so it can copy its bundled bridge. If it persists, collect the version and error. Verify backups before replacing the installation. |
| **The bridge is not running** or **The bridge runs but does not answer** | Finish other work. Use **Restart server** if offered. Wait for startup and read the server log if it stops again. |
| **More than one bridge is running** or **The bridge has a different security token** | Restart the local server. If it persists after saving work, force-stop AntiGem from Android App Info and reopen. Avoid clearing storage. |
| **An older bridge is running** | Finish active jobs and restart the local server so the installed version can run. Check again. |
| **The bridge answers, but the chat shows it offline** | Return to chat and tap **Retry**. Check the live connection result. If needed restart the local server once and run the checks again. |

![On this local installation both services answer. The addresses and ports shown belong to this build.](/screens/b11-server-address.webp "frame")

If you intentionally stopped the local server for a backup, wait for the backup to finish. Tap the status dot by the project in chat. **Start** beside the affected agent can start the local server again. Check the result before resuming a queued message.

## Connected PC

- **Pairing code expired** — Keep the PC's **Connect phone** page open. Start a fresh pairing on the phone. Do not share the code.
- **PC no longer listed** — Wake the computer, open the extension and confirm both devices are on a network that allows them to see each other. Guest Wi-Fi can isolate clients.
- **Paired but SSH disconnected** — Check the PC's SSH service and pairing permissions. Use **Retry SSH** where offered. A successful pairing does not automatically permit a terminal.
- **Connected but files look different** — Confirm the computer and selected project. The phone tab in Files is still a phone folder. Check the terminal connection separately.

[Pair again or switch back to the phone](../05-power-features/03-connect-to-pc.md)

## Linux server

1. Confirm the server is running. Check the saved profile and **SSH access → Test SSH** if using the tunnel. A changed host key needs independent confirmation from the server owner.
2. Confirm the bridge is installed on the server. Check **Addresses → Test Bridge**. If you use Antigravity, try **Test Hub** separately. A successful SSH login alone does not start an absent bridge.
3. Check **Server control → Server log** for startup errors. A draft does not replace the saved destination until you apply it. Keep the previous working profile until the new one connects.
4. If the error mentions a provider hostname, check internet access on the server. A phone browser test can succeed while the server is offline. Review VPN and proxy rules before changing them.
5. If an access key was rotated, edit and save affected MCP connections on the correct host. A new key on the phone doesn't automatically fix a copied configuration elsewhere.

[Server setup and profiles](../05-power-features/02-server-mode.md)

## Only Antigravity is offline

Read the hub section. **agy is not installed** points to **Settings → Agents → Antigravity → CLI & updates**. If a terminal still has the program running, finish that session before restarting. A stale hub after an update may need a server restart. Read any **Stop and restart** confirmation carefully. Don't stop processes that belong to unrelated work.

A cloud agent can take time to wake. **Retry** on the original conversation reloads it. Check its approval state before submitting another follow-up.

## Confirm recovery

Run the check again. Open the original host, project and conversation. Check the latest reply and any output files. If the original send was never accepted, send once. If it was accepted, continue from its result. For a message that is still pending, use [the queue recovery guide](../03-using-the-app/14-message-queue.md).
