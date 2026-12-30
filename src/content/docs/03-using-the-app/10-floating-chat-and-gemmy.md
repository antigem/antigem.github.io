---
title: "Open chat over another app"
sidebar: "Floating chat & Gemmy"
description: "Use Float to check a reply, open the editor in the same window or reach a waiting chat from a pet."
updated: 3.0.0-beta.11
aliases: ["floating chat", "float"]
---

When you're reading something in another app, expand AntiGem's ongoing notification and tap **Float**. A chat window opens over what you were doing. Tap the space outside its card to return to the other app.

## The floating chat

1. Open AntiGem once and check that your conversation is available. Leave with Home.
2. Pull down the notification shade. Find **AntiGem**, expand it and tap **Float**. Tapping the body of the notification opens the main app instead.
3. Confirm the chat title and project. Open the sidebar if you need another conversation. You can read an answer, review an approval or send a follow-up here.
4. Open **⋮ → Minimize to Bubble** or tap outside the card to dismiss the window. To reopen it, use **Float** again. Use **⋮ → Open Full Screen** for the main Android window.

Closing the floating window leaves the task running if the host and background service remain available. Use [Stop](/docs/using-the-app/chat/#stop-a-reply) to interrupt a reply. To attach a screenshot of the other app, use [Share → AntiGem](/docs/using-the-app/attachments/). Opening a window by itself does not send a screenshot.

### Switch to the editor, terminal or browser

Open **Settings → Chat & navigation → Header shortcuts**. Enable **IDE**, **Terminal** and **Web Browser** as needed. In a floating chat, use the visible shortcut or **⋮** to open one inside that window. Back follows the pages you visited there.

Use **Open Full Screen** for other pages such as **Files**, **Notes & To-dos** or **Run**, and for the normal bottom navigation bar. If a long draft fills the window, tap **Shrink the text box** to restore the header. In a narrow window, swipe the message box's action row or open its **⋯** menu.

:::gallery
![Expand the ongoing notification and tap Float.](/screens/b11-notice-float.webp "phone")

![The floating conversation appears over the launcher. This is a sample chat.](/screens/b11-float-active.webp "frame")
:::

## The floating switcher

A pill or small handle along the screen edge switches pages inside AntiGem. To reposition it, drag it or open **Settings → Chat & navigation → Navigation pills → Position & lock**. If it keeps covering your text, enable **Keep above the input box**. [Navigation settings](/docs/using-the-app/main-screen/#adjust-the-floating-switcher) covers the side handle, lock button and two-finger gesture.

## Gemmy

Gemmy is a companion you can use as a shortcut to a chat. A pet can react to tasks, alert you to a waiting question and appear outside AntiGem if you choose.

### Open a waiting chat by double-tapping your pet

1. Open **Settings → Appearance → Pets**. Turn on **Show pet**, then choose a companion in **My pets**.
2. Open **Outside the app → Show over other apps**. If **Allow** appears, tap it, select AntiGem in Android's permission screen and allow display over other apps. This permission is for keeping the pet visible outside the app.
3. Set **When** to **Always** or **While an agent works**. Choose **Double-tap → Floating window**.
4. Leave AntiGem while a chat is active. Double-tap the pet. The shortcut favors a chat waiting for your answer, then a working chat. To choose a different one, open the sidebar.
5. To change the shortcut, choose **Open in AntiGem** for the full app or **Nothing (spin)** to keep the animation alone. Turn off **Show over other apps** to keep the pet inside AntiGem.

You can also hold the pet over another app. Choose **Open chat** or **Float** on a chat entry when offered. To speak with [Jarvis](/docs/power-features/jarvis/), choose **Talk** or set **Double-tap → Talk to Jarvis**. Enable **Turn on Jarvis** and **Floating button & voice** and grant microphone access when requested. End an existing voice call first.

### Find a missing or motionless pet

- If you used **Hide**, reopen AntiGem and check **Settings → Appearance → Pets → Show now**.
- If the pet disappears when the keyboard opens, check **Behavior → Hide while typing**.
- If it leaves shortly after a task finishes, check **Outside the app → When**. **While an agent works** shows it only around active work.
- If the pet goes still, check **Power → Goes still after**. Use **Try action** on a pet's customization page to preview a reaction. See [Pets](/docs/power-features/pets/) to import, customize or change a pet.

### The Float button is missing

Look for the persistent service notification with the session count. Individual chat completion alerts have different actions. Open AntiGem, check Android's permission for notifications, then expand the service notification. If the service disappears after leaving the app, see [Background work and notifications](/docs/using-the-app/background-and-notifications/).
