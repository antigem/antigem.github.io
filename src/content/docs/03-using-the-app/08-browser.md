---
title: Use the built-in browser
sidebar: Browser
description: Open links, switch tabs, upload files, preview local sites, inspect a page and take back control when an agent uses a tab.
updated: 3.0.0-beta.11
aliases: ["browser", "web browser", "browser tabs", "file uploads", "clear browsing data", "localhost"]
---

Open **Web Browser** from the page switcher or tap the globe if you pinned it. You can browse normally without connecting an agent. To give an agent access to a page, follow [Test a site with Browser MCP](/docs/guides/test-your-site-in-the-browser/).

## Open a page or search

1. Tap **Search or type URL**. On an existing page, tapping the site name reveals the full address.
2. Enter a complete address such as `https://example.org` or type words to search Google. Use an explicit protocol for a local service, for example `http://localhost:5173`.
3. Tap **Go** on the keyboard. Check the host in the address bar. **Local server** indicates a local address. Avoid entering private information on a page marked **Not secure**.
4. Tap **Stop** beside the address to cancel a slow load or **Reload** to try again. During editing, the × clears your input.

With the address field empty, **Recent Searches** shows previous entries. As you type, **History Suggestions** can match earlier addresses. **Insert** copies a suggestion into the field for editing. Use its delete action to remove one entry or **Clear All** with the field empty to clear this list. The list records addresses and searches you entered, so it may omit links you followed inside a page.

### Choose where links in chat open

Open **Settings → Chat & navigation → Links → Open chat links in**. Choose to be asked, use **Built-in browser** or use **External browser**. When prompted for a link, **Always open chat links this way** saves that choice. Change it on this same Settings page.

Browser MCP interacts with AntiGem's own tabs. A page you opened in a separate Android browser belongs to that other app.

## Switch pages and manage tabs

The browser toolbar has **Back**, **Forward**, **Home**, the tab count and **More options**. If the app's bottom navigation bar is also on, use the upper row to browse and the lower row for app pages.

- **Open another page.** Tap **More options → New tab**. Links that open new windows can also create tabs.
- **Switch tabs.** Tap the tab count, then a preview card. **Done** dismisses the overview.
- **Close one tab.** Tap its × or swipe the card sideways. For about four seconds **Undo** can reopen the address. Save form drafts before closing. Reopening a URL can lose unsent input.
- **Close every tab.** In the overview tap **Delete all → Close All**. This returns to chat. Clearing site sign-ins is a separate action.
- **Return to chat without closing tabs.** Choose **More options → Close browser** or switch app pages. Keep a shortcut to any address you need after restarting AntiGem.

Android Back first dismisses the address editor or tab overview, then follows the active tab's history. When there is no more history, it can return to the page you came from.

:::gallery
![Tap a tab to return to it, or use New tab to keep the original open.](/screens/b11-browser-tabs.webp "frame")

![The browser menu contains Desktop, File uploads, DevTools and cache controls.](/screens/b11-browser-more.webp "frame")
:::

## Save an address

**Home** opens the browser start page. Tap **Add** and fill in **Name** and **URL** in **Add Shortcut**. Tap **Add** again. To remove a browser shortcut, long-press it and choose **Remove**.

For an icon on Android's launcher, open the actual page, choose **More options → Add to home screen** and confirm with the launcher. Check the URL before saving. Keep private sign-in links and addresses containing tokens out of shortcuts.

## Desktop layout, uploads and app links

**More options → Desktop** changes how the current tab displays a site. Pinch to zoom in. Turn it off to check the phone layout again. Save any form work before switching because the page may reload.

For a website that accepts a picture or document, use its upload button and choose an item in the Android picker. If the button does nothing, check **More options → File uploads**. The setting controls whether websites can open the picker. Camera capture can also require Android permission. Keep the tab visible and verify the chosen file before submitting.

**File uploads** controls the website's manual picker. Automated uploads by an agent use a separate mechanism. To limit agent access, stop the task and disable its Browser MCP connection. If a page asks to open a link in another app, review the destination before accepting.

## Preview a site you are building

1. Start the project's development server in [Terminal](/docs/using-the-app/terminal/) or [Run](/docs/using-the-app/run/). Keep it running and read the actual port in its output.
2. If it runs on the phone, enter the printed local URL in Browser. If the server runs on a PC or remote host, use a reachable private address or an existing authorized port forward. The phone's `localhost` points to the phone.
3. Check a short task such as opening a menu and following a link. Switch **Desktop** on and off to inspect both layouts.
4. If you see an older version, use **More options → Clear tab cache** and reload. If the server stopped, restart it and check whether the port changed.
5. When finished, stop the development server where you started it. Closing the tab alone leaves that program running.

### Inspect errors with DevTools

On a page you control, choose **More options → DevTools**. AntiGem includes the Eruda inspector. Open **Console** for errors, **Elements** for page structure or **Network** for failed requests. Repeat the action that failed and check the first relevant error. **Resources** and **Sources** can help inspect storage and scripts.

Tap **DevTools** again to hide or reopen the panel. A floating entry can remain on this tab. Close the tab to finish the session. Google sign-in pages restrict these tools. Keep cookies, headers, private URLs and form data out of bug reports.

![This address stopped responding after the local server stopped. Restart the server before reloading.](/screens/b11-browser-error.webp "phone")

## Take back a tab from an agent

While an agent browses, the tab can show a cursor and a short activity description. Keyboard input can pause during an action and for about three seconds afterward.

A longer task can display **AI controls this tab**. The tab card also shows **AI**. Drag the control if it covers something. Tap **Unlock** to use this tab yourself. The agent can still be running and can lock other tabs it uses or opens. An extension can show **AI is working…** or **Controlled by AI** with its own unlock action.

To end the automation, return to its chat and stop the turn. Inspect the other tabs and unlock any you need. Review page prompts such as **Leave this page?** before proceeding. To prevent future browser use by that agent, turn off or remove its Browser server under **Settings → Agents → the agent → MCP servers**.

### What is Automation endpoint?

**More options → Automation endpoint** lets your own Playwright or Puppeteer scripts connect to AntiGem's browser through the Chrome DevTools Protocol. Ordinary browsing and the **Browser** MCP preset do not require this switch.

If you use it, review the access warning first. **Endpoint on** stays enabled across app restarts. The sheet shows the listening port, script examples and connected clients. Keep the connection URL private. It lets a script read and control browser tabs, including signed-in sites. **New token** disconnects scripts using the old one. Turn the endpoint off when finished.

## Troubleshooting

| What you see | What to do |
| --- | --- |
| Page Loading Stalled | After about 15 seconds the app can show a warning. Check the network or development server, then **Reload**. Use **Show Diagnostic Logs** for the failing address or error. |
| Unable to Load Page or connection refused | Check spelling, the protocol, port and machine. Test whether a public HTTPS page loads. If only one site fails, check that service first. |
| SSL Security Warning | Verify the address, device time and certificate with the site owner. Go back if you cannot confirm the site. Avoid entering credentials on an unverified connection. |
| Renderer Process Crashed | Close unneeded tabs or memory-heavy apps, then reopen the page. Repeated failures on one page are useful details for a report. |
| Keyboard or taps stop working | Wait for the agent's current action to finish. Check for an AI badge, **Unlock** and stop the task if necessary. |
| A site won't complete login | Try its supported browser sign-in method. For an agent login, return to the agent's own setup page and use its code flow when available. |
| Web logins disappeared after the app warned about separate storage | If the message says an old copy of AntiGem was still closing, finish active work and restart the phone before clearing any browsing data. |

### Clear browsing data only when intended

**More options → Clear browsing data** removes cookies, saved site logins, site storage, cache, permissions and history and closes every tab. You will be signed out of websites. Start-page shortcuts remain. Save work first and read the confirmation before tapping **Clear all**. For a stale page, try **Clear tab cache** and a reload first.
