---
title: "Try a screen description safely"
sidebar: "Check Android Automation"
description: "Use a harmless screen to check what the agent can see before allowing any interaction."
updated: 3.0.0-beta.11
---

For occasional help, take a screenshot yourself and use [Add to chat](../03-using-the-app/13-attachments.md) after reviewing it. That workflow doesn't need ongoing screen control.

## Check a connected agent

1. Complete [Android Automation setup](../05-power-features/08-android-automation.md) and choose the agent you connected.
2. Close private messages and dismiss sensitive notifications. Prepare an empty calculator or another harmless sample screen. Avoid account pages.
3. Ask the agent to wait a few seconds while you switch apps. For example, send the request below and open Calculator.

> Wait five seconds. Use Android Automation only to describe the currently visible screen. Do not tap, type, swipe or change anything. Stop after the description.

4. Compare the reply with your screen and expand the tool step. A plausible guess without a successful tool result does not confirm access.
5. Stop if the agent requests wider access than expected. Decline unrelated prompts. Return to the app and disable unneeded grants.

The optional `/automation` command expands to instructions. It doesn't set up the service or add tools. For a web page inside AntiGem, the [Browser MCP](../03-using-the-app/08-browser.md) can be a narrower choice.

![Check the service is running before retrying the agent connection.](/screens/b11-automation.webp "frame")

## If the screen looks wrong

A captured image can be blank on a protected page. Choose a non-sensitive example. If the agent describes the chat itself, check whether you switched in time and which display had focus. If there is no Android tool entry, reopen the agent's server list and check its status.

[Stop and disconnect](../05-power-features/08-android-automation.md#turn-access-off)
