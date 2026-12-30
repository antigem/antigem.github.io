---
title: Which APK should I download?
sidebar: Choose a download
description: Pick one installer from GitHub Releases. The file name tells you which device it supports.
aliases: ["download", "apk", "which apk", "github assets", "x86_64", "mapping zip", "which version", "install file"]
---

**Most phones need the plain APK.** The screenshots in this guide were taken on an x86_64 emulator, which needs the file ending in `-x86_64.apk`.

## Read the release page

1. Open [AntiGem releases](https://github.com/antigem/antigem/releases). Choose a release of the app. **Latest** marks the latest stable release when one is available. **Pre-release** marks a preview.
2. To match this guide open [v3.0.0-beta.11](https://github.com/antigem/antigem/releases/tag/v3.0.0-beta.11). Read its update notice first. A beta can require an update to continue. Check [the upgrade path](./09-updating-and-uninstalling.md) before replacing a working copy.
3. Scroll past the release notes. Tap **Assets** if the files are folded up. Read the **end** of each name. All three installers have the same beginning.

![GitHub Assets for beta.11. The x86_64 installer is the fifth file. The regular phone installer is immediately below it.](/screens/b11-github-assets.webp "phone")

## Choose one APK

| Your device | File in this release |
| --- | --- |
| Typical Android phone or tablet with an ARM64 processor | [AntiGem-v3.0.0-beta.11.apk](https://github.com/antigem/antigem/releases/download/v3.0.0-beta.11/AntiGem-v3.0.0-beta.11.apk) |
| Android **x86_64** emulator or an Intel/AMD device running a compatible Android environment | [AntiGem-v3.0.0-beta.11-x86_64.apk](https://github.com/antigem/antigem/releases/download/v3.0.0-beta.11/AntiGem-v3.0.0-beta.11-x86_64.apk) |
| Rooted ARM64 phone specifically using Ubuntu chroot | [AntiGem-v3.0.0-beta.11-chroot.apk](https://github.com/antigem/antigem/releases/download/v3.0.0-beta.11/AntiGem-v3.0.0-beta.11-chroot.apk) |

Android 7.0 or newer is required. The x86_64 build already includes chroot support. For ordinary use choose the built-in Termux environment. It works without root. A 32-bit ARM phone can use the regular APK with a [PC](../05-power-features/03-connect-to-pc.md) or [server](../05-power-features/02-server-mode.md) for the agents.

**Unsure of the processor?** Look up the device model or check the emulator's system image. With an already connected Android development device, `adb shell getprop ro.product.cpu.abi` reports its Android architecture. `arm64-v8a` means the regular APK and `x86_64` means the x86_64 one. The processor of a computer hosting an emulator alone doesn't decide this.

![In Android Downloads the file type is Android application. The x86_64 suffix identifies this variant.](/screens/b11-fresh-downloads.webp "phone")

## Files to skip

- **mapping.zip** is for decoding developer crash reports. It cannot install the app.
- **Source code** archives contain project files. Android's installer needs an APK.
- **rootfs** archives are Linux files. The setup wizard downloads the environment for you.
- **Termux:API** and **Termux:X11** are optional [companion apps](../09-other-apps/03-termux-companions.md). You can start without them or a separate Termux installation.

## Check the file

Use the official repository above. If you check downloads on a computer, compare the complete SHA-256 value with the digest under that particular asset. For example, on Linux run `sha256sum AntiGem-v3.0.0-beta.11-x86_64.apk`. A different variant has a different digest. Delete a mismatched download and get a fresh copy from the official release.

[Open the APK and install it →](./05-installation.md)
