---
title: Install, use and manage Mini Apps
sidebar: Mini Apps
description: Find a Mini App, install a signed package, control its access, review a chat request and fix a missing app or delayed reminder.
updated: 3.0.0-beta.11
aliases: ["mini apps", "mini app", "install mini app", "agapp"]
---

A **Mini App** is a small app that runs inside AntiGem on Android. It can have its own home-screen icon, Recents card, saved data and reminders. Open the chat sidebar and tap **Mini Apps**, the grid icon.

An **.agapp** file is a Mini App package. Open it with AntiGem's installer. You need AntiGem on the receiving phone. To make your own, follow [Build and share a Mini App](/docs/guides/make-a-mini-app/).

![Use Get apps to browse the catalog. Use the download icon in the toolbar to open a package you already have.](/screens/b11-mini-apps.webp "frame")

## Find an app in the catalog

1. In **Mini Apps**, tap the storefront icon, **Get apps**. An empty grid can also offer a **Get apps** button.
2. In **Get mini apps**, read the description, developer and requested access. **Open** launches an existing app. **Update** offers a newer release.
3. Tap **Install** for the one you want. Wait for the download and package check.
4. Review the name, version, **Signed by** developer, key fingerprint and permissions. A signature lets AntiGem recognize the same signing key on later updates. Decide whether you trust the author and the requested access before installing.
5. Confirm **Install**. When **App installed** appears, choose **Open** or **Done**. The app now appears in the Mini Apps grid.

If the catalog offers **Replace**, a development folder on this phone already uses the app ID. **Delete and install** removes the development folder and risks losing its data. Cancel and back up your work first.

:::gallery
![Read the description and requested access before tapping Install.](/screens/b11-mini-store.webp "frame")

![Review the publisher, signature, version and requested permissions. This is the Focus catalog listing.](/screens/b11-mini-review.webp "frame")
:::

## Install a file someone sent you

Choose the route that matches what you received.

| You have | What to do |
| --- | --- |
| An `.agapp` file in Downloads | In **Mini Apps**, tap the install icon, **Install or update an app (.agapp) → Install from a file**. Pick the package. |
| A package in a message or another Android app | Tap the file and choose **Mini app installer** or **AntiGem**. You can also share the package to **Mini app**. |
| A file in AntiGem's file explorer | Open it and choose **Install mini app**. |
| A download link | Choose **Install from a link**, paste the direct HTTPS URL to the package and tap **Download**. A website with a download button is a different URL from the file itself. |

Read the same install review as for the catalog. If the installer warns about leftover data, a fresh installation will clear it. Save anything important before proceeding. A ZIP of source files, a developer key backup and an Android APK cannot be used as a Mini App package.

![Use Install from a file for a signed package or Install from a link for a direct download.](/screens/b11-mini-import.webp "phone")

## Open an app and review its permissions

Tap the app icon. When it asks for access, check each switch. For example, a weather app might need one website. It can usually show today's weather without access to every folder on your phone.

- Choose only the access you trust and tap **Continue**. A single later request may offer **Allow** or **Don't allow**.
- A **Required** permission must be granted for that app to run. If you decline, use **Review permissions** later or leave it closed.
- Read folder paths and access levels. A write grant can allow changing or deleting files. Broad or sensitive access can require typing a confirmation phrase.
- A camera, microphone or notification feature may also require Android's own permission for AntiGem.
- Check any **Shared data** notice. Eligible apps in the same group can read and change one another's shared files.
- For actions using AntiGem tools, inspect the server, tool and arguments before approving. Prefer a one-time **Allow** for actions you want to review again.

To revisit decisions, long-press the icon in **Mini Apps** and open **App info**. Change individual switches, remove a directory under **Folders you picked** or use **Reset permissions** to ask again. **Ask before each call** adds a separate check when a tool runs.

![App info shows the current permissions, data location and available actions. This development example has no permission requests.](/screens/b11-mini-info.webp "phone")

## Review requests to use a chat

A Mini App can ask for two separate capabilities. You choose what crosses each boundary.

### Prepare chat drafts

1. Tap the Mini App's action. Review the proposed message and file names.
2. Tap **Choose chat** and pick the intended conversation. Choosing a destination can start copying attachments to that host.
3. Check the message and attachment chips in AntiGem. Edit or remove anything you don't want, then send it yourself. Handing off a draft doesn't send a message automatically.

### Request an agent reply

1. First open a supported existing Antigravity hub, Claude Code, OpenCode or Codex conversation. For Codex, close an open side conversation before trying a Mini App question.
2. Return to the Mini App and tap its question action. Read the agent, model, chat and prompt. **Ask once** can use paid model credits. Cancel if it points to the wrong chat.
3. Keep the page visible while the agent answers. Review the returned text. Tap **Share reply** only if that content is safe for the Mini App. Cancel to withhold it. Cancelling can't undo model usage already incurred.

The question asks for text. If you want the agent to use tools, change files or work with attachments, choose a reviewed draft. Codex stops its temporary read-only request if the task needs approval. See [Chat API and limits](/docs/mini-app-sdk/chat/).

## Pin an app or share it

Long-press the app in the grid and choose **Add to home screen**, then confirm with your launcher. A running app can also appear in Android's Recents. To add several apps to one widget, add the **Quick actions** widget through your launcher, choose the apps and resize the widget. A shortcut opens an app without granting extra permissions.

For a signed app, use **App info → Share app**. This shares the saved signed package. Personal data such as your saved checklist is separate. For a **DEV** app, use [Export signed package](/docs/guides/make-a-mini-app/) after setting up your developer key.

To share ordinary text, links or files **into** a Mini App, use Android's Share action and choose **Mini app**. Only running-capable apps that accept this kind of content appear. An `.agapp` package goes to the installer.

## Update or remove a Mini App

A matching app ID and signing key let AntiGem propose **Update** for a higher version or **Reinstall** for the same version. Review newly requested permissions on the next opening. **Downgrade** installs an older version. Preserve important data first, especially if its format might have changed.

Open **App info** and review the action you need.

| Action | Effect |
| --- | --- |
| Reset permissions | Forget permission decisions. The app can ask again. |
| Clear data | Delete the Mini App's storage, databases, files and logs while leaving the app installed. |
| Uninstall | Remove the installed Mini App and its data, tasks, notifications and reminders. Back up any needed data first. |

A development app is an editable folder marked **DEV**. To hide development access without deleting code, open **Mini Apps → `</>`** and turn off **Developer mode**. The folder stays on disk, but the app and its background tasks cannot run. Signed apps work independently of this setting.

## Troubleshooting

| Symptom | First checks |
| --- | --- |
| Empty grid or catalog error | Tap **Refresh**. Open **Get apps** and use **Try again** when connected. You can also install a trusted `.agapp` file. |
| Can't install | Check the complete download, direct HTTPS link, package size and developer fingerprint. Files over 100 MB are refused. Obtain a fresh signed package from the author. |
| Different developer | Verify the source. Ask for an update signed with the original key. Uninstalling to replace it would erase its data. |
| Modified | The installed files failed an integrity check. Stop using the copy and obtain the original signed release. Preserve any recoverable data before removal. |
| A DEV app is dimmed | Check **Developer mode**. Read any folder or duplicate ID warnings in the grid. |
| Reminder is late | In **App info → Background**, check the next reminder. If shown, **Fix** opens Android's alarms and reminders setting. Also check notification permissions. |
| A background task didn't run | Inspect its last result, run count, required permissions and battery restrictions. **Run now** really runs the task. Use it only when the task is safe to repeat. |
| A question fails or times out | Stay on the same page with one active request. Check the account, current chat and permissions. The time limit is two minutes and each app can make five approved requests per ten minutes. |

For folder, manifest and developer errors, see [Mini App troubleshooting](/docs/mini-app-sdk/troubleshooting/).
