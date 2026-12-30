---
title: "Keep work running and get notified"
sidebar: "Background & notifications"
description: "Choose alerts for approvals and finished chats, keep work going with the screen off and recover if Android stops a process."
updated: 3.0.0-beta.11
---

When you want to leave AntiGem while an agent works, use Android's **Home** action. Save important edits first. Pull down the notification shade and check for the ongoing **AntiGem** notification. **Exit** stops local services and terminal sessions.

## Get an alert when a chat needs you

Open **Settings → Notifications & alerts**.

1. Turn on **Chat notifications**. This reveals the individual alert settings.
2. Enable **Notify when a chat needs you** for questions, approvals and plans awaiting review. Enable **Notify when a chat finishes** for completed replies and errors.
3. Choose **Banner while AntiGem is open** to see alerts about other chats at the top of the app. The chat already on screen normally shows the request in place.
4. Under **Presentation**, use **Notification sound** for a short chime. Control vibration separately with **Vibrate when a chat needs you** for two short buzzes and **Vibrate when a chat finishes** for one light buzz.
5. If prompted, allow AntiGem notifications in Android. To check the result, send a harmless question, leave the chat and wait for the answer.

A notification can show the start of a reply or a proposed action. If others can see your lock screen, review Android's lock-screen notification privacy settings.

### Answer from a banner or notification

Tap an alert to open the relevant chat. Some requests offer **Approve**, **Deny** or simple question choices directly. Unlock your device if requested. Open the conversation first if you cannot see the complete command, path, website or permission scope. [Review approvals](/docs/using-the-app/chat-controls/#review-a-request-above-the-message-box) for the available choices.

A finished reply can offer **Reply**. Check the title before sending. If another device already answered the request, the alert may disappear. [Jarvis](/docs/power-features/jarvis/) and [Teams](/docs/power-features/teams/) have additional alert preferences.

### The alert is silent or never appears

- Check **Chat notifications** and the individual event switches. Turning off **Notification sound** quiets the chime while keeping the other choices.
- Check the volume for notifications, silent mode and Do Not Disturb. Under **Android sound and pop-up**, inspect Android's status for chat alerts.
- Tap **Android notification settings**. Check both **A chat needs you** and **Chat finished** where Android lists separate channels. Your earlier channel choices may still apply.
- A request already shown on screen can move to the notification shade quietly. Opening that chat won't replay the chime.
- If the agent stopped when you left the app, address the background problem below before relying on a completion alert.

## The ongoing AntiGem notification

This is a separate status notification for local sessions, running commands and work. Look for **AntiGem Terminal & Execution Service** in Android's notification settings. The notification can show a session count, a working chat or an active wake lock. Tap it to return to the main window, or expand it for these actions.

- **Float** opens [floating chat](/docs/using-the-app/floating-chat-and-gemmy/).
- **Acquire wakelock** starts a manual CPU wake lock. **Release wakelock** ends the manual request.
- **Exit** stops the local server, services and terminal sessions. To leave without shutting them down, return with Home.

![Acquire wakelock requests a manual lock. Remember to release it when work ends.](/screens/b11-notice-float.webp "phone")

## Keep working with the screen off

A **wake lock** asks Android to keep the processor available for work. It consumes extra battery. Start with automatic controls and use a short manual timeout for tasks you need to supervise.

1. Open **Settings → Battery & background → Manage battery optimization**. If work routinely pauses, allow unrestricted battery use for AntiGem in Android's prompt or app list. You can return here to restore optimization.
2. Turn on **Keep working with the screen off** for agent replies, Teams work, local generation, Jarvis tasks and Read aloud. The automatic CPU request starts when you leave the app or switch off the display during this work.
3. Set **Automatic timeout** to the time you need. The default is one hour. Work that ends earlier releases its request. Pausing Read aloud also releases its request.
4. Choose **Keep the screen on during work** separately if you want to follow progress visibly. Tap the sun in the chat header, or **⋮ → Screen stays on**, to see what is keeping it lit.

The display timer starts when work begins. The background timer starts the first time you leave or turn the screen off. Returning releases the automatic CPU request without resetting either timer for that same work. You can still lock the screen yourself.

### Keep a separate terminal task awake

Set **Manual wake lock timeout** and enable **Hold a manual CPU wake lock**. You can also tap **Acquire wakelock** in the ongoing notification or run `termux-wake-lock` in the local terminal. When finished, turn the switch off, tap **Release wakelock** or run `termux-wake-unlock`. This releases the manual request. Independent tasks can still hold their own automatic requests.

Automatic and manual timeouts range from one minute to 24 hours. The manual default is one hour. Use the minus and plus controls for precise changes. Above two hours, review the battery and heat warning. **Wi-Fi performance lock** can increase power use. On Android 10 and later, low latency needs Wi-Fi with AntiGem visible and the screen on. A wake lock cannot guarantee a network connection or protect a process from every Android limit.

## When Android stops AntiGem anyway

If every reply stalls only after switching apps, check the phone's app information under **Battery** or **Background power**. Some phones offer additional options, such as **Allow high background power consumption** on vivo. Check whether a VPN, Wi-Fi change or lost connection interrupted the request. Use **Settings → About & help → Troubleshoot** to identify the failing layer.

If only a terminal program or X11 session disappears while many others are active, check for Android child process restrictions.

### Android 12 and newer, the process limit

Start by closing unused sessions and saved work you no longer need running. If the phone still kills child processes, open **Settings → Battery & background → Child process restrictions**. Changing this limit affects every app and can increase memory use and battery drain. Use only a device you control.

- **Open Developer options** leads to Android's system settings. If your phone offers **Disable child process restrictions**, turning it on can help with this specific problem. Turn it back off to reverse the change. Skip this route if your device lacks that system control.
- If you already use [Device access](/docs/power-features/device-access/), connect ADB to this device. Return to **Battery & background**, choose **Check ADB tools** and read the result. **Turn off the limit** asks you to confirm the target device. **Remove the ADB override** clears the related override, including a custom value. Some devices may reset or ignore it.

### Stop all local work intentionally

Save editor changes and inspect active commands before choosing **sidebar → Options → Exit App**. Confirm the scope. A rooted Ubuntu environment follows its own exit choice. Work on a remote PC, server or cloud host can continue independently. Verify and stop it on that host if needed.

When returning after an unexpected stop, reopen the original conversation, check its last reply and look for [queued messages](/docs/using-the-app/message-queue/) before sending again.
