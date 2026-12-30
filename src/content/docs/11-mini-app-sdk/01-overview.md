---
title: Mini App SDK overview
sidebar: Overview
description: Understand how Mini Apps run on Android, where code and data live and which SDK module to use for each task.
updated: 3.0.0-beta.11
---

A Mini App is an HTML, CSS and JavaScript project that runs in AntiGem. Android gives it a Recents card. AntiGem provides a native host, permissions, persistent storage, navigation, file access and device features through `window.AntiGem`.

If you are installing an app, start with [Mini Apps for users](/docs/power-features/mini-apps/). For an editable project, [build a tally counter](./02-getting-started.md) or [ask an agent for a packing list](/docs/guides/make-a-mini-app/).

## How it works

- **Development apps** live in folders under `~/mini-apps/`. Turn on **Mini Apps → `</>` → Developer mode** to run them. They carry a **DEV** label. Edits can reload an open app.
- **Installed apps** come from signed `.agapp` packages. AntiGem keeps their code in private storage and checks files against the signed package. An update needs the original signing key.
- **Pages** render in Android WebView under a per-app origin such as `https://com-example-tally.antigem.invalid/`. The app folder is the web root. AntiGem loads the SDK before your own scripts. The optional `/_antigem/ui.css` provides components that follow the app theme.
- **Native features** handle supported network APIs, stored data, file checks, dialogs, notifications and background work. WebView's direct connections are restricted to the app's own origin. Review the [network rules](./13-network.md) before relying on a library or remote resource.
- **Permissions** begin in the manifest. A declaration allows your app to ask. The user decides what to grant and can revise the decision in **App info**. A visible page, a worker and a background task have different capabilities.
- **Navigation** can open a native screen for each page with `AntiGem.nav.push`. The root screen can move to the background and return through Recents. Save essential state as it changes.

## Where things live on the phone

In this guide, `~` means AntiGem's terminal home **on the Android device**. An SSH session or connected computer can have a different home. The Mini App Developer MCP operates on the phone's folders.

| Location | Contents |
| --- | --- |
| `~/mini-apps/<folder>/` | Development source with `manifest.json`, entry page, scripts and assets |
| `~/mini-apps/README.md` | Short local development guide |
| `~/mini-apps/tools/agapp.mjs` | Standalone signing and verification tool to copy to your computer |
| `~/.antigem/mini-apps/<id>/` | Per-app data for development and installed copies, organized by ID |
| `kv.db`, `idb.db`, `cookies.db` inside that data directory | Key-value data, IndexedDB and persistent cookies |
| `files/` inside that directory | Files accessible to the app as `data/…` |
| `console.log`, `console.log.1` | Current and previous console output |
| `net-cache/`, `thumbs/` | HTTP and thumbnail caches |
| AntiGem private storage | Installed code and retained packages, permission decisions, tasks and reminders |
| `~/mini-apps-dist/` | Exported `<id>-<version>.agapp` packages |
| `Download/AntiGem/` | Password-protected `.agkey` backups created on the phone. Protect these separately from releases. |

Changing a source file leaves stored data intact. Changing the **ID** selects a different data directory. A fresh signed installation can clear leftover data under that ID. Keep a copy before switching between installed and development builds.

## Plan, run and distribute

| Guide | What you can do |
| --- | --- |
| [Getting started](./02-getting-started.md) | Write and run a small app, inspect its console and check storage |
| [Manifest](./03-manifest.md) | Choose an ID, entry point, icon, version and capabilities |
| [Permissions](./04-permissions.md) | Ask for narrow grants and handle refusal or changes |
| [Shared data](./05-shared-data.md) | Share files among eligible apps in a developer's group |
| [Signing and distribution](./06-signing-and-distribution.md) | Protect a signing key, export a package and deliver updates |
| [PC development](./07-pc-development.md) | Work with source on a computer while using Android as the runtime |
| [Troubleshooting](./08-troubleshooting.md) | Diagnose missing apps, stale code, denied permissions and install errors |
| [Mini App Developer MCP](./09-developer-mcp.md) | Give a coding agent authoring and debugging tools on the phone |

## Find an API

| Module | Use it for |
| --- | --- |
| [API reference](./10-api-reference.md) | Methods, events, return types and errors |
| [Storage](./11-storage.md) | Key-value data, IndexedDB and cookies |
| [Files](./12-files.md) | Private files, file and folder pickers, file URLs and thumbnails |
| [Network](./13-network.md) | Requests, WebSockets, EventSource, cookies and local services |
| [UI](./14-ui.md) | Theme, dialogs, navigation, Back, media, PDF and audio previews |
| [Notifications](./15-notifications.md) | Channels, reminders, actions and replies |
| [Background tasks](./16-background.md) | Scheduled work and resource limits |
| [Intents](./17-intents.md) | Sharing, links into an app and device events |
| [Threads](./18-threads.md) | Web Workers and pooled JavaScript functions |
| [Tool calls](./19-mcp.md) | Invoke explicitly granted AntiGem tools from your app |
| [Chat](./20-chat.md) | Prepare a user-reviewed draft or request an answer with two separate approvals |
