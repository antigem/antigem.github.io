---
title: Build a web app and preview it
sidebar: Your first web app
description: Make a pocket checklist with an agent, inspect the three project files, preview on a phone and stop the local server.
updated: 3.0.0-beta.11
---

You'll make a small checklist called **Pocket List**. Start with AntiGem's Web template so you can see a working page before the agent changes anything. The editor preview works without installing a JavaScript framework or starting a server.

For this walkthrough, use the phone's Linux environment with a [coding agent ready for a first chat](/docs/getting-started/first-chat/). Use only sample tasks while learning where the page stores them.

**Prefer a finished example?** [Open Pocket List](/examples/pocket-list/index.html) or [download the three files](/examples/pocket-list.zip). In Files, extract the ZIP to a new folder. Open that folder in the IDE and start at step 3. The example begins with three sample tasks. Changes are stored in the current browser when storage is available.

## 1. Create the three starter files

1. Open a new chat and choose your coding agent.
2. Tap **Select Project → Open folder**. Use **Places** to choose your home or projects folder.
3. Tap **+ → Project from template**. Name the project `pocket-list`, choose **Web** and tap **Create & open**.
4. Go to **IDE → ☰ → Explorer**. Open `index.html` and tap **Preview HTML**. Look for **Hello Web IDE!**.

The project's `index.html` holds the text and controls. `style.css` controls their appearance. `app.js` makes them respond when tapped. Open each file in the IDE to see the starting point.

![The three files in this example are in the same project directory.](/screens/b11-file-project.webp "frame")

## 2. Ask the agent to make the checklist

Return to the same chat. Check that the project displayed is `pocket-list`. Send a scoped request.

```text
Turn the starter page into Pocket List, a checklist that works on a phone.
Use only index.html, style.css and app.js in this folder.
Add a labelled input, an Add button, checkboxes and a Delete button per item.
Save the list in localStorage. Make it readable on a narrow screen.
Use plain HTML, CSS and JavaScript, with no external services or packages.
Show me which files you changed. Leave the server stopped.
```

Review any requested permissions. The work should fit inside those three files. If the agent asks to install software or change unrelated paths, pause and ask why.

## 3. Preview the result in the editor

1. Open **IDE → Explorer**. Refresh the file tree if necessary.
2. Inspect the three files. Save any changes you made yourself. If the IDE warns about conflicting edits, [resolve the conflict](/docs/using-the-app/editor-and-git/#resolve-an-edit-conflict) before overwriting anything.
3. Open `index.html`. If the old preview is still showing, tap **Edit HTML Source**, then **Preview HTML** again.
4. Add “Pack charger” and “Fill water bottle.” Check the first item. Turn the preview off and on again to see whether the list persists.
5. Delete one item and check that the other remains. Try a long task name to see whether it fits beside the buttons.

If something is off, describe one visible failure at a time. A useful follow-up is “Long task names push Delete off the right edge. Make the text wrap. Keep the saved data format.”

:::gallery
![Open index.html and tap the eye in the toolbar.](/screens/b11-ide-html.webp "frame")

![Test the page in the IDE. Use the code icon to return to the source.](/screens/b11-ide-preview.webp "frame")
:::

## 4. Open it in Browser with a local server

This is optional for a static page. A local server gives the page an address you can open in AntiGem's [Browser](/docs/using-the-app/browser/) and use with browser tools.

1. In a local **Terminal** tab, run `python3 --version`. If Python is missing, install it with `pkg install python` and review the package prompt.
2. Open **Run → Commands**. If Run is missing from Pages, use the arrow beside the play button in IDE and select **Open Run screen**. Select only the `pocket-list` folder. The server can serve files inside this folder, so keep unrelated or private files out of it.
3. Tap **New command**. Set **Name** to `Preview Pocket List`, leave **Folder (optional)** empty and paste the following under **Command**.

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

4. Choose **This project → Save**. Tap **Preview Pocket List** to start it. Keep its tab running.
5. Open **Browser** on the same phone. Enter `http://127.0.0.1:8000/`. Add and check a sample item, then reload the page.
6. When finished, open **Run → Runs**, select **Preview Pocket List** and tap **Stop**. Wait for **Stopped**.

The address `127.0.0.1` points to the device opening it. A server running on your PC needs a connection or port forward to reach it from the phone. See [Server mode](/docs/power-features/server-mode/) if the project is remote.

:::gallery
![The output should show the address and port. Leave this command running while you preview.](/screens/b11-run-live.webp "frame")

![Pocket List running in Browser on the same device.](/screens/b11-browser-clean.webp "frame")

![Stop ends the server. Earlier requests remain visible in the output.](/screens/b11-run-stop.webp "frame")
:::

## Common surprises

**The list is empty in Browser.** The editor preview and the local server have different web addresses. Browser storage is separate for each address, including a different port. Use the same address when checking persistence.

**A 404 for favicon.ico appears in Runs.** A browser may request a site icon on its own. If the requests for the page, style.css and app.js returned 200 and the checklist works, a missing icon does not prevent the page from loading. Stopping the Python server can print “Keyboard interrupt received, exiting.” That is expected after **Stop**.

**Only a directory listing appears.** Check the working folder in **Run**. It should contain `index.html` directly. Stop the command, choose the right folder and run again.

**The service says the address is already in use.** Look for a running copy in **Runs** or Terminal. Stop your own earlier server if appropriate. Otherwise edit the command to use port `8001` and open `http://127.0.0.1:8001/`.

**The page has no styles or the buttons do nothing.** Check spelling and capitalization in the linked file names, then save the CSS and JavaScript and reload. Use **Browser → More options → DevTools** to look for a script error or a missing file.

Once the page works, try [asking an agent to check the site in Browser](/docs/guides/test-your-site-in-the-browser/) or [saving the result in Git](/docs/using-the-app/git/).
