---
title: Run a coding agent on a VPS
sidebar: Set up a VPS
description: Prepare a Linux server for the Android app, install the matching bridge and complete a first chat over SSH.
updated: 3.0.0-beta.11
---

A VPS is a Linux computer you rent or manage remotely. This walkthrough uses **SSH tunnel**, so the phone only needs to reach the server's SSH service. You can skip the build steps if the server already has a compatible Linux bridge. For an existing computer with AntiGem for PC, use [Connect to PC](/docs/power-features/connect-to-pc/).

## 1. Prepare the server account

Choose a Linux user with a home folder and access to the project. Avoid running agents as root. The bridge and its tools can use the files and permissions of that account.

You need a working SSH login from the phone's network. Ask the server administrator for the correct host, port, account and host key fingerprint. On a Debian or Ubuntu server you administer, the usual supporting packages are available with the following commands.

```bash title="Server administration"
sudo apt update
sudo apt install openssh-server tmux git curl ca-certificates
```

Check that SSH is running and allows the intended account. `tmux` keeps a session on the server when the phone disconnects. Sign in as the ordinary user who will run AntiGem for the remaining steps.

## 2. Put the matching bridge on the server

The **IDE Bridge** is a Linux program called `agy_ide_bridge`. It connects the Android app to the server's files and coding agents. A server needs a Linux executable built for **its** CPU. The Android APK cannot be used as that executable.

If someone else manages this server, give them the app version shown in **Settings → About & help → App information** and ask for the matching Linux bridge at `~/.antigem/agy_ide_bridge` under the SSH account.

### Build directly on the server

For a new installation of Android **3.0.0-beta.11**, the following example uses the [matching source tag](https://github.com/antigem/antigem/tree/v3.0.0-beta.11). Run it in a fresh directory with Git and a compatible Go toolchain. The [module for this tag](https://github.com/antigem/antigem/blob/v3.0.0-beta.11/agy_ide_bridge/go.mod) specifies Go 1.26.12.

```bash title="Linux server, as your AntiGem user"
git clone --depth 1 --branch v3.0.0-beta.11 https://github.com/antigem/antigem.git antigem-beta11
cd antigem-beta11/agy_ide_bridge
cp ../version.json pkg/buildinfo/version.json
CGO_ENABLED=0 GOOS=linux go build -trimpath -o agy_ide_bridge .
```

The copy step supplies version information that the Android build normally prepares. Building directly on Linux uses the server CPU by default. If the build stops, correct the error before installing.

For a fresh setup, place the executable in the default folder.

```bash title="Linux server, from the bridge source folder"
mkdir -p "$HOME/.antigem"
install -m 700 agy_ide_bridge "$HOME/.antigem/agy_ide_bridge"
"$HOME/.antigem/agy_ide_bridge" --help
```

You should see command-line help. Let the phone start the service so it uses the app's saved configuration. The app supplies the chosen ports at launch, which can differ from standalone defaults printed by `--help`.

### If you build on a separate computer

Check `uname -m` on the Linux server. In the same tagged source folder on your build machine, repeat the copy step above. For an x86_64 Linux server, add `GOARCH=amd64` to the Go command. For example, use the following in a POSIX shell.

```bash
CGO_ENABLED=0 GOOS=linux GOARCH=amd64 go build -trimpath -o agy_ide_bridge .
```

Transfer that file to the SSH account using your normal secure file transfer method. Place it at the same default path, set its executable permission and check `--help` on the server. If you choose a different location, supply its path in **Where agents run → Advanced paths → Bridge binary on the server**.

## 3. Connect Android

1. Open **Settings → Connections → Where agents run**. Under **Agents run on**, choose **SSH tunnel**.
2. Open **SSH access**. Enter the server's **SSH host**, **Port** and **User**. Use **Choose key file** with the private key and any required passphrase, or the password field if allowed.
3. Tap **Test SSH**. Check the user and server details, and verify **Host verification** against the fingerprint you obtained.
4. In **Addresses**, use `http://127.0.0.1:1236` for **IDE Bridge address** and `http://127.0.0.1:1237` for **AGY Hub address** with the beta.11 defaults.
5. Tap **Save Server & Security Settings**. Review the changed destination, confirm **Save** if asked and tap **Reopen Now**.
6. Check **Settings → Connections → Running on**, then **Where agents run → Server control**. Look for **Bridge running on the server**. Try **Addresses → Test Bridge** after SSH connects.

:::gallery
![Use the saved profile and security controls for the intended host.](/screens/b11-ssh-details.webp "frame")

![Port forwards shows the saved target. A different draft does not retarget it.](/screens/b11-ssh-forwards.webp "frame")
:::

## 4. Start one agent

Open **Settings → Agents → Manage agents** and make sure your chosen agent is enabled. Use its install and sign-in page on the server. The [agent setup table](/docs/power-features/server-mode/#install-the-agents-on-the-server) gives the exact path for each agent.

For example, choose **Codex → Account & CLI → Install Codex** if needed. Complete the account's code flow, or set up an API provider under **Codex → Providers**. Your phone's own login files stay in its local environment.

Select a small server project in a new chat and ask “Which folder are you working in? List its files without editing anything.” Verify the response in the server tab of **Files**. If the first response succeeds, you can add any other agents you need.

## 5. Disconnect and come back

If Wi-Fi drops, wait for the phone to reconnect to SSH. Check the active project, latest message and any pending approval before resubmitting a task. The server can keep working while the phone loses its connection. Tasks needing the phone's own tools may wait or fail until it reconnects.

To switch back to local work, save edits and choose **Where agents run → AntiGem environment**. Apply and reopen. If you want to stop the remote bridge, first check for active work and use **Server control → Stop** on the correct saved server.

## Common setup failures

- **Missing version.json during build** — From `agy_ide_bridge`, copy the tagged repository's root `version.json` to `pkg/buildinfo/version.json` before building.
- **Cannot execute binary file** — Check the architecture of the Linux machine that will run the executable. Rebuild for that host.
- **Permission denied** — Check that the intended SSH user owns the executable and has permission to run it. If the disk forbids execution, ask the administrator for an appropriate location.
- **SSH works but the bridge fails** — Check the file path, then **Server control → Server log → Refresh**. If it already runs, confirm that the app forwards the same ports.
- **Old bridge after an app update** — Save work and stop the old service. Prepare the new matching version and keep a working copy of the old program before replacing it. Restart from **Server control** and repeat the bridge check.

See [Server troubleshooting](/docs/power-features/server-mode/#troubleshooting) for key changes, proxy errors, port conflicts and agent-specific failures.
