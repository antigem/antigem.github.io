---
title: Home screen and other apps
description: "Widgets for your chats, quick actions and scripts, any chat or script as its own icon, Termux:Widget-style scripts, and your AntiGem files in other apps."
updated: 2.0.5
---

You don't have to open AntiGem first. Put your chats, quick actions and scripts on the home screen, and open your AntiGem files from other apps.

**Where:** ☰ → **Settings** → **Home screen**, and **Settings** → **Files in other apps**

## Widgets and icons

- **Widgets**: **Chats** (your newest chats), **Quick actions**, and **Scripts**. Choose their colors (the app's theme or your wallpaper) and their background in **Settings → Home screen**.
- **Any chat as its own icon**: ⋮ on a chat in the sidebar → **Add to home screen**, or long-press the chat's title. Browser pages, pages of the app and scripts can get an icon too.
- **App icon menu**: long-press AntiGem's icon for your chats and the scripts you chose.

Every shortcut is signed by the app, so other apps can't make AntiGem do things through them.

## Scripts, like Termux:Widget

Run your shell scripts with one tap. Put them in `~/.shortcuts` (or link them from `~/scripts`), then run them from the **Scripts** widget, a home-screen icon, or **AntiGem script** in your launcher's widget list. Scripts in a `tasks` folder run in the background. With the Ubuntu chroot, its own `~/.shortcuts` works too. **Settings → Home screen → Add a script** helps you pick one.

## Your files in other apps

Turn on **Settings → Files in other apps** and your AntiGem home folder shows up in Android's file picker and Files app, so other apps can open and save your files. The Ubuntu chroot's home folder shows up too.

:::cards
- [Terminal](../03-using-the-app/07-terminal.md) — Where your scripts run.
- [Ubuntu chroot](./04-ubuntu-chroot.md) — A real Ubuntu on rooted phones.
:::
