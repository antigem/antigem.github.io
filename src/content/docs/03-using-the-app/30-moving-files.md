---
title: Copy, move and share files
sidebar: Move and share files
description: Transfer files between a phone and a computer, unpack a ZIP or bring a document in from another Android app.
updated: 3.0.0-beta.11
aliases: ["copy files", "move files", "zip", "unzip", "extract", "file transfer"]
---

Start in **Files** for things already on the phone or a connected machine. Start in the other app's **Share** menu for a photo, link or document you have open there.

## Copy files between folders or machines

Imagine you want to copy two pictures from your phone's Downloads folder into a website project on a connected PC.

1. In **Files**, choose the **Phone** tab, open **Places → Download** and find the pictures.
2. Long-press the first picture, then tap the second. Check the selected count. To work with a single file, its **⋮** menu works too.
3. Tap **Copy**. If you want to move the originals, choose **Cut**. For an important transfer, copy first and check the destination before deleting anything.
4. Tap the PC tab, open the website project and enter its `images` folder. Use **+ → Folder** if you need to create it.
5. Check the destination path and tap **Paste**. Wait for the completion message. Open a copied image on the destination to confirm it arrived.

The same steps work in the other direction. On a single machine, navigate between folders directly or use **Open folders in tabs** to keep both locations open. To choose a destination in one operation, use **⋮ → Copy to…** or **Move to…** and then **Copy here** or **Move here**.

### Resolve duplicate names

| Choice | What happens |
| --- | --- |
| **Keep both** | Keeps the original at the destination and numbers the incoming copy, such as `logo (1).png`. |
| **Skip** | Leaves existing items alone. Look for skipped originals in the source folder. |
| **Replace** | Deletes existing items with the same names first. This can include an entire folder. |

A transfer can partly succeed. If the result says some items failed, compare both folders before you try again. During a move between machines, AntiGem tries to remove each original after copying it. If removal fails, both copies can remain.

:::gallery
![Long-press the first item and tap others. Check the selection count.](/screens/b11-file-multi.webp "frame")

![Open More for the destination picker or a ZIP archive.](/screens/b11-fm-multi-actions.webp "phone")
:::

## Share a file out of AntiGem

1. Tap the file's **⋮ → Share**, or long-press to select several files and tap **Share**.
2. If the files are remote, let AntiGem prepare them on your phone.
3. Check the names and the recipient in Android's share sheet before continuing.

A share sends files. A folder selected alongside regular files can be left out. For a folder, make a ZIP first.

## Compress and extract archives

To send a folder with all its contents, review it for private files first. Hidden files such as `.env` can contain secrets even when Files hides them.

1. Open the parent folder. Tap **⋮ → Compress to ZIP** on the folder you want to send. For a selection, use the selection menu.
2. Check or change the ZIP name and tap **Compress**. Look for the resulting file in the current folder.
3. Tap its **⋮ → View contents** to review the entries, then **Share** the ZIP.

To unpack an archive, review the names and unpacked size in **View contents**. A plus sign beside the file count can indicate a partial listing. Choose **Extract here** for a new folder beside the archive, or **Extract to…** to select a destination on the same machine. Tap **Open** on the completion message.

The **Phone** tab beside a PC or server supports ZIP for archive browsing and extraction. The host side also handles formats such as `.tar`, `.tar.gz` and `.tgz`. To unpack on another machine, copy the archive there first.

![For an archive choose View contents to inspect the files before extracting.](/screens/b11-zip.webp "phone")

## Share into AntiGem from Gallery, Files or another app

Open your item in the original Android app. Choose **Share → AntiGem** or **Open with → AntiGem**. Look at the preview before choosing where the item should go.

### Ask about the item in chat

1. Tap **Add to chat**. Tap a screenshot to inspect it at full size. Uncheck files you want to leave out.
2. Edit the message. Choose the current chat, search for another chat or project, or start a new chat with a chosen agent. You can use a saved chat preset.
3. Check the destination carefully. Selecting a chat can start copying attachments to its host before you press Send.
4. Review the draft and attachment chips. Existing draft text stays above the shared message. Wait for transfers to finish, then send.

If you shared a screenshot containing private details, go back and make a redacted copy before selecting a destination. For an original file already in your project, **+ → From workspace** in chat can reference it directly. A coding agent may be able to modify that original.

### Edit or read a single file

- For text, **Open in code editor** creates a draft. Use **Save As…** in the IDE to give it a name and folder.
- For Markdown, tap **Preview** to read the formatted document.
- For an image, choose **View in IDE** if offered. For a PDF, tap **View in AntiGem**. For audio, choose **Play in AntiGem**.

If a file is too large for direct editing, save it to a folder and choose an appropriate viewer. Opening a binary file as text can damage it if you save changes.

### Save files without sending a message

1. Select **Save to a folder…** for one item or **Save all to a folder…** for several.
2. Browse to the destination on the machine where your agents run. Check **File name** for a single file. Pick an unused name if a replacement warning appears.
3. Tap **Save** or **Save here**. Check how many succeeded and review any failures.
4. Use **Show in Files** to inspect the destination. **Open in IDE** may also be available for one file.

:::gallery
![Choose Add to chat, open the document or save a copy.](/screens/b11-incoming-share.webp "frame")

![Confirm the selected attachments and pick a conversation or a new chat.](/screens/b11-share-choice.webp "frame")

![Review the draft. The cross removes the attachment before sending.](/screens/b11-share-draft.webp "phone")
:::

## Open AntiGem files from another Android app

For ongoing work with an Android editor, let it pick a file in your local Linux home.

1. In AntiGem, open **Settings → Data & recovery → File picker** and enable **Show AntiGem in the file picker**.
2. Check **AntiGem home**. If the environment is missing, install it first. With a configured Ubuntu home, **Show Ubuntu's home** adds **AntiGem Ubuntu**.
3. In the other app, choose **Open**, **Attach** or **Save as**. Open the Android picker's **☰** menu and tap **AntiGem** or **AntiGem Ubuntu**.
4. Select only the file or folder that app needs. An app with write access can change the files you select.

Keep **Show hidden folders** off unless you specifically need them. These folders can contain sign-ins, keys and scripts that run when a shell starts.

Some manufacturer file managers only list their own storage. Try the Android picker inside another app, or **Open in Files** in AntiGem's File picker settings. This setting makes local folders available to the system picker. AntiGem's own access to shared phone storage is controlled separately by Android.

## Recover from a failed transfer

- **No Paste button** — Return to the original item and choose **Copy** or **Cut**. **Copy path** puts text on the Android clipboard. Check you are in the full Files screen.
- **Cannot copy a folder into itself** — Choose a destination outside that folder and all its subfolders.
- **Cannot read file** — Check access to the original, then share it again from the source app. Some apps grant access only for the current share.
- **Upload failed or connection changed** — Reconnect under **Settings → Connections**, refresh Files and reselect the destination. Check the free space on the receiving machine in [Storage Analyzer](/docs/using-the-app/storage-analyzer/).
- **Wrong destination or duplicate copies** — Compare names, sizes and contents. Keep the known good copy. Use the [Recycle bin](/docs/using-the-app/recycle-bin/) when removing an unwanted duplicate.
