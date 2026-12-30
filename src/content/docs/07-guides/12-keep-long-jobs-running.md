---
title: Keep working when the screen turns off
sidebar: Long jobs and battery
description: Choose the right wake lock, get approval and completion alerts, and recover a task after Android or the network interrupts it.
updated: 3.0.0-beta.11
---

First check what is actually working. A chat reply, a server command and a phone terminal session have different ways to pause or stop. Open **Settings → Connections → Running on** for the agent host. Check **Settings → Terminal** separately for the destination of new shell tabs.

## Before leaving the app

1. **Save work** in the IDE. For a long command you may want to repeat, start it in [Run](/docs/using-the-app/run/). Closing an IDE runner or a terminal tab can stop the program.
2. **Check for approvals.** In the chat, answer pending questions or permission requests. A waiting agent may look idle while it needs your decision.
3. Open **Settings → Notifications & alerts**. Enable **Chat notifications**, then choose **Notify when a chat needs you** and **Notify when a chat finishes**. Allow Android notifications for AntiGem as well.
4. Open **Settings → Battery & background**. Check whether Android optimizes AntiGem. If replies stop when you change apps, tap **Manage battery optimization** and review the Android request. Some phones have a separate Battery or Background power setting in the app's system information.
5. Choose the wake-lock option for the work below. Return to the task once to check that it has started.

## For an agent reply, Teams, Jarvis or reading aloud

Enable **Keep working with the screen off**. This lets AntiGem request that the CPU stay awake during supported work when you switch apps or lock the phone. It can also cover on-device generation. It cannot guarantee a live connection or prevent every Android interruption.

**Keep the screen on during work** controls the visible display while AntiGem is open. Leave this off if you want the screen to sleep.

**Automatic timeout** defaults to one hour and can be set from one minute to 24 hours. The display timer starts when work begins. The CPU timer starts the first time you leave the app or turn off the screen. Returning to the same job releases the automatic CPU lock without resetting the timer. Finishing the work or pausing playback releases its request.

## For a long terminal session on the phone

A **manual CPU wake lock** lets the display turn off while asking Android to keep the processor running. Use it only for the period you need. Longer locks consume more battery.

1. In **Battery & background**, set **Manual wake lock timeout**. The default is one hour.
2. Enable **Hold a manual CPU wake lock**. You can also choose **Acquire wakelock** from AntiGem's ongoing notification or run `termux-wake-lock` in the local Termux shell.
3. Start the command, leave the terminal tab open and switch pages or lock the screen.
4. When finished, release the manual lock from the same setting or notification, or run `termux-wake-unlock`.

The manual timeout applies to all three ways of acquiring the lock. Releasing a manual lock leaves ongoing work and separate automatic requests alone. The app asks for confirmation for timeouts over two hours.

**Wi-Fi performance lock** can increase battery use. On Android 10 and later, the low-latency behavior requires Wi-Fi with AntiGem visible and the display on. It cannot restore a lost SSH session.

![Expand the Android notification to manage the manual lock without interrupting the terminal.](/screens/b11-notice-float.webp "phone")

## Recover a stalled task

| What you see | First check |
| --- | --- |
| A reply paused with a question | Open the original conversation and review its pending approval or question. |
| A chat looks offline but the terminal works | Check the active host and agent. Run **Settings → About & help → Troubleshoot** and read the first failing check. |
| A program stopped when the display slept | Review Android's background-power settings, the appropriate wake lock and its timeout. Check the program's output before restarting. |
| Several terminal or desktop processes disappear together | Review **Battery & background → Child process restrictions**. A memory or process limit can end jobs even with a wake lock. |
| The connection dropped during an upload or command | Reconnect to the same machine and inspect the destination or output before retrying. The first attempt might have completed. |

## When Android stops child processes

Android can separately limit the number of child processes an app starts. A Linux desktop can start many at once. A “killed” message or signal 9 alone does not identify the cause. Check available memory, the application log from the failed program and whether the problem happens only under heavy load.

On supported Android versions the **Child process restrictions** section offers platform-specific help. If you already use [Device access](/docs/power-features/device-access/) with this device, **Check ADB tools** checks the ADB program and lists devices. Only choose **Turn off the limit** after confirming the correct device and understanding that it affects all apps. **Remove the ADB override** clears this override, including any custom value for that setting. Some devices ignore or reset it. These controls address process limits separately from background power restrictions.

## When the work lives elsewhere

For an existing development machine, keep [the connected PC](/docs/power-features/connect-to-pc/) awake and running AntiGem. For longer remote work, [Server mode](/docs/power-features/server-mode/) can run the bridge on a Linux server with `tmux`.

A phone wake lock cannot keep another computer powered on. After the network returns, check the same conversation on its original host. Phone tools, notifications and actions waiting for your approval still depend on the Android app being reachable.
