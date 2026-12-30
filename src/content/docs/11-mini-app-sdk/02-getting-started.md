---
title: Build a tally counter from four files
sidebar: Getting started
description: Create a small offline Mini App in AntiGem, save its count between launches and add a native confirmation dialog.
updated: 3.0.0-beta.11
aliases: ["tally", "mini app tutorial", "mini app example"]
---

You will create a counter with **Add one** and **Reset** buttons. It uses AntiGem's theme, storage and native dialogs. The first version needs no account, external website, package installation or permission.

[Download the four Tally source files](/examples/tally.zip) if you want to try the example first. Extract the ZIP into a folder named `tally` inside `~/mini-apps`. Check that the manifest is directly inside `tally`, then go to [Open it](#7-open-it). This is a development project. To install a signed package instead, see [Install a Mini App](../05-power-features/09-mini-apps.md).

## What you need

1. Open the chat sidebar and tap **Mini Apps → `</>`**. Turn on **Developer mode** and **Floating developer menu**.
2. Choose a way to edit files on this phone. You can use Files and the code editor, the local terminal or [Mini App Developer MCP](./09-developer-mcp.md).
3. Use AntiGem's local home folder. In these examples `~` means that folder. If your agent runs elsewhere, ask it to use the phone's Mini App Developer tools.

## 1. Create the folder

In **Files**, open AntiGem's home, then **mini-apps**. Create a folder called **tally** inside it. If a folder with that name exists, use a different name and a unique manifest ID. The final layout will be:

```text
~/mini-apps/tally/
  manifest.json
  index.html
  style.css
  app.js
```

Each app needs a readable `manifest.json` directly inside its folder. Folders beginning with a dot are ignored. You can keep the example open in the editor and switch back to the grid after saving each file.

## 2. manifest.json

Create **manifest.json** with the following contents. Keep the app ID stable. Its data belongs to that ID.

```json
{
  "manifest_version": 1,
  "id": "com.example.tally",
  "name": "Tally",
  "version": "1.0.0",
  "description": "Count anything with one tap",
  "entry": "index.html",
  "theme_color": "#2E7D32"
}
```

This manifest deliberately uses the generated letter icon and declares no permissions. See the [manifest reference](./03-manifest.md) for optional fields.

## 3. index.html

Create **index.html**. AntiGem injects the SDK into the page. The first stylesheet loads the bundled UI kit. All your own files use relative paths.

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Tally</title>
  <link rel="stylesheet" href="/_antigem/ui.css">
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div class="ag-page">
    <header class="ag-appbar">
      <h1 class="ag-appbar-title">Tally</h1>
    </header>
    <main class="ag-content">
      <section class="ag-card ag-card-filled tally">
        <p class="ag-caption">Total taps</p>
        <output id="count" class="ag-display" aria-live="polite">0</output>
      </section>
      <button type="button" class="ag-btn ag-btn-block" id="add">Add one</button>
      <button type="button" class="ag-btn ag-btn-tonal" id="reset">Reset</button>
    </main>
  </div>
  <script type="module" src="app.js"></script>
</body>
</html>
```

## 4. style.css

Create **style.css**. This keeps both actions easy to reach and the count legible even when the user switches themes.

```css
.ag-content {
  width: min(100%, 32rem);
  margin-inline: auto;
  box-sizing: border-box;
}
.tally {
  margin-block: 1rem;
  padding: 2rem 1rem;
  text-align: center;
}
#count {
  display: block;
  color: var(--ag-primary);
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;
}
button.ag-btn { min-height: 48px; }
```

## 5. app.js

Create **app.js**. The `get` call supplies zero when nothing is saved yet. Pressing **Add one** writes the new count immediately. Resetting requires a separate decision.

```js
const AG = window.AntiGem
const display = document.querySelector('#count')
const add = document.querySelector('#add')
const reset = document.querySelector('#reset')
let count = AG.storage.get('count', 0)

function render() {
  display.textContent = String(count)
  reset.disabled = count === 0
}

function save(next) {
  AG.storage.set('count', next)
  count = next
  render()
}

add.addEventListener('click', () => {
  save(count + 1)
  AG.device.haptic('light')
})

reset.addEventListener('click', async () => {
  try {
    const confirmed = await AG.ui.confirm({
      title: 'Reset the tally?',
      message: 'The count goes back to zero.',
      ok: 'Reset',
      cancel: 'Cancel',
      destructive: true
    })
    if (confirmed) {
      save(0)
      AG.ui.toast('Tally reset')
    }
  } catch (error) {
    console.error(error)
    AG.ui.toast('Could not reset the tally')
  }
})

render()
```

## 6. Add an optional icon

You can skip this step. For your own icon, put a square PNG named **icon.png** inside **tally**. Use a size of at least 192 × 192 pixels. Insert `"icon": "icon.png",` on a new line before the `theme_color` field. If Android cannot decode an image, AntiGem can draw a letter tile.

## 7. Open it

1. Save all four files. Return to **Mini Apps** and tap **Refresh**. Look for **Tally** with **DEV** and version **1.0.0**. A red message beside the folder explains a bad manifest or duplicate ID.
2. Tap **Tally**. The first screen should show zero and a disabled **Reset** button.
3. Tap **Add one** three times. Expect 3. Tap **Reset → Cancel**. Expect 3 again.
4. Open the floating **`</>`** button and choose **Reload**. The saved count should remain 3. Tap **Reset**, approve the confirmation and check that the count returns to zero.
5. Return through Android's Recents. Long-press Tally in the Mini Apps grid to inspect **App info**, permissions and storage.

If a normal browser shows an error about `window.AntiGem`, reopen the app from the Mini Apps grid. The SDK is provided inside AntiGem's own runtime.

:::gallery
![The DEV marker identifies an editable development folder.](/screens/b11-mini-tally.webp "phone")

![After three taps the counter is 3 and Reset becomes available.](/screens/b11-mini-three.webp "phone")

![Cancel preserves the count. Reset clears it.](/screens/b11-mini-reset.webp "phone")
:::

## 8. Hot reload

Change the button text in **index.html** or the padding in **style.css**, then save. Open development pages reload after grouped file writes. A stylesheet-only change can swap stylesheets without rebuilding the current page. Saved data survives a reload.

Editing **manifest.json** reapplies the name, theme and permissions. Close and reopen the app if you change its ID. Hidden files, `node_modules` and editor temporary files are ignored. A signed installed app changes through a signed update.

## 9. Console and developer tools

In a development app, drag the floating **`</>`** button if it covers a control. Tap it to open the developer menu.

| Action | What to inspect |
| --- | --- |
| Reload | Reload the current page after an edit |
| Console | Read logs, errors and unhandled rejections. **Run JavaScript…** evaluates code in this app. |
| DevTools (elements, network, storage) | Inspect the page with bundled Eruda |
| App info & permissions | Check the app ID, access and local data |
| Add to home screen | Ask Android to pin a shortcut |
| Close app | Close the development app and its Recents card |

For this demo, enter `AntiGem.storage.get('count', 0)` in **Console** to inspect the saved value. For an error, start with the first filename and line number. The equivalent local log is `~/.antigem/mini-apps/com.example.tally/console.log`.

:::gallery
![The floating development menu includes Reload, Console and App info.](/screens/b11-mini-menu.webp "phone")

![Use the console to inspect your own development app. The command field sits at the bottom.](/screens/b11-tally-console.webp "phone")
:::

## 10. Reset the app's data

Use **Reset** in Tally when you want only the counter cleared. For a fresh-data test, long-press Tally in **Mini Apps**, choose **App info → Clear data** and read the confirmation. This removes the app's saved data and logs, including any databases or files you added. **Reset permissions** is a separate action. See [storage](./11-storage.md).

## 11. Add an optional reminder

Only add this if you want to try a real Android reminder. Insert `"permissions": { "notifications": true },` immediately before `"theme_color"` in **manifest.json**. Add these two buttons inside **main** in **index.html**.

```html
<button type="button" class="ag-btn ag-btn-tonal" id="remind">Remind me daily at 20:00</button>
<button type="button" class="ag-btn ag-btn-text" id="cancelReminder">Cancel reminder</button>
```

Append this to **app.js**. The existing `AG` variable stays in scope. The reminder is scheduled only after a deliberate tap and a grant.

```js
document.querySelector('#remind').onclick = async () => {
  try {
    const state = await AG.permissions.request('notifications')
    if (state !== 'granted') {
      AG.ui.toast('Reminders are off. You can keep counting.')
      return
    }
    await AG.notify.schedule({
      id: 'daily',
      title: 'Tally',
      body: 'Time to count',
      at: '20:00',
      repeat: 'daily'
    })
    AG.ui.toast('Daily reminder scheduled')
  } catch (error) {
    AG.ui.toast(error.message)
  }
}

document.querySelector('#cancelReminder').onclick = async () => {
  try {
    await AG.notify.cancel('daily')
    AG.ui.toast('Reminder cancelled')
  } catch (error) {
    AG.ui.toast(error.message)
  }
}
```

Check the next reminder in **App info → Background**, then use **Cancel reminder** to stop the repeat. Android's notification and alarm settings can affect delivery. See [Notifications](./15-notifications.md).

## Rules for good apps

- Save important state before relying on Android to keep the page alive.
- Keep the essential UI usable offline and handle optional permission denials.
- Use theme roles, readable text, labeled touch targets and sensible Back behavior.
- Keep credentials out of source files, screenshots, test data and logs.
- Keep the same app ID and signing key for updates. Raise the version for each release.

## The dev loop with the Mini App Developer MCP

Connect **Mini App Developer** to the authoring agent. Ask the agent to start with `miniapp_guide`, create a draft with `miniapp_create` and write its files with `miniapp_write_files`. Have it inspect **miniapp_validate** results before opening the app. Use **miniapp_console**, **miniapp_screenshot** and **miniapp_eval** to inspect the running development copy. Review and fix the first error before repeating the task.

See the [tool reference](./09-developer-mcp.md) for exact arguments and [Signing and distribution](./06-signing-and-distribution.md) when you are ready to export. A signed install needs a separate app ID or a device without the conflicting development folder.
