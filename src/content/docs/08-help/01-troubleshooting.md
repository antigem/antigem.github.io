---
title: "What went wrong?"
sidebar: "Troubleshooting"
description: "Start with the symptom. Follow the shortest check that can tell you which part failed."
updated: 3.0.0-beta.11
aliases: ["troubleshoot", "troubleshooting", "help", "fix error", "crash"]
---

**If a reply stopped after an action, look at the result before retrying.** A command, file edit, push or paid request can succeed even when the reply never arrives. Save unsaved files. Avoid clearing data or reinstalling as a first step.

:::cards
- [Nothing connects](./06-reconnect.md) — Offline, connection refused, bridge errors or a sleeping PC.
- [One chat is stuck](../03-using-the-app/20-chat-troubleshooting.md) — Waiting, queued, interrupted or unconfirmed.
- [Login or API error](../02-agents/10-provider-errors.md) — 401, 403, 404, 429, missing model or stream timeout.
- [An action failed](./02-debugging.md) — Find the actual tool result, exit code and safe logs.
- [I lost work](./07-missing-work.md) — Missing chat, file, draft, notes or project.
- [I can't find a control](../06-settings/01-overview.md#why-is-the-setting-missing) — Wrong agent, model, host or prerequisite.
:::

## Installing

**Can't find the right file?** Expand **Assets** under the app release. Choose an APK. A mapping ZIP cannot run on Android. See [all filenames and the actual release screen](../01-getting-started/04-downloads.md).

**App not installed**, an unknown-source message and **Play Protect** are three different problems. Follow the [installer guide](../01-getting-started/05-installation.md) for the exact message. If an update is mandatory, use the same signed app and matching architecture. A downgrade can fail even when the original install succeeded.

![If this is the message you see, review Android's installer permission for the named source.](/screens/b11-apk-update.webp "phone")

## First setup

- **Continue doesn't work.** Check the Notifications row, turn it on in Android and return. Files, battery exemption and microphone are optional.
- **The download reached 100% but setup continues.** The starter archive comes first. After unpacking, AntiGem upgrades packages and installs selected tools. Tap **Show terminal**. If the number of downloaded bytes is increasing, let it run.
- **I see bad mirrors.** A failed mirror among many is normal if another one works. If all fail, change the source or network. See [setup recovery](../01-getting-started/06-first-launch.md#when-installation-stalls).
- **I skipped Linux.** Resume in Terminal or **Settings → Connections → Where agents run**. If you chose a computer, finish pairing. A local agent cannot start with just an entry in the agent picker.

## Agents

Check whether another agent on the **same host** can reply. If none can, start with [reconnection](./06-reconnect.md). If only one fails, try its own setup path.

| What you see | Go here |
| --- | --- |
| Antigravity waits for Google sign-in or shows a hub error | [Google account, hub and saved accounts](../02-agents/02-antigravity.md) |
| A cloud history appears before the agent is ready | [Cloud projects and wake-up](../02-agents/11-cloud-agents.md). Check for a pending approval before resending. |
| Claude returns to a blank browser or the callback never opens | [Claude Code](../02-agents/03-claude-code.md). Try the code flow from the same sign-in attempt. |
| Codex reports missing libssl.so.4 or libcrypto.so.4 | **Agents → Codex → Account & CLI → Refresh and update Codex and OpenSSL** on local Termux. [Codex setup](../02-agents/05-codex.md) |
| OpenCode starts but shows no model | [OpenCode providers](../02-agents/04-opencode.md). Check connected accounts, hidden models and the selected provider. |
| Offline model stays on loading | [On-device](../05-power-features/22-on-device-models.md). Check available memory and storage, runtime and complete model download. Try a smaller model or CPU when available. |
| Approvals keep appearing | [Review the approval scope](../02-agents/09-permissions.md). A one-time grant can be used up. Check the tool, command, path and current project. |
| Thinking is missing | [Check the model's controls](../02-agents/07-models-and-usage.md). An agent may label this Reasoning, Effort or Thinking. Some models have no adjustable level. |

## Linux and packages

Run these read-only checks in the terminal **on the intended machine**. A successful terminal session alone cannot confirm that a provider accepted the model request.

```sh
pwd
uname -m
df -h .
command -v git
command -v node
command -v python
```

- **Command not found** — A missing path from `command -v` can mean a tool isn't installed or the shell can't find it. Confirm the host and try a new tab. Installing a package on Android won't fix a command on a PC.
- **Unable to locate package** — In local Termux open **Settings → Terminal → Change package mirror**, test a reachable mirror and apply the refresh. Check the package spelling and availability for this environment. Ubuntu and remote distributions have their own package managers.
- **Cannot find module** — Check the module named in the first error. If only one project fails, open the folder with its package manifest and use that project's documented install method. A clean project backup can omit dependencies. Review scripts before running them.
- **No module named pip** — On local Termux check the `python-pip` package. Use `python -m pip --version` to see which Python it belongs to. A project virtual environment can have a different installation.
- **No space left on device** — Check the correct drive with [Storage Analyzer](../03-using-the-app/31-storage-analyzer.md). Files in the bin still use space. Check build folders, downloads and package caches before deleting projects.

## Background and battery

If a reply works while AntiGem is visible but stops when the screen locks, review **Settings → Battery & background**. Check Android's background data and battery restrictions. Use a short [wake lock](../06-settings/20-battery.md) for a specific task, then release it.

A terminal ending with **signal 9** can reflect memory pressure or Android child process limits. Stop unused work, try one small task in the foreground and note when it dies. A wake lock cannot fix an out-of-memory kill. See [long-running work](../07-guides/12-keep-long-jobs-running.md).

## Browser

**Connection refused on localhost** usually means nothing is listening at that address on the device opening the URL. Read the server's actual address and port, check the Run output, and check [where the site is running](../07-guides/06-test-your-site-in-the-browser.md).

For **Page Loading Stalled**, try Reload and read the diagnostic message. A tab cache reset is narrower than clearing browsing data. Clearing all browsing data can sign you out and close tabs. [Browser help](../03-using-the-app/08-browser.md).

## MCP servers and plugins

An installed plugin or slash command can be present even when an agent has no working tool connection. Check **Settings → Agents → your agent → MCP servers**, confirm the preset and read its status. Open a new chat after reloading. See [tool connection checks](../04-tools-and-extensions/03-add-your-own-mcp-server.md).

For an Android permission, confirm the correct system service is enabled and that the app still has access. Don't grant blanket permissions to repair a missing server.

## Slow phone, heat, memory

Stop a heavy task at its source. Check Run, terminal sessions, background downloads, local model generation, browser tabs and voice listening separately. A stopped chat turn can leave a background command running. Unload unused models, reduce visual effects and try a short request on its own. Avoid force-stopping the app during a package install or file copy.

## Crashes

When a crash screen appears, note what you tapped and read **Show details**. Review it before sharing. Reopen the app, check whether the previous operation finished and try a harmless reproduction with sample data. [Read a crash report](./02-debugging.md#5-crash-reports) or [send a useful bug report](./04-get-help.md).
