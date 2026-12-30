---
title: Find, open and organize files
sidebar: Files and notes
description: Browse a project, search subfolders by name, view media, show hidden files and change how a file opens.
updated: 3.0.0-beta.11
aliases: ["files", "file manager", "file explorer", "hidden files", "open with", "show hidden files"]
---

Open **Files** from the navigation bar, floating switcher or Pages overview. This is AntiGem's file manager. **Notes** is a separate page for [notes and to-do lists](/docs/using-the-app/notes-and-to-dos/).

| I want to… | Start here |
| --- | --- |
| Get a file into AntiGem or copy it to another device | [Move and share files](/docs/using-the-app/moving-files/) |
| See what's filling a folder or disk | [Storage Analyzer](/docs/using-the-app/storage-analyzer/) |
| Recover an accidental deletion | [Recycle bin](/docs/using-the-app/recycle-bin/) |
| Find text inside project files | [Search and replace](/docs/using-the-app/search-and-replace/) |
| Work on a folder in chat | [Choose a project](/docs/using-the-app/projects/) |

## Browse the right machine

**Places** is the storage icon beside the path. Tap it to jump to your home, a storage drive, **Projects**, **Favorites** or **Recent**. The available folders depend on where you're connected. A drive can show its free space beside its name.

- **Working on this phone** gives you the Linux environment's home, plus accessible shared storage. To browse two folders at once, tap **Open folders in tabs** in the top bar. Tap **+** in the tab row for another tab, then navigate to a different folder. **Turn off tabs** keeps the folder currently on screen.
- **Connected to a PC or server** gives you separate tabs for that machine and **Phone**. Use the tab row's **+** to choose which side to browse. A download from your Android browser will usually be under the phone's **Download** folder.
- **Using Ubuntu** gives you paths inside that environment. Check the path and mounted folders before changing anything. A shared folder can point to real files on the phone.

Tap a folder to enter it. Tap a name in the path bar to go up to that level. Long-press a name in the bar to copy the current folder's path. Use **Back** to retrace your navigation. Tap **⋮ → Refresh** or pull down to see changes made elsewhere.

To find the same location next time, tap **⋮** on a file or folder and choose **Add to favorites**. Open **Places → Favorites** to return. Tap the star there to remove the shortcut. The item stays in its folder.

:::gallery
![Tap the location icon at the left of the breadcrumbs to open Places.](/screens/b11-file-places.webp "frame")

![The folder button at the top reveals tabs. Tap the plus in the tab row for another location.](/screens/b11-fm-tabs.webp "phone")
:::

## Search all subfolders

Suppose you downloaded a logo and remember only the word “logo.”

1. Open **Places**, then choose the folder where you want to start. A smaller starting folder makes the search quicker.
2. Tap **Search** and enter `logo`. Typing filters names in the current folder.
3. Press the **Search** key on your keyboard to search **All subfolders**. Wait for the search to finish before deciding a file is missing.
4. Tap a match to open it. Use the item's **⋮ → Details** to check the full path if several have the same name.

If the results say there are more matches, start in a smaller folder or use a more specific name. To search for a phrase inside files, use **IDE → ☰ → Search**.

![The highlighted All subfolders option searches deeper than the current view.](/screens/b11-file-search.webp "phone")

## Show hidden files and change the view

Open the **⋮** menu at the top of the folder. **Show hidden files** reveals names beginning with a dot, such as `.gitignore` and `.env`. If the message says **Only hidden files here**, this switch is the first place to look. Hide these again before showing someone your screen.

Choose **Sort & view…** to sort by **Name**, **Date modified**, **Size** or **Type** and choose a direction. Turn on **Folders first** to group folders together. Use the list/grid icon in the top bar to switch layouts. Turn off **Image thumbnails** when you want to avoid displaying private pictures.

:::gallery
![Tap the three dots at the top right to work with the current folder.](/screens/b11-file-options.webp "frame")

![Choose the order and layout. Scroll for more file display options.](/screens/b11-sort-view.webp "phone")
:::

## Create a file or folder

1. Open the destination and check its path.
2. Tap the round **+ → Folder**. Name it `drafts` and choose **Create**.
3. Open **drafts**, then choose **+ → File**. Include the extension, for example `ideas.md`.
4. Tap the new file and choose **Code editor**. Type a line and tap **Save File**. Reopen it with **Preview** to see the formatted Markdown.

The folder menu also has **New folder** and **New file**. If **+** is missing, close search or clear your selection. For starter code, choose **Project from template** on the agent's machine.

## Opening files

Tap a file to see choices for its type. On the agent's machine, use **⋮ → Open in code editor** to jump straight into the [IDE](/docs/using-the-app/editor-and-git/). To open a whole folder as an editor project, enter the folder and choose **⋮ → Open this folder in IDE**.

| Type | What to choose |
| --- | --- |
| Code, configuration, plain text | **Code editor** to edit and save on the current host. |
| Markdown (`.md`) | **Preview** for rendered text, **Code editor** for the source. |
| PDF | **View in AntiGem** to read it or ask about a page. Use **Open in PDF reader** for protected files. |
| Image | **View in AntiGem** to zoom, save or share. **Open in gallery** uses an Android app. |
| Audio or video | **Play in AntiGem** or choose a player on the phone. Audio can keep playing through its notification. |
| ZIP or another supported archive | **View contents** to inspect names before extracting. |
| Mini App (`.agapp`) | **Install mini app** opens the [Mini App review](/docs/power-features/mini-apps/). Check its developer and permissions. |
| Android package (`.apk`) | **Install app** opens Android's installer. Only install software from a source you trust. |

The remote **Phone** tab has fewer editor choices. [Copy the file](/docs/using-the-app/moving-files/) onto the host first if you need to edit it there. Opening a remote file in another Android app may require downloading a copy.

### Change the default app

Choose **Always open .… files this way** only when you want the same action for that extension. For a one-time exception, use the file's **⋮ → Open with…**.

To reset AntiGem's remembered choices, open the folder menu **⋮ → Sort & view… → Forget "always open with" choices**. The number shows how many choices will be cleared. Android may still have its own default for an external app.

:::gallery
![Choose Open with from the file's own menu.](/screens/b11-item-options.webp "frame")

![Open an HTML file in the editor or choose another app. Leave Always open unchecked to ask each time.](/screens/b11-fm-open-with.webp "phone")
:::

## Rename, duplicate or inspect

Open the item's **⋮** menu. Swipe the row of quick actions sideways on a narrow screen.

- **Rename** changes the name in the same folder. Keep the extension unless you mean to change it. Renaming `photo.png` to `photo.jpg` does not convert the image.
- **Duplicate** creates another copy alongside the original. Use this before making experimental edits.
- **Copy path** copies the address. **Copy** prepares the item to paste into another folder.
- **Details** shows the location, size, modification time, access and permissions. For a link, look at **Links to**. For the folder you are in, choose **⋮ → Folder details**.
- **Executable** appears for files on the host. It sets Unix permissions to `755` when on and `644` when off. Both modes can broaden who can read the file. Leave private files and credentials alone.

## Fix a file that won't open

**Files are not available.** Read the message below the heading. Tap **Retry** or **Go home**. If other host folders fail too, check **Settings → Connections**, reconnect to the same host and reopen Files. If the bridge reports an outdated version, update and restart the bridge on that machine.

**The phone tab asks for access.** Tap **Allow** if you want to grant shared-storage access. Return to Files and refresh. If only the SD card is missing, reconnect it and reopen **Places**.

**The editor shows binary data or a size warning.** Cancel and use a viewer for the actual file type. Saving binary data as text can damage the file. For size limits, see [Editor and Git](/docs/using-the-app/editor-and-git/).

**A file disappeared after an operation.** Check the path on both sides and any renamed duplicates. If you used **Delete**, open **Places → Recycle bin** on the original machine.
