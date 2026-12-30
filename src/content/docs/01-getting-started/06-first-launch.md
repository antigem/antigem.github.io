---
title: First launch and Linux setup
sidebar: First launch
description: Go from Welcome to a working environment. Choose permissions, tools and agents, or connect to a computer instead.
aliases: ["linux setup", "termux setup", "install linux", "first setup", "setup wizard", "stuck installing"]
---

On the welcome screen, use the language button in the top right if needed. Tap **Get started**. If AntiGem requires an update, [finish the update](./09-updating-and-uninstalling.md) first.

**Help AntiGem grow** asks whether to share usage statistics. **I agree** and **No thanks** both give access to the app. Declining attempts one empty request to count declines. You can change your choice in **Settings → Privacy & analytics**.

![The privacy choice comes before the five numbered setup steps.](/screens/b11-privacy.webp "frame")

![The language selector lists the built-in language and community downloads.](/screens/b11-choose-language.webp "phone")

## 1. Choose what to allow

Tap **Allow notifications**. If Android opens a Settings screen, switch on **All AntiGem Beta notifications**, then go back. The button at the bottom of setup changes to **Continue** once the notification permission is available.

:::gallery
![Notifications are marked Required. The other three choices are optional.](/screens/b11-allow.webp "frame")

![If Android opens the app's notification page, use the main switch.](/screens/b11-notification.webp "phone")
:::

- **Allow unrestricted battery use** can help replies continue while the screen is off. This can increase battery drain.
- **Files** is for access to shared phone storage. Grant it if you want to work with those folders. This is a powerful permission. You can start with the app's own projects and decide later.
- **Microphone** lets you dictate and record. You can wait until you need voice input.

![Android explains the scope of All files access. Leave it off if you only need the app's own folders.](/screens/b11-all-files.webp "phone")

## 2. Set up your Linux environment

Linux is where the terminal and coding tools run. You can work on this device without a separate Termux app. A phone running the tools can still send requests to an online model.

### Install on this device

1. Leave **Official Termux environment** selected. Check the architecture under **Other ways to install**.
2. Tap **Install**. The size on the button is the starter download. Allow extra space for unpacking, development tools, agents and projects.
3. Keep AntiGem open through **Download**, **Unpack files**, **Configure shell** and **Verify**. Use **Show output** or **Expand** when you need to see a failure.

:::gallery
![The recommended option installs a local command-line environment.](/screens/b11-linux.webp "frame")

![Download is the first of four starter installation steps.](/screens/b11-linux-progress.webp "phone")
:::

### Choose your tools

Start with the recommended selection if you have enough space. For a smaller setup, scroll to **Select core tools only**. Git lets you work with repositories, Zsh is the shell, ripgrep searches files, OpenSSH connects to other computers and zip tools handle archives. Locked boxes are required.

Python and Node.js run scripts and development servers. Clang and Make compile native code. Choose Go, Rust or Java when a project needs them. You can add packages from Terminal later.

:::gallery
![Change the package mirror here if the default source fails.](/screens/b11-choose-tools.webp "frame")

![Scroll to Additional tools to select only what you need.](/screens/b11-more-tools.webp "phone")
:::

Tap **Upgrade and install**. AntiGem updates existing packages, installs selected tools, checks them and sets up the shell. Keep the app open. **Show terminal** reveals the live installer. Closing that view leaves installation running.

:::gallery
![Watch the five tasks in the second installation stage.](/screens/b11-packages.webp "frame")

![Individual mirrors can fail while the installer finds one that works.](/screens/b11-packages-terminal.webp "frame")
:::

![The yellow line shows two percentages. The total was at 8% while the current package was at 86%.](/screens/b11-package-status.webp "phone")

Wait for **Linux environment installed**, then tap **Next: choose your agents**.

![All four checks have passed. Continue with Next, choose your agents.](/screens/b11-linux-ready.webp "frame")

### Recover after a slow or interrupted download

If you return to **Choose your tools**, you can resume from here. Look at the mirror selection and selected packages before starting again.

1. Tap **Change** next to **Package mirror**. Leave **All regions** selected to compare multiple sources or choose a region.
2. Tap **Test speed** and wait for the results. The list shows availability and sample speed. Choose a reachable server. The fastest sample can vary between networks.
3. Tap **Use for setup**. Check the chosen name and review the tool selection. The change applies when installation starts. AntiGem may reuse completed downloads.

:::gallery
![The mirror list ranks reachable servers after Test speed. Your results will vary.](/screens/b11-mirror-result.webp "frame")

![Confirm the selected server name on the tools screen before starting again.](/screens/b11-mirror-fast.webp "phone")
:::

### Other ways to install

- **From a ZIP file** imports a compatible Linux archive. Choose the ZIP without extracting it. Use this for a [previous environment backup](./08-moving-from-the-old-app.md). A ZIP of the app's source code won't work.
- **Ubuntu chroot** requires a rooted device and a compatible build. Review the [separate Ubuntu guide](../05-power-features/04-ubuntu-chroot.md) before giving root access.
- **Use a server or PC** skips this local download. Select [Server mode](../05-power-features/02-server-mode.md) or [Connect to PC](../05-power-features/03-connect-to-pc.md). After setup, complete the connection on the page that opens. Projects and credentials on that machine can differ from the phone.
- **Skip for now** leaves local tools unavailable. Type the displayed confirmation exactly if asked. Resume from Terminal or **Settings → Connections → Where agents run**. Selecting an agent alone won't install Linux.

:::gallery
![Expand Other ways to install for Ubuntu or an environment ZIP.](/screens/b11-linux-variants.webp "frame")

![Choose Use a server or PC when another machine will run the agents.](/screens/b11-use-remote.webp "frame")
:::

## 3. Choose your agents

Select at least one agent. If you're trying AntiGem for the first time, start with one you already have access to. [Compare the options](../02-agents/01-overview.md). Tap the button showing your selection.

Enabling an agent makes its controls available. It may still need a download, sign-in or model. You can change the selection later under **Settings → Agents → Manage agents**. Finish active work before applying a restart.

:::gallery
![The coding agents each have their own checkbox.](/screens/b11-pick-coders.webp "phone")

![On-device is for local chat. The button reflects how many agents you selected.](/screens/b11-pick-local.webp "phone")
:::

## 4. Make it yours

Tap a theme to preview it. Review **Show Gemmy** for a floating companion and **Terminal shortcut** for the extra launcher icon. The extra terminal icon opens a different view of the same installation. Tap **Continue**. Change colors later under **Settings → Appearance → Theme & colors**.

![Choose a theme, a companion and a separate terminal launcher.](/screens/b11-make-yours.webp "frame")

## 5. Protect your work

On **Protect your work**, tap **Start safety check**. Read each of the seven questions, choose an answer and use **Next question**. At the end choose **See results** and review anything you missed. A coding agent can run commands and change files on its host. Start with a practice folder and review requests before allowing changes. Tap **Continue** and check the summary on **You’re all set**. For local use tap **Start using AntiGem**. A remote selection takes you to connection setup.

:::gallery
![Start the safety check to review commands, private data and tools.](/screens/b11-safety.webp "frame")

![Review the local setup summary, then tap Start using AntiGem.](/screens/b11-setup-done.webp "frame")
:::

[Connect an agent and send your first message →](./07-first-chat.md)

## When installation stalls

| Last thing you see | Try this first |
| --- | --- |
| **Allow notifications** again | Open Android's app notification settings for AntiGem, enable the main switch and return. Work policies may restrict it. |
| **Finding package…** or download error | Check that GitHub opens from this network. Read the error under output. Retry after reconnecting or use **Change source** where offered. |
| **Unpack files** or **Configure shell** | Check internal storage. If importing a ZIP, confirm the archive and architecture. Keep your original backup untouched. |
| Checking mirrors with some marked **bad** | Let the installer finish testing alternatives. If none work, change **Package mirror** and retry. |
| **Upgrade Termux** or **Install selected packages** | Tap **Show terminal**. If counters are changing, let the download continue. Answer any package configuration question before closing the terminal view. Read the proposal before replacing a file you edited. |
| **Installation interrupted** or an exit code | Read the last error above the code. Fix storage, network or mirror access, then use **Retry**. Reopening the wizard can return to an earlier prerequisite. |
| Setup completed but chat is offline | Check the selected host, then open **Settings → About & help → Troubleshoot**. A working terminal only confirms shell access. The agent, account and selected model still need to work. |

If you need [help](../08-help/04-get-help.md), include the failed stage, architecture and last relevant error. Remove personal paths, codes, email addresses and keys first.
