---
title: "Check a test app’s network activity"
sidebar: "Network Interceptor"
description: "Select a test app you control, observe one request, inspect timing and stop the capture."
updated: 3.0.0-beta.11
aliases: ["network interceptor", "traffic"]
---

Network Interceptor helps diagnose requests from software you own or have permission to test. Use sample data in a dedicated test app. A capture can contain personal content, cookies and account tokens. Never include real sign-in traffic or another person's apps.

## Turn it on

1. Open **Settings → Device tools → Network Interceptor**. Review the scope and enable it. Choose **Download** or **Start engine** as offered.
2. Under **Apps to capture**, choose only your test app. Check the selection before starting. Leave sensitive fields masked, including **Show secrets to AI** off.
3. Review **Capture method**. Local VPN capture can interrupt an existing VPN. If your network requires that VPN, stop and use your test app's own logs instead.
4. Tap **Start capture** if appropriate and review Android's prompt. Open your own test app and perform one harmless action, such as refreshing a sample list. Return and tap **Stop capture**.
5. Open **Traffic**. Look for the sample request by time and app. Check destination, status and timing. If HTTPS is shown as **not decrypted**, the timing and host may still be useful. Use your own app's debug logs for content it protects.

![The switch reveals the engine download. Capture has not started.](/screens/b11-network-engine.webp "phone")

## Understand the workspace

| Area | What to look for |
| --- | --- |
| Traffic | Request and response summaries, timing and any errors for the selected app |
| Paused requests | Check whether an active breakpoint is holding your test request |
| Rules and Scripts | Check whether a saved test rule could change the result. Disable changes for a clean comparison. |
| APIs | Work with a separate sample request against your own test endpoint. Check the method before sending. |
| Tools | Compare sample requests and review local reports. Treat any exported capture as sensitive. |

A separate MCP connection can give an agent access to captured information. Leave it disconnected for this walkthrough. You can share a short, redacted description of the failure instead.

## Troubleshooting

- **No requests** — Confirm the engine is ready, capture started before the action, and the test app was selected. A cached screen may not have made a request.
- **The test app loses connectivity** — Stop capture, restore the original network or VPN and check the app again. Don't weaken certificate checks to work around a blocked request.
- **Unknown option: serve** — Update AntiGem. Return to the settings page and choose **Download**, **Start engine** or **Try again**. The app can replace an incompatible engine. AntiGem's engine command is `antigem-netcap`. A different package may provide `netcap`.
- **The shortcut disappeared** — Check the feature switch, launcher shortcut and navigation choices. The tool can be turned off independently of the browser.

## Clean up

Confirm capture has stopped. Remove unneeded sample records and exports. If you previously configured a test certificate, review **Certificate installation and removal** and remove the test trust you no longer need. Close the overlay, restore your normal VPN and disable the feature when finished.
