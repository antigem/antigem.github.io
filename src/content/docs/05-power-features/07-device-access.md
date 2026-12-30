---
title: "Connect to your own Android device"
sidebar: "Device access"
description: "Choose ADB, Shizuku or root. Pair over Wi-Fi, distinguish the two ports and disconnect after the task."
updated: 3.0.0-beta.11
aliases: ["adb", "wireless debugging", "shizuku", "device access"]
---

Open **Settings → Device tools → Device access**. The normal terminal runs inside AntiGem. Device access is a separate, powerful permission that can allow actions outside that environment. You can leave it off for normal chat, Git and file editing.

Under **How should AntiGem reach this phone?** pick only the method you need. ADB is Android's debugging bridge. Shizuku is an optional app that brokers access to a system service. Root grants much broader access on devices that already support it. Only pair a device you control and use a network you trust.

![Choose the access method before installing anything. Start with Check ADB tools.](/screens/b11-device-access.webp "frame")

## ADB

### Install ADB

Complete Linux setup. In **Install ADB**, use **Install android-tools** in Termux or **Install adb and fastboot** where shown in Ubuntu. If the program is present but **Broken**, use **Repair ADB** and read the install output. The repair can update package dependencies.

### Turn on Wireless debugging

On Android 11 or later connect to trusted Wi-Fi. Open **Turn on Wireless debugging**. If needed, follow Android's instructions to enable its developer settings. On many devices this involves tapping **Build number** seven times under About phone. In Android's Developer options open **Wireless debugging**. Confirm the network only if you recognize it.

### Pair this device

1. In AntiGem enable notifications if needed. Choose **Pair this device → Start pairing**.
2. In Android's Wireless debugging page choose **Pair device with pairing code**.
3. Keep that dialog open. Pull down notifications and enter the temporary six-digit code into AntiGem's pairing notification. Leaving Android Settings can close the dialog and invalidate the code.
4. Wait for **Paired**. For split screen, use **Pair manually instead** and enter the pairing port and code displayed together. Keep codes and screen recordings private.

### Connect

Return to AntiGem and tap **Connect**. On this phone start with automatic port discovery. If needed, use the current **IP address & Port** from the main Wireless debugging screen. The temporary **pairing port** is for the code exchange only.

Open **Devices** and check for the intended device in state **device**. A remembered pairing can exist while the current connection is offline.

:::gallery
![Keep Android's pairing dialog open while entering its temporary code in the notification.](/screens/b11-adb-wireless.webp "frame")

![Use the connection port here. Automatic reconnect and automatically turning debugging on are separate switches.](/screens/b11-adb-tail.webp "frame")
:::

### Reconnect automatically

Wireless debugging may use a new port after Wi-Fi reconnects or the device restarts. **Reconnect automatically** lets AntiGem find the new connection while running. **Turn Wireless debugging on by itself** is a separate, more powerful setting. Leave it off if you want to decide when debugging is enabled. Review the idle timeout.

### Devices

Use the disconnect action on the correct row. Review the scope before using **Disconnect** for multiple connections. Turn off Wireless debugging in Android when finished. To revoke a pairing, open Android's list of paired devices and forget the entry. See [Android's ADB documentation](https://developer.android.com/tools/adb#wireless) for system requirements.

## Shizuku

Choose **Shizuku** if you already use and trust it. Read **Install Shizuku** and **Start Shizuku**, then open the Shizuku app and check its service. Return to AntiGem, tap **Allow AntiGem** and review the system identity being granted. If permission was denied, check Shizuku's authorized apps. After a restart verify the service is still running. Revoke access there when finished.

## Root

This option requires a device already set up for root. Review the request in the device's root manager before approving **Allow AntiGem root**. Root can affect system and personal data outside the project. Avoid it for tasks that already work with ordinary access. Revoke a grant using the root manager.

## Troubleshooting

| Symptom | Check |
| --- | --- |
| Pairing notification missing | Android notification permission, active Wi-Fi and whether the pairing screen is still open |
| Code refused | Start a new pairing attempt and use the new code with its matching port |
| Paired but offline | Current connection port, trusted network and Wireless debugging state |
| ADB stopped after package changes | **Check ADB tools** and **Repair ADB** if offered |
| Device is connected but a chat cannot read the screen | [Android Automation](./08-android-automation.md) has separate accessibility and agent permissions |
| Device is managed or access is blocked | Ask the device administrator which access is permitted |

A connection alone is no reason to grant an agent unrestricted actions. Review the chosen [agent approvals](../02-agents/09-permissions.md).
