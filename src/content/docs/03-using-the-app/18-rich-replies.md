---
title: "Open code, links, tables and interactive replies"
sidebar: "Rich replies & artifacts"
description: "Save an artifact, see a complete command before running it, read a wide table or try a small web app in chat."
updated: 3.0.0-beta.11
aliases: ["html app", "html_app", "playground", "code block", "table", "video", "artifacts"]
---

A reply can contain a downloadable file, a preview or simply some code. Look at the controls around the result to decide what to do with it.

## Open or download an artifact

An **artifact** is an output the agent exposes separately, such as an implementation plan, walkthrough or generated image.

1. Look for the layers icon beneath a finished answer. Swipe the row of actions sideways if needed. Its accessible name includes the number of artifacts.
2. Tap it to open **Artifacts**. Read each item's title, filename and summary. Tap the card to preview an image or open a file.
3. Tap the download icon on that item to save a copy to **Downloads/AntiGem**. Use **Open File** when offered or open the Downloads folder.
4. Close the panel to return to the conversation.

If there's no layers icon, the chat may have no separate artifacts. Look for a file link in the answer or expand a file tool to see where it wrote the result. For a whole transcript use [Share or export a chat](/docs/guides/share-or-export-a-chat/).

## Understand file and web links

### Open a project file

Tap a file link in the reply. A Markdown file opens in a reader with **Copy Content** and **Edit in IDE**. Other files can open in the editor or a suitable viewer.

Inside an expanded **tool card**, tapping the path copies it. Hold the path to see details, including the full path, and choose **Copy Path**, **Read Markdown**, **Open in IDE** or **Open with…** where offered. If an old link fails, make sure you're connected to the machine with that file and it hasn't moved. Ask for a clickable link to the exact file if the agent only gave you a filename.

### Change which browser opens a link

When **Open link with** appears, choose **Built-in browser** or **External browser**. **Always open chat links this way** saves the choice. To change it, open **Settings → Chat & navigation → Links → Open chat links in**. Choose **Ask every time**, **Built-in** or **External browser**.

A `localhost` link refers to the machine handling the connection. A site served on a PC may need a [port forward](/docs/power-features/server-mode/) before the phone can reach it. Check that the server is still running and use the correct port. [Web Browser](/docs/using-the-app/browser/) covers tabs and page errors.

![Choose whether links open inside AntiGem or in another browser.](/screens/b11-chat-links.webp "phone")

## Read or copy code

- Tap **Show all … lines** or **Expand full height** to unfold long blocks. **Collapse code block** shortens them again.
- **Copy code** copies that block. To keep the explanation too, use **Copy message** below the reply.
- **Fullscreen** gives you more room. Complete HTML pages and SVG drawings can have **Show preview**. Switch back with **Show code** or reload with **Reload preview**. A short snippet can stay as plain code.

### Run a shell snippet yourself

Ask the agent to “Show the command that prints the current folder as a Bash code block. Leave it for me to run.” A suitable reply contains `pwd`.

1. Tap the play icon, **Run in terminal**, on the shell block.
2. Read the **whole command** in the editable confirmation. Check the directory, destination and any file changes. If you're uncertain, tap **Cancel** and ask for an explanation.
3. Tap **Run**. For a one-line command, Enter also runs it. In a multiline command, Enter adds a line and **Shift+Enter** starts it.
4. Read the new terminal's output. For `pwd`, expect a directory path. **Closing this terminal stops its programs.** Use [Run](/docs/using-the-app/run/) for a command you plan to manage across pages.

This is a terminal session you launch. It is separate from an agent's [request to run a command](/docs/using-the-app/chat-controls/).

:::gallery
![The play button belongs to the command in this block.](/screens/b11-shell-code.webp "phone")

![Read the entire command before tapping Run. This example only prints the current directory.](/screens/b11-code-confirm.webp "phone")

![Check the actual working directory. The chat terminal can start in Home even when a project is selected.](/screens/b11-code-run.webp "phone")
:::

## Read a wide table on a phone

Tables start in **Grid**. Swipe sideways to move all columns together. On a wide table with at least three columns, tap the stacked cards icon to switch to **Cards**. Each card contains one row.

Tap the chevron beside the number of extra fields to inspect that row. The double arrow can **Expand all rows and fields** or **Collapse all cards**. Tables initially show up to five rows. For seven rows, choose **Show all 7 rows**, then **Show fewer rows** when done. The grid icon returns to columns.

:::gallery
![With a wide table, the right-hand icon selects Grid.](/screens/b11-table-wide.webp "phone")

![The other icon displays cards, one per row. The values stay the same.](/screens/b11-table-cards.webp "phone")
:::

## Zoom in on an image or play a video

Tap an image, pinch or double-tap to zoom and drag to inspect details. Tap once to hide or restore controls. With TalkBack, the controls stay visible. **Reset Zoom** beside **Download** fits the image back on screen.

Tap **Play Video** on a video card. Use **Close Player** when finished. A YouTube card may offer **Open in YouTube**. If a video on the agent's machine fails to load, check that host's connection and file path before asking for another copy. For a recorded message, see [Audio playback](/docs/using-the-app/voice-and-audio/).

## Try an interactive web app in chat

Use a playground for a small, interactive result. For example, send this request if the command is available.

> /playground Make a packing checklist with three items, a remaining count and a reset button. Keep everything in a single HTML file. Use sample data only.

Wait for **Building the app…** to finish. Tap **App** to try the checklist. Tap **Code** to inspect it. Use **Open Fullscreen** to see a larger view. Save any work you need before **Restart App** or going full-screen, since the page may start fresh. If the agent stopped mid-reply, **Run now** can attempt to display the incomplete result. Ask for the complete page if controls are missing.

:::gallery
![The App tab runs the generated example inside the conversation.](/screens/b11-play-ready.webp "frame")

![Switch to Code to read the source behind the same checklist.](/screens/b11-play-code.webp "frame")
:::

### Request a particular format

- For one page, ask the agent for a complete HTML document inside an `html_app` code block with CSS and JavaScript included.
- For several files in one reply, ask for named blocks such as `html_app:index.html`, `css:style.css` and `js:js/app.js`. Reference the names exactly in the HTML. In **Code**, swipe through filenames and tap one to inspect it.
- For an existing site on the agent's machine, ask for an `html_app` block containing only the absolute path to its HTML file. Keep its assets in that folder or subfolders. Use an isolated project folder without private files. Shared assets outside it and hidden paths cannot load through that preview.

### The preview looks tiny

A desktop-width preview can shrink buttons on a phone. Ask the agent to include the following in the HTML head and use a responsive layout. Keep the existing page and test the same control again.

```html
<meta name="viewport" content="width=device-width, initial-scale=1">
```

### The interactive area is blank

Check **Code** for an incomplete HTML document, a misspelled filename or a reference to an unavailable website. A project-backed preview also needs the host and bridge online. Try **Restart App** after fixing the file. If a preview depends on an external library, ask for a version with the resources included. Avoid entering passwords or account data into generated pages.

For a reusable installable experience, see [Mini Apps](/docs/power-features/mini-apps/) and [Build a Mini App](/docs/guides/make-a-mini-app/). For graphs, formulas and flowcharts, see [Math & diagrams](/docs/power-features/stem-and-diagrams/).
