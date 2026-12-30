---
title: "Keep work going in the background"
sidebar: "Battery & background"
description: "Address replies that stall after leaving the app and release extra battery use when you finish."
updated: 3.0.0-beta.11
---

Go to **Settings → Battery & background**. First check that work continues while the app stays open. A provider error or waiting approval needs a different fix.

1. Try **Manage battery optimization** for local work that stops when switching apps. Review Android's battery access request. Reverse the choice from the same system screen.
2. Use **Keep working with the screen off** for a CPU wake lock during active work. **Keep the screen on during work** affects the visible display separately. Use a short timeout and test one ordinary reply.
3. A manual lock can be acquired in the ongoing notification or with `termux-wake-lock`. Release it in the notification or with `termux-wake-unlock`. Automatic requests have separate lifetimes.
4. For terminal children or desktop programs that abruptly die, check [background process guidance](../03-using-the-app/11-background-and-notifications.md) before changing a device-wide Android limit.

A wake lock uses battery and cannot keep a network connection alive on its own. Check for VPN changes, Wi-Fi handoffs and Android's background data limits as well.

![The CPU and screen have separate switches. Check the automatic timeout before leaving the app.](/screens/b11-battery.webp "frame")

<!-- release reference -->

## On the main page

**On this screen** Manage battery optimization · Hold a manual CPU wake lock · Open Developer options · Remove the ADB override · Turn off the limit

- **Keep working with the screen off** — Keep the CPU awake when you leave AntiGem or turn off the screen during agent replies, Teams work or Read Aloud.
- **Automatic timeout** — 1 min to 24 h. Default 1 h. The display timer starts with work. The CPU timer starts the first time you leave AntiGem or turn off the screen. Each stops early when work ends.
- **Child process restrictions** — If Android kills terminal or agent processes, look in Developer options for Disable child process restrictions and turn it on if available. This affects all apps. It won’t prevent background freezing.
- **Keep the screen on during work** — While AntiGem is visible, keep the display on for the same work. You can still lock the screen.
- **Manual wake lock timeout** — 1 min to 24 h. Default 1 h. Applies to the switch below, Acquire wakelock in the notification and termux-wake-lock. The screen can turn off.
- **Wi-Fi performance lock** — For automatic and manual locks. On Android 10 and later, low latency works only with AntiGem visible and the screen on. It can increase battery use.
- **Check ADB tools** — Checking reads the ADB version and starts its server to list devices.
- **Battery optimization** — Your phone may also limit background activity. In AntiGem’s app info, check Battery or Background power. On vivo, look for Allow high background power consumption.
