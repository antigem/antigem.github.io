---
title: Continue a PC chat on Android
sidebar: Continue a PC chat
description: Pick up an existing conversation, check that the project is on the right computer and send a phone file to it.
updated: 3.0.0-beta.11
---

Use this walkthrough when you have a working AntiGem project on a computer and want to continue it from your phone. Choose a small practice project and leave the PC awake.

## 1. Start with a recognizable conversation

On the computer, open AntiGem and choose a coding agent that already works. Open a project you can identify by its files and start a new chat. Ask a read-only question.

```text
Give me a short tour of the top-level folders. Mention the project name.
Leave the files unchanged.
```

Wait for the reply. Remember the conversation title and one filename.

![During first launch, the PC option leads to connection setup after the wizard. You can also connect later in Settings.](/screens/b11-remote-selection.webp "frame")

## 2. Switch the phone to that PC

If this is the first connection, [pair the computer](/docs/power-features/connect-to-pc/#pair-for-the-first-time). The PC needs **Connect phone** open for the code step.

If already paired, save phone work, open the chat sidebar and tap the computer button. Select the PC and confirm **Reopen now**. If the computer button is absent, enable **Settings → Connections → Connect to PC**.

After reopening, check **Settings → Connections → Running on**. It should name the computer. This switch stops agents running on the phone, so finish any important local reply before confirming.

## 3. Continue the same conversation

1. Open the Android chat sidebar. Look up the title from the computer. Clear project, folder or agent filters if it isn't visible.
2. Open the chat. Check the previous reply, the agent and the project path.
3. Ask a follow-up, such as “Which file from your list would help a beginner get started? Explain why.”
4. Check the same conversation on your computer. You should see that follow-up there too.

If you want to use a different project, start a new chat. Selecting a different project in the IDE leaves the existing chat attached to its earlier folder.

## 4. Send a phone file to the project

Use a harmless sample image without private information.

- To ask about the image in chat, choose **+ → Photos** and check the attachment and destination. Choosing the PC chat can copy the file to the computer before you send the message.
- To keep the image at a specific project path, open **Files → Phone** and choose **⋮ → Copy** on the image. Switch to the computer tab, open the project folder and tap **Paste**. Confirm the path in Files. You can now use **+ → From workspace** to reference the copy.

For transfers in the other direction, see [Move and share files](/docs/using-the-app/moving-files/).

## 5. Confirm where the terminal opens

For a machine that explicitly allows shell access, use **Settings → Connections → Connect to PC → Open terminal on PC**. Type `pwd` and compare the path with the intended machine. New tabs can start in the account's home folder. Use the project's **IDE → Explorer → Terminal** action to open its folder.

If the PC allows chat only, the phone can still have its own terminal. Check **Settings → Terminal** for **New tabs open in…** before installing or starting a tool.

## 6. Switch back or reconnect

Tap the sidebar computer button and choose the offered **Use this phone** or **Use my server** option. Confirm **Reopen now**. Your local or server chat list returns and the PC retains its work.

If Wi-Fi drops while waiting for a reply, reconnect the original PC and choose **Retry**. Open the chat and check its latest messages and pending approvals before repeating the request. If the PC is saved but its SSH login failed, follow [PC connection troubleshooting](/docs/power-features/connect-to-pc/#troubleshooting).
