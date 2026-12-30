---
title: "Why an option may be unavailable"
sidebar: "Availability and limits"
description: "Check the device, active host, agent, model and account before assuming a feature is broken."
updated: 3.0.0-beta.11
---

This guide follows the **Android x86_64 build of 3.0.0-beta.11**. The controls shown in a different release, device or account can vary.

## Device and operating system

- Check [APK selection](../01-getting-started/04-downloads.md) before installing. Local Linux needs a compatible 64-bit Android environment.
- PDF text search needs Android 15 or later. Protected or unsupported documents and PDFs over 256 MB need an external reader.
- **Screenshot & ask** needs Android 11 or later, an unlocked phone and the Android Automation accessibility service. Protected windows can return a blank image. The ordinary Android Share action is an alternative for content you may share.
- Android can restrict background work, accessibility or installation. A managed device can have rules you cannot change. An emulator may have limited audio input, graphics, memory, biometrics or Google services.

![The Native Architecture row identifies the installed Android build.](/screens/b11-app-info.webp "frame")

## Host and workspace

The local Termux environment, rooted Ubuntu chroot, PC and remote server have different files, credentials and packages. **Backups** concerns local data. Use Ubuntu's own backup page for its environment and back up remote hosts there. Project checkpoints require supported Git workspaces. A terminal connected over SSH can use a different destination from the current chat.

## Agent, account and model

- Enable the agent, install it on the intended host and complete its account or provider setup. A sign-in alone doesn't guarantee access to a particular model.
- A model may support text but lack images, audio, reasoning choices, tool calls or a context length you need. A manual capability switch cannot add support to a provider.
- A preset or slash command can prepare instructions. Actual tools need a working connection and suitable permission.
- On-device chat runs a compatible downloaded model. It cannot edit a project or execute shell commands.
- [Cloud projects](../02-agents/11-cloud-agents.md) depend on account eligibility and repository access. The remote workspace is separate from a local folder.

[Search for a missing setting](../06-settings/01-overview.md#why-is-the-setting-missing) or [troubleshoot a concrete error](./01-troubleshooting.md).
