---
title: "Debug a failed request without losing work"
sidebar: "Debugging"
description: "Follow a message from the composer to the host, agent, model and tool. Learn which logs answer each question."
updated: 3.0.0-beta.11
aliases: ["debug", "debugging", "logs", "error log"]
---

Start with one small example you can explain. Note the time, selected host, agent and model, and exactly what you expected to happen. Change one thing at a time.

![The summary shows separate problems and warnings for agents that are enabled but missing. Use Run again after setup.](/screens/b11-troubleshoot.webp "frame")

## 1. Did the request leave the phone?

Check the composer. **Offline messages**, an upload chip, a paused queue, an approval and a running turn require different actions. Expand the queue and look for an unconfirmed send. Before retrying, open the original chat on its original host.

For a text-only comparison, start a **new** chat using the same agent and model. Ask “Reply with one short sentence. Do not use tools.” A real provider may count the request. If it works, compare attachments, permissions and context against the failing chat. Keep the original session intact.

![The status dot opens a list of agents. Check which are ready and which still need sign-in.](/screens/b11-status-all.webp "frame")

## 2. Can the app reach its host?

Open **Settings → About & help → Troubleshoot**. Let the checks finish. Expand the first warning or failure. **Run again** repeats the checks. **Cancel** stops them.

| Check | What it can establish | What to check next |
| --- | --- | --- |
| Setup and network | Host selection, local installation or network restrictions | Does the selected machine match the project? |
| IDE bridge | Can the app reach the program that starts agents and manages files? | Check the address, saved profile and version. |
| Antigravity hub | Can the bridge reach the Antigravity program? | Check **CLI & updates**, hub status and account. Other agents may still work. |
| Agent status | Is the program installed and responding? | Check sign-in, provider and model access separately. |
| Internet from the agents | Can the machine running the agent reach a service? | Compare that machine's connection, DNS and proxy with the phone's. |
| Processes | Are duplicate or stale programs shown? | Record which process and host the app identifies before stopping anything. |

Available sections vary by host and agent. **No problems** means the checks that ran passed. It cannot guarantee your key works for a particular model.

### Server logs

Open **Logs** in Troubleshoot. Look for the first error after the time of your request. A later disconnected message can be the consequence. On a saved remote profile, use **Connections → Where agents run → Server control → Server log** when available. Follow [connection recovery](./06-reconnect.md) for the specific finding.

### Restart server

Save open work first. Restart only the component the finding identifies. Restarting the bridge can interrupt multiple agents. If the issue is a provider quota or rejected key, restarting the phone won't change it. Review queued work before resuming.

## 3. Did a tool or a shell command fail?

Tap the tool count and expand the step. Inspect the requested command, working folder, output and final status. Use **Open full output** if only part is visible.

- **Ran command** with an amber exit code means the program ran and returned a non-zero status. For example, a search can return 1 when there are no matches.
- **non-zero** can include an earlier attempt even if the agent continued. **Failed** helps find tool errors and unresolved failures.
- **Permission denied** can come from agent policy, the operating system, a file's owner or a service account. Identify who denied it before changing access.
- **Command not found** belongs to the shell on the execution host. Compare the path and selected machine with a new terminal tab.

### Running agent programs

The running-command counter above the composer appears after a command has run for at least five seconds. Open it and inspect the elapsed time and foreground or background status. **Stop** can target that command where supported. Stopping the turn has a wider effect and a background command may survive it. Check **Runs** and Terminal for jobs started there.

## 4. Did the provider reject the request?

Separate the ability to list models from the ability to generate a reply. A successful model list proves only that discovery worked. Record the status code and endpoint type without copying keys or private URLs.

For example, a model list can succeed and a message can return **429**. Check the provider's retry time and billing or quota status. If a text-only message works and the same prompt with an image fails, check model capabilities before changing credentials. [Full API error table](../02-agents/10-provider-errors.md).

## 5. Crash reports

Open **Show details** and review the exception, time, recent screens and version. Filenames, device model and system version can be present. **Copy**, **Share** and **Restart app** have different effects. **Report on GitHub** can copy the full report and open a prefilled issue. Review the text before submitting. A long prefilled issue may be truncated.

If a repeated crash prevents normal startup, record the last action, whether the same file is involved and the installed version. Retain local data. Ask for help before uninstalling when there is no verified backup.

## What to send with a bug report

Use the [report template](./04-get-help.md). The Troubleshoot report masks several kinds of secrets but can include file paths, local addresses, filenames and logs. Read the whole copy. Share only the smallest excerpt needed to explain the failure.
