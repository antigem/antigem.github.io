---
title: "Connect Android Automation"
sidebar: "Android Automation"
description: "Check screen access, connect a selected agent, try a harmless screen description and turn access off."
updated: 3.0.0-beta.11
aliases: ["automation", "accessibility", "virtual screen", "android automation"]
---

For one screenshot, use Android's normal screenshot and Share actions. **Android Automation** is for ongoing interaction. It can expose visible messages, screen content and actions to the selected agent and its provider. Close private apps and notifications first. Use a dedicated test screen.

![Read the service warning. Use Open Accessibility to check Android's permission.](/screens/b11-automation.webp "frame")

## Set it up

1. Open **Settings → Device tools → Android Automation**. Read the capabilities and tap **Open Accessibility** if you need them.
2. In Android Settings look under installed or downloaded services for **AntiGem Android Automation**. Review Android's warning. Enable the service only if you installed a trusted build and intentionally want this access.
3. Return to AntiGem. Check the service is running. If the page shows **Not running**, check whether Android stopped the service after an update. If it shows **Not allowed**, review Android's service permission.
4. Use **Connect an agent**. In that agent's **MCP servers** choose the **Android** preset and review the server entry. Save or add it as shown. Open a new chat for the same agent.
5. Try the [screen-description exercise](../07-guides/07-let-the-agent-use-your-phone.md) on a harmless page. Leave shell access off for this exercise.

On Android 13 and later a restricted-setting warning may apply to downloaded apps. Read [Android's restricted settings guidance](https://support.google.com/android/answer/12623953?hl=en) before deciding. Never allow this because an unknown caller or message asked you to. Respect device policies. You can share a reviewed screenshot instead.

### Screenshots

On Android 11 and later accessibility can provide screenshots. Protected windows may appear blank. Do not try to reveal protected content. **Screenshot & ask** also needs an unlocked screen. Always inspect the preview before choosing a chat.

### Shell access (optional)

[Device access](./07-device-access.md) is separate. Some advanced tasks need a working shell connection. Don't configure it merely because the agent cannot find its Android MCP connection.

## Virtual screen

A virtual screen opens supported apps on another display on this phone. It needs Android 11 or later and an available shell method. It is not a privacy or isolation boundary.

1. Check the connection in **Device access**.
2. In **Android Automation**, review **Use a virtual screen**, **Size** and **Stop after idle**, then tap **Open virtual screen**.
3. Try a non-sensitive app. Check which display actually has focus before typing. Some apps return to the phone display.
4. If the display pauses when the phone sleeps, wake the phone and try again. Android may have refused a separate display group. Keyboard focus may move too.
5. Save work. Use **Stop** in the notification when done. Stopping the virtual screen can close apps running on it.

![An optional virtual screen needs shell access. Connect an agent appears farther down the page.](/screens/b11-virtual.webp "frame")

## Turn access off

Stop the current task, check pending actions and disable the Android MCP entry for each agent you connected. Use **Turn off in Accessibility** to stop the phone service. Disconnect any temporary shell or debugging session separately.

## Troubleshooting

If the agent says the tool is missing, check the active agent, its server list and the service state. If the tool reports a different screen, check focus and virtual screen selection. If the phone is locked, unlock it yourself. Never put unlock codes or passwords into a chat.
