---
title: "Ask for help or report a bug"
sidebar: "Get help"
description: "Give someone enough information to reproduce the problem while keeping your account and project private."
updated: 3.0.0-beta.11
---

For a usage question, ask in the [AntiGem community](https://discord.gg/pJvvTDTc6G). For a reproducible defect, search [GitHub issues](https://github.com/antigem/antigem/issues) for the exact error first. A public issue and its attachments can be read by other people.

## Report a bug

1. Open **Settings → About & help → App information**. Copy the version, channel, architecture and Android version. If the issue is remote, include the bridge version and kind of host.
2. Record the screen, action and result. If a safe sample reproduces the issue, use it. Avoid repeating a paid request, upload or destructive operation solely for a report.
3. Run **Settings → About & help → Troubleshoot** and open the first warning. Note the time of the failure. If the problem affects only one agent or provider, say which one. Omit the account identity.
4. Choose **Share** only after deciding what you intend to send. Inspect the report privately. Mask local addresses, private URLs, filenames, email, messages, keys and login or pairing codes. Remove irrelevant sections. Never attach the original backup or authentication files.
5. Paste the short version below into your report. For an app crash, review **Crash report → Show details** before using any copy or GitHub option.

```text
Short title
AntiGem version and channel
Android version and architecture
Agent and model, if relevant
Host (phone / Ubuntu / PC / server)
Screen and exact steps
Expected result
What happened instead
First error and approximate time
What still works
What I tried and what changed
```

![Check the version and variant in App information. Include only relevant fields when reporting a problem.](/screens/b11-app-info.webp "frame")

## Example

> On Android 15, beta.11 x86_64, I can open Files on this phone and send a text-only prompt in Codex. In a new chat I choose the same model and add one sample image. The upload finishes, then the provider returns HTTP 400. Removing the image lets the message send. The model picker lists image input.

If you've already published a secret, remove it from the report and revoke or rotate it at the issuing service. Editing a public message alone cannot ensure nobody copied it.

## Suggest a feature

Describe the task, where you expected to find it, the device or connection you use and the outcome you want. A short example often helps more than a long log. To correct a guide, use **Edit this page on GitHub** on the full website and include the version you checked.
