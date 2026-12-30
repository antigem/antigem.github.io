---
title: "Frequently asked questions"
sidebar: "FAQ"
description: "Answers about cost, account choices, offline use, tools and what stays on each machine."
updated: 3.0.0-beta.11
---

## Cost and accounts

### Can I start without buying a subscription?

Installing AntiGem and accessing its menus doesn't buy a model plan. Check [OpenCode's available free models](../07-guides/03-use-free-models.md) or a compatible [On-device model](../05-power-features/22-on-device-models.md). Free options and limits can change. A provider may charge for a test request.

### I already pay for a chat plan. Why does the API say I have no quota?

A provider's web subscription and API billing can use separate accounts or budgets. Check whether the agent is using a subscription login or a provider key. Check the organization or project that issued the key before purchasing anything. [API setup](../02-agents/08-bring-your-own-models.md)

### Can I change agents in an existing conversation?

Start a new chat and select the new agent before sending. A conversation keeps its original agent. For continuity, summarize the task, choose the intended project and share only the context the next agent needs. A model or provider switch within an agent can also change which service receives history.

### Which agent should I try?

Use [the agent comparison](../02-agents/01-overview.md). Start with a provider you already have access to. You can enable more than one agent. Working in the same project from multiple sessions can create conflicting edits.

![A chat's reasoning effort and file access are separate choices.](/screens/b11-live-control.webp "phone")

## Privacy and safety

### Does running locally keep all my code on the phone?

An agent can run locally and send relevant prompts, files and tool results to a remote model. Check the selected provider and attached files. For offline conversation, choose a downloaded on-device model. App analytics is an independent [optional setting](../06-settings/18-privacy.md).

### Why does an agent ask for permission again?

One approval may apply to a single action, a turn, a session or a saved rule. Changes to the command, tool or project can prompt again. [Review the actual agent controls](../02-agents/09-permissions.md). A model's ability to reason does not grant access to tools.

### Can I share a screenshot for help?

Check for account names, notifications, private folders, login codes, QR codes, URLs, headers, message contents and attachment previews. Capture a sample project instead. Never share a backup, an account file or an API key.

## Phone and system

### Do I need root or a separate Termux installation?

Ordinary local setup uses AntiGem's built-in Termux environment. No root or separate Termux app is required. Ubuntu chroot is a separate rooted configuration. Companion apps are optional for specific integrations. [First launch](../01-getting-started/06-first-launch.md)

### How much storage will I need?

The APK and starter archive are only the first downloads. Recommended toolchains, agents, local models and build output can use far more space. Read the package totals in the setup terminal. Check [Storage Analyzer](../03-using-the-app/31-storage-analyzer.md) before adding a large model.

### Can I use AntiGem without Wi-Fi?

Existing files and local programs can work offline. An online provider still needs a connection. An [offline queue](../03-using-the-app/14-message-queue.md) saves a pending send. It doesn't generate a response. A downloaded local model can answer offline without coding tools.

### Will work continue if the app is closed?

A running service can continue some active tasks. Android may stop processes, and some features require a selected chat or the app to remain open. Check [background work](../03-using-the-app/11-background-and-notifications.md). PC and server jobs have their own lifetimes.

## Files and data

### Is my sidebar folder the same as my project?

A sidebar folder organizes conversations. A project is a working directory on the selected host. Moving a chat between sidebar folders doesn't move code. Changing the editor's folder doesn't redirect a running agent.

### Does editing my prompt restore the files?

An edit can change conversation history. Use a [restore point or Git](../07-guides/10-undo-what-an-agent-did.md) to inspect file changes. Checkpoint coverage depends on the project and retention settings.

### What should I do before changing phones or uninstalling?

Review [backup types](../05-power-features/12-backups.md). Keep copies outside app storage and confirm you can use them before removing the original. [Move to a new phone](../07-guides/11-move-to-a-new-phone.md).
