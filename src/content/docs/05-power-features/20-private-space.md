---
title: Private Space
description: "An encrypted page for passwords, API keys, 2FA codes and private notes that AI agents can't read, opened with a master password, fingerprint or PIN."
updated: 2.0.5
---

Private Space is a locked page for the secrets you need while coding: passwords, API keys, 2FA codes and private notes. Everything in it is encrypted, and it is kept away from AI agents: no MCP server, tool or chat can read it.

**Where:** the page switcher → **Private Space**

## How it keeps your secrets

- **Encrypted on the phone.** Only encrypted data is saved. Setting it up asks for a strong **master password**.
- **A recovery key**, shown once at setup. Keep it somewhere safe: with it you can still open your backups if you forget the password.
- **Quick unlock** with your fingerprint, or a PIN on Android 12 and newer, where the phone's hardware limits the wrong tries.
- **Hidden from AI agents and other apps.** Agents can't read the page, screenshots and screen recordings are blocked while it is open, keyboards are asked not to learn what you type, and a secret you copy is kept from the app's other tools.
- **Encrypted backups** (`.agspace` files) that open only with the master password or the recovery key, never with the PIN or fingerprint. Restore them on a new phone, or merge them with what you have.

> [!WARNING]
> A rooted phone, or a debug build of the app, can be read by programs with more power than AntiGem. Keep a backup and your recovery key.

:::cards
- [Backups and restore](./12-backups.md) — Back up the rest of the app.
- [Data loss protection](./13-data-protection.md) — Guard against an accidental uninstall.
:::
