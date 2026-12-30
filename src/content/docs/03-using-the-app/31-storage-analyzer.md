---
title: Find out what is using your storage
sidebar: Storage Analyzer
description: Analyze one folder or a whole drive, compare scans, inspect Termux packages and choose what to keep.
updated: 3.0.0-beta.11
aliases: ["disk space", "storage analyzer", "space analyser", "analyze this folder", "analyze folder", "large files", "clear storage", "disk full"]
---

Start with the folder that's giving you trouble. If a project suddenly gets much larger after installing tools, **Analyze this folder** tells you which parts grew. A scan leaves the files in place.

## Analyze this folder

1. Open **Files**. Check the active tab and enter the project, Downloads folder or other folder you want to inspect.
2. Tap the top **⋮ → Analyze this folder**. The analyzer follows the current tab. Check the machine and path at the top.
3. Wait for the scan to finish. The progress view shows the entries visited and where it is looking. **Cancel** stops the scan. **Scan again** starts over.
4. Open **Largest folders** to find the largest subdirectory. Tap a folder to scan inside it. To inspect a single large item, open **Largest files** and tap its name.
5. Check the item's full path, date, size and location. Tap **Show in Files** to visit the folder and inspect its contents. Use **Back** to return to the previous view.

For example, if `pocket-list` takes 500 MB and `pocket-list/node_modules` takes 470 MB, most of the space belongs to installed packages. You can keep the source and dependencies while deciding whether you still need that project offline.

:::gallery
![Find Analyze this folder under Open this folder in IDE.](/screens/b11-file-options.webp "frame")

![The path above the tabs confirms that only pocket-list was scanned.](/screens/b11-files-analyze.webp "frame")
:::

## Scan the whole phone or a connected machine

Open **Files → Places → Storage Analyzer** or **Settings → Data & recovery → Storage Analyzer**. Swipe across the location choices at the top and select the one you need.

| Location | What you can inspect |
| --- | --- |
| **AntiGem · Termux** | Your local Linux home, projects, tools and package files. |
| **Internal storage** | Shared files such as downloads, photos and videos. Tap **Allow** if Android requests access and you want to include them. |
| SD card | Files on that mounted drive. Reconnect the card if it disappears. |
| Ubuntu | The Linux installation. Scans skip virtual filesystems and mounted phone folders. Scan shared phone storage separately. |
| Connected PC or server | The host's home folder. To inspect a configured workspace, open it in Files and use **Analyze this folder**. |

On a remote connection, use the **host** tab to start a host scan. The phone and host each have their own available space. Freeing space on a PC will not fix a full phone.

:::gallery
![Select the drive first. Space on disk can differ from the logical size of its files.](/screens/b11-analyzer.webp "frame")

![Largest files shows the path and size. A lock indicates protected items.](/screens/b11-analysis-largest.webp "frame")
:::

## Read the results

- **Overview** shows the space used, the number of entries, the logical size and space available on the drive. Below the breakdown, **Folder contents** lists large items directly in this folder.
- Tap a category such as **Project dependencies**, **Build outputs**, **Caches**, **Models**, **Videos** or **Archives** to inspect items of that kind. Use **Back** to clear the category.
- **Largest files** shows individual files. **Largest folders** includes subfolders, so a parent can include the same space as a child below it. Avoid adding those rows together.
- **Storage map** draws larger blocks for larger items. Tap a block to explore. The ranked lists and map show a selection of top items. Use Files to find a small item that doesn't appear.

**Space on disk** counts allocated storage. **File size** describes the data a file represents. They can differ because a drive stores data in blocks, and several names can refer to the same stored file. The analyzer counts linked copies once for disk usage. **Available on drive** reflects the entire drive, including data outside the scanned folder.

:::gallery
![Tap a block to explore that part of the scan.](/screens/b11-analysis-map.webp "frame")

![What grew needs a previous scan of the same location.](/screens/b11-growth.webp "phone")
:::

## See what grew since last time

1. Let one scan finish completely.
2. Return to the **same location and folder** later. Tap **Refresh** to complete a second scan.
3. Tap **What grew**. Check the comparison date and look for increases among the large items tracked on the earlier scan. Parent totals include child folders.

For local storage, select a drive's top level, open **Overview** and enable **Scan this location daily while idle and charging**. Android schedules the scan when those conditions are met. Return to the same location to turn it off. A subfolder or remote host does not have this switch.

If you see **Partial scan**, inaccessible items were skipped. Ensure the original drive is mounted, review shared-storage access and scan again. Use two complete scans for a comparison.

## Review cleanup suggestions

When available, open **Cleanup suggestions**. Folders such as `node_modules`, `.next` or `.cache` may contain dependencies, generated files or local changes. Before removing anything, decide whether you can download or recreate it later.

1. Open the item details and use **Show in Files** if its contents are unclear. Save any unsaved editor tabs. Stop commands or agents using the folder.
2. Long-press one removable item, then tap more items to include them. Check the total. Selecting a folder includes all its contents.
3. Tap **Delete** and review the machine, paths and item count. Choose **Move to Recycle bin** if you want the option to recover the items.
4. Open the project again. If it still has everything you need, follow [Free space from the Recycle bin](/docs/using-the-app/recycle-bin/#free-space-from-the-recycle-bin).

Moving items to the bin keeps them on the same drive. Available space increases after permanent removal or expiry.

## Inspect or remove Termux packages

1. Select **AntiGem · Termux** at the top level. In **Overview**, tap **Installed packages**.
2. Search for a package. Tap its name to see estimated installed size and dependencies.
3. If you only need to recover download space, **Clear package downloads** removes downloaded package archives. Installed programs stay in place. A future install may need the network again.
4. To remove a program, select it and tap **Preview removal**. Review the package and any warning. Choose **Uninstall** only if the tools and projects you use can work without it.

> [!WARNING]
> Both package actions bypass the Recycle bin. A protected package is view-only. AntiGem also blocks removal if it could affect other packages or cannot confirm a separate removal.

![Search for a package to review its size and dependencies. Clearing downloads is a separate action.](/screens/b11-installed-packages.webp "frame")

## When the scan or cleanup fails

**The folder is protected or unavailable.** Try a regular folder in your Linux home or accessible phone storage. Android restricts locations such as other apps' data directories. On a host, only unprotected items under the host's home can be removed. A configured workspace outside home can be available for scanning with deletion restricted.

**The active machine or bridge changed.** Reconnect to the original machine. Reopen Files, refresh and select the items again. If the analyzer cannot reach that machine, check **Settings → About & help → Troubleshoot**. For an outdated bridge, update and restart it on the affected host before retrying.

**An item changed or is no longer available.** Another process may have updated it during the scan. Refresh and recheck the path and size before deleting.

**Storage still looks full.** Check the correct drive's [Recycle bin](/docs/using-the-app/recycle-bin/), then refresh the analyzer. Look for a partial scan and check the space available on the drive separately from the size of your project.
