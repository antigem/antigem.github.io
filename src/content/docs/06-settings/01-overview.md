---
title: Find any setting
sidebar: Settings map
description: Start from the chat sidebar, search by a label or task and find out why an option is missing.
updated: 3.0.0-beta.11
aliases: ["settings", "settings search", "missing setting"]
---

Open the **chat sidebar** and tap the **gear**. The **Theme** card is a shortcut to the color choices. Below it, the cards group related pages. Tap a name with a chevron to go deeper. Back returns to the page you came from.

:::gallery
![Appearance and chat controls are near the top. Look for search at the upper right.](/screens/b11-settings-home.webp "frame")

![Scroll down for Connections, Device tools, Extensions and Data & recovery.](/screens/b11-settings-next.webp "frame")
:::

## Jump to a control

1. Open search inside Settings. Enter a label in your app language or a short keyword. Try **mirror**, **sidebar**, **permissions** or **backup**.
2. Read the path under a match. Several agents have a page named **Providers**. Pick the one under your agent.
3. Tap the result. The app can take you to a specific row or to an option you need to enable first. Check the target before changing a switch in search.
4. Go back to return to results. Recent searches and recently opened items are separate lists stored on this device.

![Search in AntiGem for mirror. The result points to Change package mirror under Terminal.](/screens/b11-settings-search.webp "phone")

## Settings directory

Start each path below from **Settings**. The links open help for that section.

| Section | What you can change |
| --- | --- |
| [Appearance](./03-appearance.md) | Themes, wallpaper, fonts, text size, motion and pets |
| [Chat & navigation](./12-chat-and-navigation.md) | Sidebar, agent picker, steps, links, queue, diagrams, read aloud, bottom bar and pills |
| [Languages](./11-language.md) | App translation, language editor and AI replies |
| [Home screen](./13-home-screen.md) | Widgets, script shortcuts, terminal launcher and privacy |
| [Notifications & alerts](./21-notifications.md) | Requests, finished chats, banners, vibration and sound |
| [Battery & background](./20-battery.md) | Background work, screen and CPU timers, Android process limits |
| [Agents](./05-agents.md) | Enabled agents, accounts, API providers, permissions, memory, context and reviews |
| [Connections](./04-where-agents-run.md) | Host, server, SSH, PC, Ubuntu, GitHub and GitLab |
| [Terminal](./06-terminal.md) | Shell, keyboard, gestures, startup, sessions and Linux integrations |
| [Device tools](./14-device-tools.md) | Device access, Android Automation, Network Interceptor and REA |
| [Extensions](./17-extensions.md) | Agent tools, app plugins, repositories and custom commands |
| [Jarvis](./15-jarvis.md) | Voice assistant, listening, approvals, memory, tasks and announcements |
| [Teams](./16-teams.md) | Member access, budgets, fresh conversations, history and quiet hours |
| [Data & recovery](./19-data-and-recovery.md) | Backups, file picker, space, checkpoints, protection and reset |
| [Privacy & analytics](./18-privacy.md) | Inspect optional statistics, stop sharing or delete this installation's analytics record |
| [About & help](./10-about.md) | Package information, updates, changes, support and troubleshooting |

## Why is the setting missing?

- **Agent** — Enable it in **Agents → Manage agents** and apply the restart. A chat keeps its original agent. Model controls also depend on the model's capabilities.
- **Host** — Confirm **Connections → Running on**. A connected PC manages some options on the computer. A remote project and a phone project can have identical names. Check the actual path.
- **Environment** — Phone backups need a local installation. In Ubuntu, look for **Ubuntu backup & restore**. **X11 Desktop** sits directly under **Terminal → Linux integrations** while Ubuntu runs the phone.
- **Parent switch** — Turn on Jarvis before setting up its agent. Its listening controls require the voice assistant. Pick a specific pet or translation to see its editor.
- **Android permission** — Look in Android Settings for a denied notification, microphone or file permission. Grant only what the feature requires.
- **Version** — Check **About & help → App information**. This guide covers beta.11 on x86_64. Labels can differ by build, language and host.

If search reports that it could not load, tap **Try again**. If the option is present but a change fails, reconnect to the **original** host and inspect its status before retrying. [Diagnose the connection](../08-help/01-troubleshooting.md).
