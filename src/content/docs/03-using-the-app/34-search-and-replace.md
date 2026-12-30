---
title: Search and replace text across a project
sidebar: Search and replace
description: Find a word or a pattern inside saved files, filter by extension and preview each replacement before writing it.
updated: 3.0.0-beta.11
---

Use **Files → Search** for file names. Use **IDE → ⋮ → Find in File** for the open tab. For a change that might touch several files, open **IDE → ☰ → Search**.

## Find a phrase across files

Suppose you renamed your site from “Pocket List” to “Daily List.” First, find every page that still uses the old title.

1. Select the correct [project](/docs/using-the-app/projects/) in the IDE sidebar. Save edited tabs. The search reads files from disk.
2. Open **Search** and type `Pocket List` in **Find in files**. Pause briefly for the results.
3. Read the matching line and file counts. Expand or collapse a file by tapping its heading. A line with multiple occurrences still counts as one matching line.
4. Tap a result to open the matching line in the editor. Return to **☰ → Search** for another result.
5. If an agent changed the project meanwhile, tap **Search again**. For a long search, **Stop** ends the search so you can narrow it.

![A result shows the matching file, line number and text.](/screens/b11-ide-search-results.webp "phone")

## Limit the search

Tap **Filters** to show **Include files** and **Exclude files**. Separate patterns with commas. Leave an input empty to remove that filter. Closing **Filters** alone keeps filled-in filters active.

| What you want | Control |
| --- | --- |
| HTML and Markdown files | Enter `*.html, *.md` in **Include files**. |
| Only files inside `docs` and its subfolders | Enter `docs/**` in **Include files**. |
| Skip generated output in `dist` | Enter `dist/**` in **Exclude files**. |
| Distinguish `List` from `list` | Turn on **Aa**. |
| Match `cat` without matching `catalog` | Turn on **Word**. |
| Find `item-1`, `item-20` and similar IDs | Turn on `.*` and search for `item-[0-9]+`. |

The `.*` button enables regular expressions, a way to match a pattern. Turn it off to search for punctuation literally. Search and replacement each fit on one line, with up to 30 file patterns across both filters.

## Preview and apply a replacement

> [!TIP]
> Commit the current work or save a separate copy before a large replacement. Pause any agent writing to the same files.

1. Search for `Pocket List`. Set **Include files** to `*.html, *.md` and check the results.
2. Tap **Replace**. Type `Daily List` under **Replace with**.
3. Tap **Preview replacements**. Expand each file with **Show changes**. Read the **Before** and **After** text.
4. Clear the checkboxes for files you want to leave untouched. The selection applies to whole files. To replace only one match in a file, exclude that file and edit the one line manually.
5. Confirm the selected file count and tap **Apply selected**.
6. Read **Replacement results**. Review any skipped files and their reasons. Run the search again to see which old names remain. In a Git project, review the [changed lines](/docs/using-the-app/git/) before committing.

The replacement is literal text even with regular expressions enabled. For example, `$1` would insert those characters. An empty replacement can remove matching text, so check the preview carefully.

:::gallery
![Use Filters to include or exclude files.](/screens/b11-ide-filters.webp "phone")

![Review each replacement and clear the checkbox for any file you want to keep unchanged.](/screens/b11-ide-preview-change.webp "frame")
:::

## Troubleshoot search

- **No matching lines** — Confirm you selected the correct folder. Save the open tab, clear both filters, and turn off **Aa**, **Word** and `.*`. Hidden files, files excluded by project ignore rules, binary data and files larger than 5 MiB can be missed.
- **Results limited** or **Preview replacements** disabled — Wait for the search to finish. The bridge limits results to 500 matching lines. A truncated search cannot be previewed. Narrow the path, file type or phrase.
- **This file has unsaved edits** — Return to the editor and review or save those changes. Generate a new preview.
- **The file changed after preview** — Someone else edited it. Review the latest file and preview again. Other files in the same batch may already have changed.
- **Ripgrep (rg) is unavailable on the IDE bridge** — The search tool belongs on the host running the IDE bridge. In local Termux, the package is `ripgrep`. For a PC or server, install it on that machine and ensure the bridge can find `rg`.
- **The IDE Bridge changed** — Reconnect to the intended machine and reopen project search. If asked to update the bridge, bring it up to date on that machine and restart it before trying again.
