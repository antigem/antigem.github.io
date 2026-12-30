---
title: "Which Linux integration do I need?"
sidebar: "Termux Support"
description: "Find the optional phone integration and desktop components for your current environment."
updated: 3.0.0-beta.11
---

Open **Settings → Terminal → Linux integrations → Termux Support** in the local Termux environment. You can run an ordinary terminal or a web development server without either companion.

## Phone features from a script

Open [Termux:API](../05-power-features/15-termux-api.md). Check the command package and the companion app separately. Some common commands have built-in handlers. For features that require a companion use AntiGem’s own release and grant only the Android permission the command needs.

## Graphical Linux programs

Open [X11 Desktop](../05-power-features/14-x11-desktop.md). Follow the app and package checks, start a desktop and open its display. Save your work before stopping the desktop. Closing the display and stopping the session are different actions.

![The separate launcher icon is controlled in Home screen. It opens the terminal in the same app.](/screens/b11-terminal-icon.webp "phone")

## Missing page

With Ubuntu chroot active on the phone, **X11 Desktop** is directly under **Linux integrations**. The Termux-specific tools require the corresponding local environment. Check **Settings → Connections** before changing the setup.
