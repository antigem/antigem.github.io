---
title: "Add files, pictures and links to a chat"
sidebar: "Attachments & Android sharing"
description: "Choose between sending a copy, letting an agent work with the original, or sharing a selection from another Android app."
updated: 3.0.0-beta.11
aliases: ["share files", "add images", "add image", "attachments", "upload files", "share to chat", "android share", "add screenshot", "attach file", "from workspace", "share from outside"]
---

In an editable chat, tap **+ → Add to chat**. First check the active chat and project. When you work on a connected PC or server, files you attach can leave this phone as soon as you select a destination.

![Choose Files to copy from the device, or From workspace to reference a file already on the host.](/screens/b11-composer-plus.webp "phone")

## Choose how to share a file

| You have | Choose | What the agent receives |
| --- | --- | --- |
| A scene in front of you | **Camera** | A photo you take now. |
| A screenshot or photo on this device | **Photos** | An image for a model that can read images. Large pictures may be resized. |
| A document on this device | **Files** | A copy uploaded to the agent's host. |
| A file already on the host | **From workspace** | A reference to the original file. An agent with write access could change it. |
| A file or folder in this project | Type `@` and part of its name | A path inserted into your message. |

Use a copy if you want to keep the original untouched. To discuss only part of a [PDF](/docs/using-the-app/pdf-reader/), share an image of that page or area. For audio, see [Voice notes and transcription](/docs/using-the-app/voice-and-audio/).

### Send a screenshot or photo

1. Tap **+ → Photos** and choose a screenshot, or **Camera** and take a photo. You can also paste an image into the message box if your keyboard supports it.
2. Tap the attached picture to inspect it. Check corners for account names, keys, notifications or other private details. Use **×** to remove the wrong picture. Crop a private image in your gallery before sharing.
3. If you see a warning that your model can't read images, tap it and pick a model with image support.
4. Add a specific question, such as “Which field on this screen needs my project folder?” Wait for preparation to finish and tap **Send**.

AntiGem keeps up to 16 MB of encoded image previews in a draft. Additional resized pictures can be copied to the host as files. An agent that can read inline pictures may lack a tool to open those files. Send smaller groups if a picture was missed.

### Upload a copy with Files

1. Tap **+ → Files**. Choose the document in the Android picker.
2. Wait for **Preparing attachment…** and any upload progress to finish. Tap the attached name to check it. Use **×** to remove the item from the draft.
3. Say what you want done, for example “Extract the three deadlines from this file and list the page for each.” Send once the file is ready.

Removing an attachment from a draft doesn't guarantee that a copy already transferred to the host is erased. Choose the destination carefully before uploading.

### Share the original with From workspace

1. Confirm the machine and project in the chat header and **Settings → Connections**.
2. Tap **+ → From workspace**. In **Attach files**, browse to the file on the agent's machine, select it and tap **Attach**.
3. Check the name and tell the agent whether you want it read or edited. For a review, choose a [restrictive permission mode](/docs/using-the-app/chat-controls/) before sending.
4. Leave the file in place until the task ends, especially if you queue the message.

This saves upload time for large files. A reference still needs a readable file and an agent capable of accessing that format. A text-only on-device chat can work with an excerpt pasted directly into the message.

![Choose a folder on the active host. Here the projects folder is under Home.](/screens/b11-from-workspace.webp "phone")

### Mention a project file with @

Type `@read` where the name should go. Pause briefly and tap a matching result such as `README.md`. Include a slash, as in `@src/menu`, to narrow by path. AntiGem inserts the project-relative path when possible. Finish your question around it.

If nothing appears, type more than the bare `@`, check that the chat has a project and wait for its host to reconnect. Antigravity cloud chats lack local project suggestions. Tap Back to close the suggestions.

## Share from Gallery, Files, a browser or another app

1. In the other Android app, select the text, link, screenshot or files. Tap **Share → AntiGem**.
2. On the received-items screen choose **Add to chat**. Tap a screenshot for a full-size preview. Uncheck any files you want to leave out. Edit **Message** to add your question.
3. Pick **Current** to continue the open conversation, type a title or project in **Find a chat or project**, or choose an agent under **New chat**. Swipe the row for more agents. **Use a chat preset** opens a [reusable draft](/docs/using-the-app/chat-presets/) with the same selected files.
4. Choosing the destination starts copying the files to that host. Check the model, project, message and attachment chips before tapping **Send**. If you had an unsent draft, your earlier text stays above the shared text.

A shared link is text. If the agent cannot open the webpage, paste the relevant public excerpt or use the [browser](/docs/using-the-app/browser/) with the appropriate tools. For links with private access tokens, remove the sensitive part before sharing.

:::gallery
![Long-press the file in Android Downloads and tap the Share icon in the toolbar.](/screens/b11-android-select.webp "frame")

![Tap AntiGem Beta in the Android share sheet.](/screens/b11-android-share.webp "phone")
:::

[See a PDF shared from Android Downloads, including the file preview and draft](./30-moving-files.md#share-into-antigem-from-gallery-files-or-another-app).

### Save or edit a shared file without sending it

For a single text file, choose **Open in code editor**. Use **Save As…** in the editor to keep a copy. For Markdown you may also see a rendered **Preview**. Use a suitable viewer for binary files. Saving them from a text editor can damage the contents.

Choose **Save to a folder…** or **Save all to a folder…** to put the files in a chosen location. Pick the destination and **Save here** when shown. Check the saved path and any failure count before retrying. Use **Show in Files** or **Open in IDE** where available.

## Use Screenshot & ask

On Android 11 or later, **Screenshot & ask** can capture the current unlocked screen if **AntiGem Android Automation** is already active in Accessibility. That service has wide access to your screen. For a single screenshot, Android's own screenshot and **Share → AntiGem** work without enabling it.

1. Add AntiGem's **Quick actions** tile to Android Quick Settings.
2. Open the screen you want help with. Tap the tile and choose **Screenshot & ask**. Protected windows may be blank or unavailable.
3. Check the captured image. Choose **Add to chat**, select the destination and add your question. Send after reviewing the draft.

To change what the tile does, open **+ → Quick actions** in chat or hold the Jarvis orb and choose **Quick actions**. Under **Quick Settings tile opens**, choose the menu itself or a shortcut. [Android Automation](/docs/power-features/android-automation/) explains the access and how to turn it off.

## Fix a failed attachment

- **Failed · Retry** means the attachment needs another attempt. Reconnect to the original host, confirm the source file is still available, then tap the failed chip. If access has expired, remove it and choose the original file again.
- **A chat is missing from the share list.** Try its title or part of the project name. Archived or read-only chats are excluded from the search. Unarchive a writable chat or choose another one.
- **The share returned to the destination picker.** Let the chat finish loading, check its connection and choose it again. Finish or cancel a previous share before starting another.
- **The document reached the chat but the agent can't read it.** The model may need a compatible tool. For a picture, use **Photos** and an image-capable model. For PDFs, [share a specific page](/docs/using-the-app/pdf-reader/). Claude Code rejects audio and video attachments in this chat. Try dictation or an excerpt instead.
- **The connection dropped.** Check [offline queue limits](/docs/using-the-app/message-queue/) before retrying a large upload. Leave the originals in place until delivery is confirmed.
