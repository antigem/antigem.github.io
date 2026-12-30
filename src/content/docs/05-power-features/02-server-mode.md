---
title: Connect to your own Linux server
sidebar: Server mode
description: Set up an SSH tunnel, confirm the server and agent are ready, forward a preview port and diagnose a lost connection.
updated: 3.0.0-beta.11
aliases: ["server mode", "remote server", "ssh", "port forwarding"]
---

In server mode, a Linux machine runs AntiGem's bridge, coding agents, projects and commands. Your phone displays the conversation and editor. This can help when a project needs tools or storage you already have on a server.

**Start with an SSH tunnel** if you have a Linux server and an SSH account. If AntiGem already runs on your computer and offers **Connect phone**, [pair that computer](/docs/power-features/connect-to-pc/) instead. For only a remote shell, use [Terminal connection](/docs/using-the-app/terminal-settings/#connect-only-the-terminal-over-ssh).

## What runs where

| Part | Purpose |
| --- | --- |
| **SSH** | Connects to the server account, starts and stops the bridge and carries terminal sessions and port forwards. |
| **IDE Bridge** | Runs on the server. Handles files, projects, Git and communication with coding agents. |
| **AGY Hub** | Provides the Antigravity connection when you use that agent. Other agents have their own processes. |
| **Provider and model** | The account or API that generates replies. A connected bridge can still have an agent with an expired login. |
| **Phone tools** | Functions such as the Android browser and Notes live on the phone. An enabled agent can use them through a working connection and the appropriate MCP setup. |

The server account can read and change its own files. Use a dedicated account with only the access needed for your work. Keep private keys, tokens, full connection details and screenshots of secrets out of chat and support reports.

## Prepare the server

You need a reachable SSH service, a regular Linux user, Git and a matching Linux build of `agy_ide_bridge`. Install `tmux` for sessions that can survive network interruptions. For a new server, follow [Prepare a VPS and install the bridge](/docs/guides/run-agents-on-a-vps/).

AntiGem expects the executable at `~/.antigem/agy_ide_bridge` by default. The `~` belongs to the server's SSH user. The Android app can start the existing bridge but does **not** upload that program for you.

## Set up an SSH tunnel

1. Finish active work and save edits. Open **Settings → Connections → Where agents run**. If you're using a paired PC, switch back to your saved setup first.
2. Under **Agents run on**, select **SSH tunnel**. The selection appears as **Draft** until you apply it.
3. Open **SSH access**. Enter **SSH host** (a domain or IP address), **Port** and **User**. Use the SSH port your server provides, often `22`.
4. Under **Private key (recommended)** use **Choose key file**, or **Paste key** if necessary. Enter **Key passphrase (if it has one)**. For a server allowing password sign-in, you can instead use the password field.
5. Check **Host verification**. The first connection records the server's host key. Compare its fingerprint with information from the server administrator through a trusted channel.
6. Tap **Test SSH**. A successful result includes the server system, login user and whether `tmux` is available. If the user or system is unexpected, cancel before applying anything.
7. Open **Addresses**. Keep the two loopback addresses below for the standard beta.11 ports. Use the same ports the services listen on at the server.
8. In **Advanced paths**, leave the server paths at their defaults unless you installed a program elsewhere. Check the bridge filename in particular.
9. Tap **Save Server & Security Settings**. If asked, review the old and new destinations and tap **Save**. Choose **Reopen Now** so the connection starts.

| Address field | Beta.11 SSH tunnel example |
| --- | --- |
| **IDE Bridge address** | `http://127.0.0.1:1236` |
| **AGY Hub address** | `http://127.0.0.1:1237` |

In this mode, the app forwards the phone's loopback ports to the server through SSH. The SSH host goes in **SSH access**. The addresses use `http://127.0.0.1` with two distinct ports. The tunnel carries that traffic. Do not use a public HTTP URL for these requests.

:::gallery
![The draft marks your proposed host. In use still marks the active environment.](/screens/b11-host-ssh.webp "frame")

![Review the SSH host, port, user and authentication for this machine.](/screens/b11-ssh-login.webp "frame")

![Check the addresses expected on the far end of the tunnel.](/screens/b11-ssh-addresses.webp "frame")
:::

## Confirm the connection

1. Return to **Settings → Connections** and check **Running on**. It should name the server. This is the first check if the phone's old chat list disappears.
2. Open **Where agents run → Server control**. Look for **Bridge running on the server**. If the bridge is stopped, tap **Start**. Use **Server log** if startup fails.
3. In **Addresses**, tap **Test Bridge**. In tunnel mode this test needs saved settings and a live SSH connection.
4. If using Antigravity, check **Test Hub** after its CLI and hub are running. A hub-specific failure can leave the bridge and other coding agents available.
5. Open **Files** and verify the host's home folder. In **Terminal**, open a fresh tab and use `pwd` to check the current folder.

**Server control** and **Port forwards** act on the **Saved target**, even if you're editing a different server. Review that label before tapping **Stop**, **Restart** or adding a forward. Restarting interrupts active replies.

## Install the agents on the server

After **Running on** shows the server, open **Settings → Agents → Manage agents**. Enable the coding agents you need. Save work before applying any requested restart.

| Agent | Open under Settings → Agents |
| --- | --- |
| [Antigravity](/docs/agents/antigravity/) | **Antigravity → CLI & updates → Install agy**, then **Google account**. |
| [Claude Code](/docs/agents/claude-code/) | **Claude Code → Account & CLI → Install Claude Code**, then select a sign-in method or **Providers**. |
| [Codex](/docs/agents/codex/) | **Codex → Account & CLI → Install Codex**, then use the sign-in code flow or configure **Providers**. |
| [OpenCode](/docs/agents/opencode/) | **OpenCode → OpenCode CLI → Install OpenCode**, then **Start OpenCode** when needed. Choose **Providers** to connect an account. |

If already installed, check the version and account before reinstalling. Remote accounts and API settings can differ from the phone's. A local provider address used by a server process must be reachable **from the server**.

Open a fresh chat and select a project on the server. Ask for a read-only list of that project's top-level files. Check the result against **Files** before asking for edits. Review the original chat if the network drops while the agent works.

## Port forwards

A forward lets Android Browser reach a server-side web preview at a phone-local address while SSH is connected.

1. Start the project's web server on the Linux machine. Suppose it reports `http://127.0.0.1:5173`.
2. Open **Settings → Connections → Where agents run → Port forwards**. Verify **Saved target**.
3. Enter `5173` in **Server port**. Leave **Phone port** blank to reuse it, or choose a free phone port such as `8517`.
4. Enter a recognizable **Name (optional)**, such as “Website preview,” then tap **Add**.
5. Wait for **Active**. Tap **Copy address** and paste it into **Browser**. With the example phone port, use `http://127.0.0.1:8517`.
6. Turn off the forward when you finish, or remove it and confirm. Stop the original web server separately.

The server port can be 1–65535 and the phone port 1024–65535. Avoid ports already used by AntiGem or another forward. **Waiting for SSH** means the tunnel isn't available yet. A forward marked **Active** still needs the original program listening on the server port.

## Save and switch profiles

In **Where agents run**, fill out the draft and tap **Save as profile**. Give it a distinct **Profile name**. Leave **Include SSH password and key** off unless you intend to store those credentials with the profile on this phone.

Tap a profile under **Saved profiles** to load it. Check the mode, paths and any credentials excluded from the saved copy. Then tap **Save Server & Security Settings** and reopen AntiGem. **Update** replaces an existing profile with the current form for the same mode. Deleting a profile leaves the server's project files in place.

For the built-in phone environment, select **AntiGem environment**, save and reopen. If you want to stop server work, do that deliberately before switching. A remote job can survive the phone disconnecting.

## Advanced paths and updates

Open **Where agents run → Advanced paths**. **Bridge folder (in the server home)** and **Bridge binary on the server** locate the host's program. The separate agent fields point to the commands the bridge launches.

| Program | Usual path under the SSH user |
| --- | --- |
| IDE Bridge | `~/.antigem/agy_ide_bridge` |
| AGY Hub | `~/.local/bin/agy` |
| Claude Code | `~/.local/bin/claude` |
| OpenCode | `~/.opencode/bin/opencode` |
| Codex | `~/.local/bin/codex` |

Follow the paths shown by your actual setup. To undo custom paths, use **Reset server paths** and apply the change. After updating the Android app, use the bridge from its matching source version. Stop active work, replace the executable on the server and restart the bridge. Agent updates are separate.

## Server mode through an HTTPS proxy

The **Server** choice is for a server whose bridge and hub already have reachable network addresses. It still uses **SSH access** for control, terminals and phone tools. Use this choice only when the server administrator has configured and checked the proxy, certificates and access restrictions.

1. In **Where agents run**, select **Server**. Complete **SSH access → Test SSH**.
2. In **Addresses**, enter the two HTTPS addresses provided by your administrator, such as `https://bridge.example.com` and `https://hub.example.com`.
3. Review **Ports on the server**. **Bridge listens on** and **Hub listens on** are the actual service ports behind the proxy. **Bridge bind address** can be `127.0.0.1` for a proxy running on the same machine.
4. If the proxy requires it, open **Connection security → Proxy access header (second layer)**. Enter the agreed **Header name** and **Header value (secret)**. The proxy must enforce that value on both services. Leave it empty if your proxy uses no such header.
5. Save, reopen and use **Test Bridge** and **Test Hub** as appropriate. The bridge needs WebSocket forwarding for live updates. The Antigravity hub needs HTTP/2 and gRPC support.

If **Send the bridge secret unencrypted?** appears for a public address, cancel. Use **SSH tunnel** or a properly configured HTTPS endpoint. Keep raw bridge and hub ports private.

## Connection security

- **12-Character Secret Token** is used when the app starts and contacts the bridge and hub. **Randomize** changes the draft. Save and restart with matching settings if you intentionally rotate it. Keep the value and **Copy Header** output private.
- **Phone tools key** protects access to this phone's tools. If exposed, choose **New key → Make new key**. Then edit and save each affected AntiGem MCP server under the relevant agent, and refresh its tools.
- **Generate** and **Copy nginx rule** belong to the optional proxy header configuration. Copied rules can contain the secret. Keep them out of issue reports.

## Troubleshooting

Check the first failing step. A successful SSH test establishes a login. The bridge, an individual agent and its model can each fail separately.

| Symptom | What to do |
| --- | --- |
| **Cannot find that host name** | Recheck **SSH host**, DNS and the phone's network. Use a hostname or address without a URL scheme. |
| **SSH connection timed out** or **refused** | Verify the SSH service is running on the stated port and reachable from this network. Restore the private network or VPN if required. |
| **SSH login failed** | Check the Linux account, authorized key and passphrase. **Choose key file** needs the private key belonging to this login. |
| **Host key changed** | Stop. Verify the new fingerprint independently with the server owner. Only after confirming an expected change, use **SSH access → Forget host key**, reconnect and verify again. |
| **The bridge is not on the server** | Check the signed-in user's home, exact executable path and Linux build. See [VPS setup](/docs/guides/run-agents-on-a-vps/). |
| **Bridge running but unreachable** | Look at **Server control → Server log**. In tunnel mode check the two loopback ports and conflicts on the phone. In proxy mode check the HTTPS addresses and proxy routing. |
| **The phone port could not open** | Remove a duplicate forward or choose a different unused phone port. Reconnect SSH and look for **Active**. |
| **The token is rejected** | Check you're reaching your own saved host and the bridge is using the current saved settings. Avoid repeated attempts during a temporary block. |
| **Files work but an agent fails** | Check that agent's CLI, account, provider, model and limits on the server. **Test Hub** is specific to Antigravity. |
| **Browser or Notes tools fail** | Confirm SSH has reconnected and the agent's MCP server uses the current phone tools key. Re-save affected entries after rotation. |

After changing networks, give the app time to reconnect. It retries a failed SSH connection with increasing delays up to 30 seconds. Reopen the original chat and check the last message and approvals before repeating a command. Use **Settings → About & help → Troubleshoot → Run again** for a fresh report. Review any sensitive paths, addresses or output before sharing.
