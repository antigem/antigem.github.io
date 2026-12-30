---
title: "Choose a device tool"
sidebar: "Device tools"
description: "Tell Android access methods apart and grant only what the current task needs."
updated: 3.0.0-beta.11
---

Open **Settings → Device tools**. These controls affect the Android device. A connection to a server does not automatically authorize control of the phone.

| Goal | Where to start |
| --- | --- |
| Connect a shell for a phone task | [Device access](../05-power-features/07-device-access.md). Review the difference between ADB, Shizuku and root. |
| Let an agent see or interact with an app | [Android Automation](../05-power-features/08-android-automation.md). Review accessibility access and the selected agent separately. |
| Check a connection from your own test app | [Network Interceptor](../05-power-features/18-network-interceptor.md). Limit capture to your test app and leave sensitive fields masked. |
| Confirm authorized inspection tools are available | [REA setup](../05-power-features/06-reverse-engineering.md). Run the health check, then verify the agent connection. |

Close sensitive apps before granting screen access. Stop temporary sessions and revoke permission when finished. If an agent cannot find a device tool, check the Android permission, the tool's status and the agent's own MCP list in that order.

![Device access and Android Automation have different controls.](/screens/b11-device-tools.webp "phone")

<!-- release reference -->

## Android Automation

**On this screen** Open Accessibility · Screenshots · Turn off in Accessibility · Available automation tools · Open virtual screen · Size · Stop after idle · Use a virtual screen

- **Accessibility service** — Reads the screen, taps, swipes, types and takes screenshots. In Accessibility settings, open "AntiGem Android Automation" (it may be under Installed apps or Downloaded apps) and turn it on.
- **Shell access (optional)** — Adds key presses, app management and shell commands through the method selected in Device access.
- **Connect an agent** — Choose an agent and add its Android automation preset. The accessibility service must be running before the server can connect.

## Device access

**On this screen** Connect · Disconnect · Allow AntiGem · Allow AntiGem root · Devices · How should AntiGem reach this phone? · Install ADB · Install Shizuku · Pair manually instead · Pair this device · Start Shizuku · Turn on Wireless debugging · Check ADB tools · Wireless setup and pairing

- **Reconnect automatically** — When Wireless debugging turns on again, for example after Wi-Fi reconnects, AntiGem finds the new port and connects while it's running.
- **Turn it off again when unused** — When AntiGem turned Wireless debugging on, it turns it off again after this long without agents using adb, so the phone doesn't stay open to adb on Wi-Fi. Off: it stays on. If you turned it on yourself, it's always left alone.
- **Turn Wireless debugging on by itself** — After a reboot or when Wi-Fi comes back, AntiGem switches Wireless debugging on again (while it runs), so adb reconnects without opening Settings. Turning this on grants AntiGem a system permission (WRITE\_SECURE\_SETTINGS) once, through adb, Shizuku or root. On a Wi-Fi network you haven't allowed before, Android asks you first.

## Network Interceptor

**On this screen** Show system apps · Start capture · Stop capture · Download the engine · Capture method · Display over other apps · Shortcuts and advanced settings · Start engine · Certificate installation and removal

- **Install again by itself after a reboot** — When a capture starts and the certificate is gone, install it with root first (your root app may ask).
- **For browsers (Chrome, Brave, Edge…)** — Browsers based on Chrome keep their own list and ignore certificates added to the system: they only trust Android's user certificates. This puts AntiGem's certificate there too, with root (no Settings steps). It stays after reboots until you remove it.
- **Your own app (developers)** — Let your debug build trust user certificates, then install it by hand as above. Release builds keep ignoring them.
- **The certificate file** — For other tools or a computer: the certificate in PEM form (.crt). Never the private key.
- **Keep it after reboots (root module)** — Installs a small Magisk / KernelSU / APatch module that does the same install about 10 s after every boot, and installs it for this boot right away (no reboot needed). Remove it here or in your root manager; it is gone after the next reboot.
- **With root (automatic)** — Adds the certificate to Android's system list for this boot only: • copies the phone's own system certificates and AntiGem's into a temporary folder in memory • mounts that folder over /system/etc/security/cacerts • on Android 14 and newer, also links it into every running app Nothing on the system partition changes, and a reboot undoes it.
- **By hand, as a user certificate** — Android keeps it as a user certificate until you remove it. Android 11 and newer don't let apps install a certificate themselves, so you do it in the phone's Settings.
- **Network Interceptor** — See and debug the network traffic of the apps you pick, yourself or with an AI agent.
- **Agents may start a capture** — Off: only you start captures here. Agents can still read what you captured.
- **Apps to capture** — Pick the apps to capture, then start. Only their traffic goes through the interceptor.
- **Certificate** — To read HTTPS, an app must trust AntiGem's own certificate (a CA). Every install makes its own on this phone; its private key is kept encrypted and never leaves the phone. Without it you still see hosts, sizes and timing, but the contents of HTTPS show as "not decrypted".
- **Your dev servers with self-signed certificates** — Host names or IPs, separated by commas. The engine accepts these servers' certificates without checking them: only for your own test servers.
- **Proxy port** — Terminal tools (curl, scripts) run as AntiGem, so the VPN does not capture them. Point them at this proxy instead:
- **Show secrets to AI** — Off: agents see tokens, cookies and passwords as \[hidden #abcd\]. On: agents see them, and they are sent to the AI company.
- **Interceptor icon on the home screen** — A separate "Interceptor" icon that opens only the Network page, in its own window (like the terminal's). Some launchers take a moment to show it.
- **Floating window when I leave** — While a capture runs and you leave the app: a small window with the live count and the latest requests.

## REA · Reverse Engineering

**On this screen** Check for update · Clear · Install · Select all · Check it works · Connect REA to your agent · Download again · Get setup files · Phone access (optional) · REA skill for agents (optional) · Refresh tool list · Remove REA · Run health check · Set up in the terminal · Tool groups · Website analysis · Websites (optional) · Browser connection · Check Ubuntu environment · Parts and dependencies · Retry check · Retry download · Review installation · Repository (owner/repo@branch)

- **Setup files** — REA's setup scripts (rea-setup.sh, the rea-mcp launcher and the default tool groups) are not part of the app. They are downloaded from the AntiGem plugins repository when you need them.

### REA · Reverse Engineering → REA Tool Groups

Which REA tools each REA MCP server shows

**On this screen** New group · Refresh tools · Reset all groups to the defaults
