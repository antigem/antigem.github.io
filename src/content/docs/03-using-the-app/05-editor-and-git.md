---
title: Edit, preview and run a file in the IDE
sidebar: Editor and Git
description: Open a folder in the code editor, save changes, fix conflicts and review what changed before committing.
updated: 3.0.0-beta.11
aliases: ["edit code", "editor", "ide", "save file", "preview html", "word wrap"]
---

The **IDE** is AntiGem's code editor. Open it from the page switcher, tap a file path in chat, or choose **Open in code editor** from a file's menu in [Files](/docs/using-the-app/files-and-notes/).

## The project sidebar

1. In the IDE, tap the sidebar icon at the top left or swipe in from the left edge.
2. Tap **Select Project** or the current folder's name. Select a listed folder. To open a different one, choose **Browse / File Manager…**, enter the folder and tap **Open as project**.
3. For a new folder with starter files, choose **+ New Project** and follow [Make a new project](/docs/using-the-app/projects/#make-a-new-project).
4. Check the folder path above the sidebar tabs.

| Tab | Use it for |
| --- | --- |
| **Explorer** | Browse the folder tree and open or create files. |
| **Search** | [Find and replace text](/docs/using-the-app/search-and-replace/) across saved project files. |
| **Git** | [Review changes, commit, switch branches and sync](/docs/using-the-app/git/). |

Tap a folder in **Explorer** to expand or collapse it. Tap a file to open it. Under **FILES**, the **New File**, **New Folder** and **Terminal** buttons work at the project root. For the same actions inside a subfolder, open **⋮** beside that folder. **File Manager** opens the file browser and **Refresh** updates the tree.

![The first button in the header opens Explorer, Search and Git. Tap a file to open it in the editor.](/screens/b11-ide-nav.webp "phone")

### Rename, share or remove

Open the item's **⋮** menu. **Rename** changes the name on disk. **Details** shows the path, permissions and modification date. **Share** appears for files and opens Android's share sheet.

> [!WARNING]
> **Delete** in the IDE file tree permanently removes the file or folder. For a recoverable removal, use **Files → Delete → Move to Recycle bin** when available. **Remove project** beside a manually added project only removes the shortcut.

## Edit and save your first file

Try this in a practice project.

1. In **Explorer**, tap **New File**, enter `hello.md` and tap **Create**. Open the file.
2. Type `# My first page`, press Enter twice and add one sentence.
3. Tap **Preview Markdown** (the eye) to see the heading. Tap **Edit Markdown Source** to return.
4. Tap **Save File** (the disk). Look for **Saved** and check that the star after the tab's name has disappeared.
5. Close the tab with **×**, then open it again from Explorer. The saved text should be there.

**Undo** and **Redo** step through edits in the open file. For code that runs off the screen, choose **⋮ → Word Wrap**. Wrapping changes how a line looks on screen and preserves its actual line breaks.

### Work with several tabs

Tap another tab to switch files. Scroll the tabs sideways to reach more. A star indicates unsaved edits. On closing that tab, **Save & Close** writes the changes first and **Don't Save** discards the edits. Dismiss the dialog to continue editing.

The line above the tabs shows the open file's path. Swipe sideways to read a long path or tap it to copy the full path. For an outside file, **Open folder** can make its parent the active project. Read the confirmation before tapping **Open**. The sidebar, Git and Run now use that folder. Your open tabs stay open, so check which file you're about to change.

If the path says **From another app · not saved to a folder yet**, use **Save As…**, choose a location and confirm the name. This saves a copy of the shared item.

![Use the editor menu to wrap long lines, search or go to a line number.](/screens/b11-ide-edit-menu.webp "phone")

## Find a line or phrase

For an error like `main.py:42`, open `main.py` and choose **⋮ → Go to Line**. Enter `42` and tap **Go**.

For text, choose **⋮ → Find in File**. Type a phrase and use **Previous Match** or **Next Match**. Tap **Aa** to match capitals exactly. **Back** or **Close Find** dismisses the search. For several files, use **Find in files** or the [Search tab](/docs/using-the-app/search-and-replace/).

## Preview HTML, Markdown and images

- For `.html` or `.htm`, tap **Preview HTML**. The preview uses the page's current text, including unsaved edits. Linked CSS, JavaScript and pictures come from the saved files in its folder. Save those files too. To return, use **Edit HTML Source**.
- A Markdown preview also includes the tab's current edits. If the toolbar is greyed out, return to source to save or search.
- Pinch a picture to zoom and drag to move it. Tap **1:1** to return to actual size. **Toggle Background** helps distinguish transparent image areas.
- For SVG, use **View SVG XML Source** to inspect its markup. Use **⋮ → Preview SVG Graphic** in the source view to see the picture again.

A file shared from another app or a historical revision may lack a folder for linked resources. Save a local project copy with its assets before previewing. For a page that needs a server, follow [Build and preview a web app](/docs/guides/build-a-web-app/).

## Resolve an edit conflict

An agent, another editor or Git may change a file while you have it open. A clean tab can reload automatically. A tab with your own edits can show **File modified on disk externally**.

1. Stop the other writer if it's still working. Keep the tab open.
2. If both versions matter, preserve your unsaved text separately. Use Files to duplicate the on-disk version under a different name, and compare the two copies.
3. Tap **Resolve** and check the filename in **File Conflict Detected**.
4. **Overwrite Disk (Keep Mine)** writes your editor text over the other version. **Revert to Disk** drops your unsaved edits and loads the current file from disk.
5. Open the saved file and check its [Git diff](/docs/using-the-app/git/) before resuming work.

## Run a file

1. Open a saved file, such as a `.py` script on a machine with Python installed.
2. Check the ▶ button. **Run Active File** uses the current file's default runner. If a named profile is selected, ▶ runs that saved command instead.
3. Tap ▶ and read the output. You can type into the terminal panel if the program asks for input.
4. Drag the panel to resize it. **Retry** stops the current run and starts the command again. Closing the IDE runner, pressing Back while it is open, or starting another IDE run can stop the current program.

The arrow beside ▶ opens **Run Configurations**. Selecting **Auto: Run Active File**, a custom profile or a suggested command can start it immediately. **Open Run screen** shows the project's commands and current runs. See [Run commands and profiles](/docs/using-the-app/run/) for setup and troubleshooting.

## Git

Open **☰ → Git** to see tracked changes, new files and staged changes. Save your files first. Tap a changed file for the difference between versions. If you see a read-only historical tab, open the current file before editing. The [Git walkthrough](/docs/using-the-app/git/) explains how to stage a specific change and publish it.

## If the editor won't open or save

**IDE Server Offline.** Tap **Retry Now**. Check **Settings → Connections** and **About & help → Troubleshoot**. If only one folder fails, check whether it moved or the host can still read it.

**The file is too large.** Opening a file through the bridge has limits of 5 MiB for text, 2 MiB for binary data opened as text and 15 MiB for supported raster pictures. Incoming Android shares have their own checks. Use a dedicated viewer for larger files. If you see **Non-Text File Warning**, cancel unless you know the file is actually text.

**Save Error.** Keep the tab open. Check the active machine, folder permissions and available space. Read-only Git revisions cannot be saved in place. For a regular file, retry once the connection is restored. If both your draft and the disk version changed, use the conflict steps above.
