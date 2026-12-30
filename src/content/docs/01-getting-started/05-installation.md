---
title: Install AntiGem from GitHub
sidebar: Installation
description: Open the downloaded file, grant the right installer permission and understand Play Protect warnings.
aliases: ["install", "install apk", "unknown sources", "play protect", "blocked app", "app not installed", "install anyway"]
---

An APK is an Android installer. Start with [one APK for your device](./04-downloads.md). Leave the file intact. If an archive viewer opens, check that you downloaded a file ending in `.apk`.

## Install it

1. Open your browser's **Downloads** or your phone's **Files → Downloads**. Tap the completed AntiGem APK. If Android shows **Open with**, choose **Package installer → Just once**. Selecting AntiGem itself opens its file handler.
2. If Android says this source cannot install apps, tap **Settings** on the prompt. On Android 8 and later, enable **Allow from this source** for the browser or file manager you just used. This permission belongs to the app opening the file. A different file manager has its own switch.
3. Android may show the installer straight away. Otherwise return with **Back** and reopen the APK if necessary. Check the app name and choose **Install**. **Update** means Android found a copy with the same package name. If replacing an older copy, [check your backups](../05-power-features/12-backups.md) first.
4. Tap **Open**. Look for **Welcome to AntiGem** or your existing workspace after an update. If the installer closed, find **AntiGem Beta** in the app drawer.
5. Return to Android Settings and search **Install unknown apps**. Select the source and turn its permission off again. On older Android versions the permission may be a single **Unknown sources** switch. [Android's installation help](https://support.google.com/android/answer/9457058?hl=en) covers device differences.

:::gallery
![If Open with appears, select Package installer and Just once.](/screens/b11-apk-permission.webp "phone")

![Android identifies the source that needs permission. This example uses Download Manager.](/screens/b11-apk-update.webp "phone")

![Check the app name above Allow from this source. You can turn it back off after installing.](/screens/b11-apk-allow.webp "phone")
:::

:::gallery
![Android asks for a final confirmation. Check the name AntiGem Beta and tap Install.](/screens/b11-install-fresh.webp "phone")

![App installed confirms success. Tap Open to begin setup.](/screens/b11-install-done.webp "phone")
:::

![A fresh installation opens with a language selector and Get started.](/screens/b11-welcome.webp "frame")

[Continue through first launch →](./06-first-launch.md)

## Google Play Protect appears

Read the title first. Android's permission to open APKs and Google's decision about a particular app are separate. The screenshots below are **Google examples using other apps**. Your phone's text may differ.

:::gallery
![App scan recommended. Choose Scan app and wait for the result.](/screens/b11-app-scan-recommended.webp "phone")

![Harmful app blocked. Stop here and check the source and warning.](/screens/b11-harmful-app-blocked.webp "phone")
:::

- **Scan recommended or unknown app.** Choose the scan if offered. Wait for the result. If Android then allows installation and the release matches your download, return to the installer.
- **More details or Install anyway.** Some versions show an override for an unrecognized app. That button gives no assurance about the file. Check the publisher, download and scan result first. Cancel if uncertain.
- **Blocked as harmful, sensitive access warning or no override.** Stop. Keep protection enabled. Check for a newer official release. On a managed device contact the administrator. Report a suspected false positive with the exact warning, release, Android version and file variant. Leave account details out.
- **Already disabled scanning?** Restore it in **Google Play Store → profile picture → Play Protect → Settings → Scan apps with Play Protect**. Google recommends keeping it on. A switch may be unavailable under device policy.

Screenshots from [Google's Play Protect warning guide](https://developers.google.com/android/play-protect/warning-dev-guidance), used under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). See [Google's user guidance](https://support.google.com/android/answer/2812853?hl=en) for scanning and privacy.

## Android says “App not installed”

| What you see | What to do |
| --- | --- |
| Can't open or parse the file | Check Android version, the APK suffix, and whether the download finished. Delete a partial file and download again. |
| Incompatible with this device | Check the [architecture table](./04-downloads.md#choose-one-apk). A different variant may be required. |
| Package conflicts with an existing package | Check for a copy signed by another distributor or a test build. Get the update from the same trusted source. Uninstalling erases local data, so export and verify backups first. |
| Older version or downgrade | Keep the current app and wait for a newer compatible release. |
| Insufficient storage | Free internal storage for the installer, Linux files and selected packages. A few megabytes for the APK alone won't be enough. |
| Install is disabled | Check the source permission for the app opening the file, family or work restrictions, and the warning shown by Android. |

The old `com.termux` edition has a separate [migration guide](./08-moving-from-the-old-app.md). If the app already opens and setup stalls, use [Linux setup recovery](./06-first-launch.md#when-installation-stalls).
