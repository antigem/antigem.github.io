---
title: "Widgets, shortcuts and launcher icons"
sidebar: "Home screen"
description: "Reach a chat or script from the Android launcher and control what someone else can see on a widget."
updated: 3.0.0-beta.11
---

Open **Settings → Home screen**. A widget displays live information or a set of actions. A shortcut opens one target.

1. To add a widget, hold an empty area of the Android launcher, choose **Widgets → AntiGem** and drag a widget into place. Choose the target when prompted.
2. Under **Widget look**, try **Hide chat names** to hide titles and reply previews on a shared screen.
3. For a specific conversation, choose **Chat shortcuts** or use its sidebar menu. To change what appears when you hold the app icon, open **App icon menu**.
4. **Terminal icon** changes the extra launcher entry. **Scripts** runs files from the selected local environment. Check the command, folder and whether it will open a tab or run in the background before adding it.

**Shortcut security → New key** can invalidate existing shortcuts. Recreate affected links from the app after replacing the key. Removing a shortcut from Android does not delete the underlying chat. [Explore widget and script examples](../05-power-features/21-home-screen.md).

![Widget look, shortcuts, scripts and the terminal launcher have separate pages.](/screens/b11-home-settings.webp "phone")

<!-- release reference -->

## App icon menu

**On this screen** App icon menu

- **Newest chats** — Long-press the AntiGem icon: your 3 newest chats, next to Voice call. Drag one out to keep it on the home screen.

## Chat shortcuts

**On this screen** Pin Quick actions · Pin Voice notes

- **A chat on the home screen** — An icon that opens one chat right away, like the ChatGPT and Claude apps. It has the agent's color and the chat's initials, follows renames, and greys out if the chat is deleted.
- **Shortcuts** — An icon that opens one thing in one tap. Android asks before adding each one.

## Scripts

**On this screen** Add a script

- **Scripts (\~/.shortcuts)** — Like Termux:Widget: files in \~/.shortcuts open a terminal tab that runs them, files in \~/.shortcuts/tasks run in the background and notify you when they end, and \~/.shortcuts/icons/&lt;name&gt;.png becomes the icon of &lt;name&gt;'s shortcut. Scripts kept elsewhere in your home work through a link: Add a script, or ln -s \~/scripts/backup.sh \~/.shortcuts/. The first line picks the interpreter (#!/usr/bin/env python3), otherwise bash. Files on shared storage never run: other apps could change them.

## Shortcut security

**On this screen** New key

- **Link key** — Shortcuts and widgets carry a key only AntiGem knows, so other apps can't run your scripts or start Jarvis or a call through them. If you think a shortcut leaked, make a new key: AntiGem's shortcuts and widgets get it at once.

## Terminal icon

**On this screen** Launcher Icon & Name Style

- **Separate Terminal App Icon** — Show a dedicated terminal icon on your Android home screen and app drawer

## Widget look

**On this screen** Background · Colors · Widget look

- **Hide chat names** — Widgets show "Claude Code chat" and no reply text, for a home screen others can see.

## Widgets

- **Widgets** — Live AntiGem on your home screen: chats update while the agents work, even with the app in the background.
