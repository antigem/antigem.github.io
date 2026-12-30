---
title: Keep notes and to-do lists
sidebar: Notes and to-dos
description: Create checklists, pin important notes, export a copy to another device or give a coding agent access.
updated: 3.0.0-beta.11
aliases: ["notes", "to do", "todos", "export notes"]
---

Open **Notes & To-dos** from your navigation controls or the Pages overview. Your notes live inside AntiGem on this phone. They stay available when you change projects or connect to a different machine.

Use [Private Space](/docs/power-features/private-space/) for secrets. Regular notes can be read and edited by an agent with the Notes tool enabled.

## Create a note

1. Tap **+ → Note**.
2. Give it a **Title**, such as “Release checklist,” and type the body. For a future checklist, start each task on its own line.
3. Tap the pin icon to keep it at the top under **Pinned**.
4. Press **Back** to return to the list. Edits save automatically. An entirely blank note is removed when you leave it.

Use **Search** to find a title, a phrase in a note or a to-do item. Choose **All** if a note appears to be missing. **Notes** and **To-dos** each narrow the list to one type. Clear the search to see items again. Within each section, recently edited items appear first.

![Choose Note for text or To-do list for checkboxes.](/screens/b11-notes-add.webp "frame")

## Turn a note into a checklist

Open the note and choose **⋮ → Turn into to-do list**. Each non-empty line becomes an item. A line starting with `[x]` becomes checked.

You can also tap **+ → To-do list** to start from scratch. Type one task, then press **Next** on the keyboard to add another just below it. **Add item** adds a row at the end.

- Tap a checkbox to mark one item complete. Tap it again to reopen it.
- Use **⋮ → Check all** or **Uncheck all** for a reusable list.
- **Remove item** removes a single row. **Clear completed** removes the checked rows. Export a copy first if you want a record of completed work.
- **Turn into note** puts each item on a separate line with `[x]` or `[ ]` to preserve its state.

:::gallery
![The note menu offers Turn into to-do list.](/screens/b11-notes-menu.webp "phone")

![Each line becomes an item. The pin keeps this list at the top.](/screens/b11-notes-list.webp "phone")
:::

## Export notes and import them on another phone

The Linux environment backup leaves Notes out. Save a separate copy before changing devices or clearing app data.

1. Return to the list. Close Search if it is open.
2. Tap **⋮ → Export notes**. Choose a location you can access from the other phone and wait for **Notes exported**.
3. The JSON file contains **all** notes and lists, even when you have only one type visible. Keep the file private.
4. On the other phone, open the Notes list and tap **⋮ → Import notes**. Choose the exported JSON file.
5. Review the count of new and updated notes. Check a pinned item and a checklist before removing anything from the old phone.

Import merges by note ID. If the same note is already present, the copy with a later edit timestamp wins. Other notes stay in place. Importing the same unchanged export twice should report nothing new. If import fails, select the original AntiGem notes JSON file and check that it is complete and no larger than 20 MiB.

![Return to the Notes list and open More for Export notes and Import notes.](/screens/b11-notes-export.webp "phone")

## Ask an agent to update a list

1. In **Settings → Agents**, open your coding agent's **MCP servers** page. MCP lets the agent use extra tools.
2. Select **Notes & To-dos** from the presets and save the server. Wait for the agent's tools to refresh. See [Built-in MCP servers](/docs/tools-and-extensions/built-in-mcp-servers/) if the tool is missing.
3. In a chat with that same agent, try a request with sample data.

```text
Create a new to-do list titled “Practice” in AntiGem Notes.
Add “Choose a folder” and “Read the README”. Leave my other notes alone.
```

Open **Notes → To-dos** and check the result. Agent edits can appear while a note is open. Avoid editing the same lines simultaneously. If you no longer want the agent to access Notes, disable or remove that MCP server in its settings.

## Recover a deleted note

After choosing **⋮ → Delete**, tap **Undo** as soon as the deletion message appears. Once it disappears, look for a previous export. Importing it can bring the deleted note back, alongside any other absent notes from that export. The Files Recycle bin cannot restore a deleted note.
