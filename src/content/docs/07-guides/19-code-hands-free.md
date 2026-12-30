---
title: "Review a project hands-free with Jarvis"
sidebar: "Code hands-free"
description: "Set up one safe voice request, send it from a headset, check a delegated review and stop listening when you finish."
updated: 3.0.0-beta.11
---

Try this once with the screen unlocked and your project visible. You'll use a sample README to check speech recognition, the selected folder and the agent's response before giving it permission to change anything.

## Prepare the chat

1. Complete [Jarvis setup](/docs/power-features/jarvis/). In **Settings → Jarvis → Agent & model**, choose an agent that works in a regular chat. Confirm its tools in **Setup for this agent**.
2. Enable **Floating button & voice**. Grant microphone permission and use **Voice output → Test voice**. Check your headphones and media volume.
3. Set **Approvals → Approval policy → Ask me each time**. Check the [underlying coding agent](/docs/using-the-app/chat-controls/) for existing automatic grants. Start with files you can safely share with that provider.
4. Open your sample project in the IDE. Identify it by a short, distinct name, such as *Garden guide*. Check **Settings → Connections** if the project is on another machine.

## Try a tap first

Tap the Jarvis orb. Wait for **Listening…** and ask “What is the name of the current project? Only tell me its name.” Check the words shown and tap **Send**. The answer should identify your sample project. If it names the wrong folder, stop and reopen the intended project before continuing.

## Add hands-free controls

1. Open **Settings → Jarvis → Wake Jarvis**. Enable **Hands-free mode** and **Headset button**. Press once to talk or send. Double-tap to wake an idle Jarvis or stop an active one.
2. If you prefer a phrase, choose **Trigger → Wake phrase too**. Check **Wake phrases** and select **Whole phrase** under **Wake phrase matching**.
3. Open **Listening & sending → When to send**. Turn on **Send with a phrase**. In **Send phrases → Edit**, add “Jarvis send it now.” Add a different ending under **Cancel phrases**, such as “Jarvis discard that.”
4. Keep **Send automatically when I pause** off for this exercise. You can now pause to think and use your send phrase at the end. See [Jarvis voice controls](/docs/power-features/jarvis-voice/) for automatic sending and follow-ups.

![The selected trigger determines whether Jarvis waits for a button or a wake phrase.](/screens/b11-wake-page.webp "frame")

## Ask for a review

Wake Jarvis. Speak the following request and finish with your configured send phrase, or press the headset button to submit.

> Start one task on Garden guide. Read README.md. Find a step a new user might misunderstand and suggest a clearer sentence. Quote the original line. Leave the file unchanged and tell me when the review is ready.

Hold the orb and look under **Tasks**. Open the task to check its working folder, file and tool requests. If it asks for access beyond that one review, decline and explain what you wanted. Voice approvals require an unlocked screen. A spoken task can use model credits even if it never edits a file.

## Check the result and close the session

1. Ask “What did the README reviewer find?” Compare the quoted line with the file in your editor.
2. If you want to apply the suggestion, preserve your work first. Ask for a change to that one sentence, then inspect the [Git diff](/docs/using-the-app/editor-and-git/) before keeping it.
3. To stop unfinished work, hold the orb, find the named task and tap **Stop**. Use **Stop all** for the current Jarvis voice request, then check each [delegated task](/docs/power-features/jarvis-tasks/#stop-work-without-losing-track-of-it) separately.
4. Turn off **Wake Jarvis → Hands-free mode** when background listening is no longer needed. To keep Jarvis for typing alone, turn off **Floating button & voice**.

If your words appear but the agent cannot act, use **Check setup again** and confirm the active agent has the Jarvis MCP server. If the microphone never opens, check Android permissions, stop an active voice call and try the orb before investigating headset controls.
