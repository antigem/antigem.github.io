---
title: Build your first Mini App
sidebar: Build Mini Apps
description: Choose a development setup, write a first app or ask an agent, then check permissions, storage, distribution and updates.
updated: 3.0.0-beta.11
---

A Mini App is a folder of HTML, CSS and JavaScript with a **manifest.json**. AntiGem runs it on Android and supplies the JavaScript SDK as `window.AntiGem`. You can work directly in the folder. No Android build is needed.

Choose your starting point.

| You want to… | Start with |
| --- | --- |
| Describe the app in chat | [Build a packing list with an agent](/docs/guides/make-a-mini-app/) |
| Write your own HTML and JavaScript | [Build a working tally counter](/docs/mini-app-sdk/getting-started/) |
| Work in your PC editor | [Write and sign on a PC](/docs/mini-app-sdk/pc-development/) |
| Open a package someone sent you | [Install and manage Mini Apps](/docs/power-features/mini-apps/) |

## Prepare a development device

1. Open the chat sidebar and tap **Mini Apps**.
2. Tap **`</>` → Developer mode**. Enable **Floating developer menu** so you can reach **Console** and **Reload** inside your development app.
3. For local files, use AntiGem's own home folder on the phone. Put each development app in a distinct folder under `~/mini-apps/`. Keep code, signing backups and personal data separate.
4. If an agent will author the app, choose **Settings → Agents → that agent → MCP servers → Mini App Developer** under the presets. Add or save it. Start a fresh chat and ask for the guide with `miniapp_guide`.
5. For a PC or remote agent, confirm the connection reaches the phone's tools. Its regular file commands may be writing on another machine. The Mini App Developer MCP writes the phone's development files.

## Build in small increments

Start with one screen and a stable ID. Use the [manifest](/docs/mini-app-sdk/manifest/) to point at your entry file. Check the **DEV** app opens and works in both themes. Next, save one value and reload. Then add additional capabilities only when you can explain to the user why each permission is needed.

| Feature | Read first |
| --- | --- |
| Save a small preference or a structured collection | [Storage and IndexedDB](/docs/mini-app-sdk/storage/) |
| Use picked files, private files or another app's shared data | [Files](/docs/mini-app-sdk/files/) and [shared data](/docs/mini-app-sdk/shared-data/) |
| Connect to a service | [Network rules](/docs/mini-app-sdk/network/) and [permissions](/docs/mini-app-sdk/permissions/) |
| Handle Back, dialogs, images, audio or a PDF | [UI and device helpers](/docs/mini-app-sdk/ui/) |
| Send a notification or run a scheduled task | [Notifications](/docs/mini-app-sdk/notifications/) and [background work](/docs/mini-app-sdk/background/) |
| Receive a share or open a link | [Intents and device events](/docs/mini-app-sdk/intents/) |
| Keep expensive calculations off the UI thread | [Web Workers and threads](/docs/mini-app-sdk/threads/) |
| Use an existing AntiGem tool | [Call MCP tools from a Mini App](/docs/mini-app-sdk/mcp/) |
| Prepare a chat draft or request one answer | [Chat access and approvals](/docs/mini-app-sdk/chat/) |

The [API reference](/docs/mini-app-sdk/api-reference/) lists methods, events, return values and error names. Test on the Android runtime. An external browser cannot exercise the injected native SDK.

## Before you share it

- Check fresh startup, saved data after reopening, theme changes and behavior with the network disconnected.
- Try declining each optional permission. Provide an explanation and a way to continue with reduced features. Review [troubleshooting](/docs/mini-app-sdk/troubleshooting/) for blocked screens and console errors.
- Keep your signing key and its password private. Back up the key away from the device and verify the public fingerprint before future updates.
- Remove test data and credentials from the entire source folder. Raise the version, then [export a signed package](/docs/mini-app-sdk/signing-and-distribution/).
- Verify that the recipient can install, reopen and update the app without Developer mode. Keep the development source. An installed package with the same ID cannot coexist with the development copy on the same installation.
