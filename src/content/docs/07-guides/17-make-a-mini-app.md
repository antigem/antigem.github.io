---
title: Build and share a Mini App with an agent
sidebar: Make a Mini App
description: Ask for an offline packing list, open it on the phone, check its behavior, back up your signing key and export a package others can install.
updated: 3.0.0-beta.11
aliases: ["make mini app", "create mini app", "build mini app", "mini app development"]
---

This walkthrough creates a **packing list** that saves its items on the phone. It needs no account inside the Mini App, no internet access and no permission to read other folders. Using an online coding agent to create it can still consume model usage.

If you prefer writing the files yourself, use the [first Mini App tutorial](/docs/mini-app-sdk/getting-started/). To install a finished `.agapp`, see [Use Mini Apps](/docs/power-features/mini-apps/).

## Prepare AntiGem

1. Open the chat sidebar and tap **Mini Apps**. In the **`</>`** menu, turn on **Developer mode**. Turn on **Floating developer menu** if you want **Console** and **Reload** inside development apps.
2. Choose an installed, connected [coding agent](/docs/agents/overview/) with a model that can call tools.
3. Open **Settings → Agents → your agent → MCP servers**. Under **Quick presets**, select **Mini App Developer**. Antigravity calls this section **MCP Servers → Quick Presets & Templates**.
4. Review the connection and tap **Save** or **Add**. In Claude Code, make sure the scope includes the project you will use. Start a new chat with that agent.
5. Ask **“Use Mini App Developer to list my development apps. Don't create or edit anything.”** Check that a tool step appears. You can have an empty list even when the connection is working.

If your agent runs on a PC or server, its ordinary file tools write on that machine. The Mini App Developer tools work on the connected phone. Keep the phone connection active. See [MCP setup](/docs/mini-app-sdk/developer-mcp/).

![Under the angle brackets, check Developer mode. Enable the floating developer menu for quick access to Reload and Console.](/screens/b11-mini-refreshed.webp "phone")

## Describe the first version

Send this prompt, changing the app name or ID if you already have one like it.

> /mini_app Create a Mini App called Pack Light with ID org.example.packlight. Use the bundled Mini App guide. Let me add an item, tick it when packed and remove it. Show the number packed out of the total. Save the list locally across reloads. Confirm before clearing all items. Use large labeled controls and the phone theme. Request no permissions. Validate it, open it on this phone and report what worked. Leave it as a development app for now.

The agent should create a folder under `~/mini-apps/`, write **manifest.json**, an entry page and scripts, then validate the folder. Look for the actual tool results. A text response or a web preview in the chat alone isn't an installed or runnable Mini App.

## Check the app on your phone

Open **Mini Apps** and tap **Refresh** if necessary. Find **Pack Light** marked **DEV**. Tap it and try these steps.

| Try | Expected result |
| --- | --- |
| Add “Socks” and “Charger” | Two items and zero packed |
| Tick “Socks” | One of two packed |
| Open the floating **`</>`** menu and choose **Reload** | Both items and the checked state return |
| Start clearing the list, then cancel | The list remains unchanged |
| Remove “Charger” | One of one packed |

If something fails, give the agent the exact action, expected result and what happened. Ask it to use **miniapp_console**, fix the existing draft without changing its ID, validate and try the same steps again. Keep screenshots free of private data.

A missing **`</>`** button can simply mean **Floating developer menu** is off. **Developer mode** and the floating menu are independent. The floating menu appears only in development apps.

## Keep a copy of the project

Use Files to copy the whole source folder somewhere safe outside the development directory. The installed package and your test data serve different purposes. The package contains the files you distribute. Each user's private saved data lives separately. Keep credentials, test exports, personal notes and signing backups outside the source folder.

## Create and protect a signing key

Only do this when you want to distribute the app. If you already signed an earlier version, use that same key.

1. Open **Mini Apps → Developer key** using the key icon. If a key exists, check its public fingerprint. Back it up before considering any import.
2. If you have never created one, tap **Create**. Enter the developer or team name that recipients should see, then tap **Create** again.
3. In **Back up your new key** choose a strong password of at least eight characters, repeat it and tap **Back up**. For an existing key use **Back up now** or **Back up again**.
4. Keep the encrypted `.agkey` backup from `Download/AntiGem/` in a secure location off the phone. Keep its password separately. If you lose the key, you cannot sign a compatible update for your existing users.

**Share the .agapp package only.** Never send an `.agkey` file, its password or a key backup to an agent or recipient. **Import** replaces the current signing key. Preserve the existing one first.

![Import an existing developer key to keep signing updates for the same app, or create a new one for a first release.](/screens/b11-mini-key.webp "phone")

## Export and send the package

1. Long-press **Pack Light** in the Mini Apps grid. Open **App info → Export signed package**.
2. Wait for the package to be signed and checked. The Android share sheet opens. You can also find the output under `~/mini-apps-dist/`.
3. Check the filename ends in `.agapp` and send it to the intended recipient. They open **Mini Apps → Install or update an app (.agapp) → Install from a file**, verify the developer and permissions, then tap **Install**.
4. Keep your development copy for future changes. To try the signed build, use another AntiGem installation or back up and move the development folder out of `~/mini-apps/` first. Both cannot use the same ID there. A fresh signed install clears leftover data with that ID.

For the next release, keep the same ID and signing key, increase **version** and any explicit **version_code**, then export again. Recipients should see **Update**. If the installer says a different developer signed it, stop and compare the fingerprints.

See [Signing and distribution](/docs/mini-app-sdk/signing-and-distribution/) and [Troubleshooting](/docs/mini-app-sdk/troubleshooting/) for error messages, updates and package limits.
