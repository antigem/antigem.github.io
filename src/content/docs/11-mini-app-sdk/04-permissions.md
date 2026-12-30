---
title: "Request and check Mini App permissions"
sidebar: "Mini App permissions"
description: "Choose the narrowest grant, handle the four permission states and understand what changes on an update."
updated: 3.0.0-beta.11
---

Declare capabilities in [manifest.json](./03-manifest.md), wait for a user decision and check the result in the page. Choose the smallest useful grant. An app that needs one picture can let the user pick a file instead of requesting an entire folder.

Try a denied permission as well as a grant during development. Your app should explain when an optional feature is unavailable and let the user continue with the rest.

## Check a grant

1. Declare the capability in [manifest.json](./03-manifest.md#permissions). A declaration can create several permissions, such as individual folders and MCP tools. Inspect [manifest warnings](./03-manifest.md#manifest-warnings) before debugging a request.
2. On a visible page, check `AntiGem.permissions.query(name)`. Handle an unavailable state and give the user a reason before prompting.
3. If the user wants the feature, call `AntiGem.permissions.request(name)` from its button. Check the result before using the protected API. Handle later refusal even if the user granted access previously.

| State | Meaning |
| --- | --- |
| `granted` | The user allowed this declaration. |
| `denied` | The user declined. Keep unrelated functionality available. |
| `prompt` | The user has not decided on this version of the declaration. |
| `undeclared` | The manifest does not include a valid declaration for this name. |

An app can use its own `data/` folder, key-value storage and IndexedDB without a storage grant. Native dialogs, sheets, toasts, haptics, device status and sending intents have no separate manifest permission. File access and network requests can still require their own grants.

## Every permission

| Manifest | Permission name(s) | What it allows | Shown to the user as |
|---|---|---|---|
| `network` | `network` | Requests to the listed hosts (any host when there is no `hosts` list) | **Internet**: "Only: host, host" or "Connect to any website or server" (with a warning) |
| `localhost` | `localhost` | Servers on this phone: `127.0.0.1`, `localhost` and the phone's own addresses (listed ports, or any) | **Local servers** |
| `storage.folders[]` | `storage:<path>` (one per folder) | That folder, with the declared access | **Folder** with the path and "Read only", "Write (not read)" or "Read and change" |
| `storage: true` / `full` | `storage:all` | Shared storage and home within the declared access, excluding protected paths | **All files** (warning; typed confirmation) |
| `storage.pick` | none (picking is the grant) | `AntiGem.fs.pickFolder()` | the folder picker |
| `notifications` | `notifications` | Show notifications, create channels, schedule reminders | **Notifications** |
| `background` | `background` | Background tasks while the app is closed | **Run in the background**: "Do tasks while closed, up to 48 times a day" |
| `clipboard` | `clipboard` | Read the clipboard (`AntiGem.device.paste()`) | **Clipboard** |
| `camera` | `camera` | Camera through `getUserMedia`, and the camera app for `<input type="file" capture>` | **Camera** (warning) |
| `microphone` | `microphone` | Microphone through `getUserMedia` | **Microphone** (warning) |
| `chat.draft` | `chat.draft` | Prepare text and files for a chat the user chooses | **Prepare chat drafts** |
| `chat.ask` | `chat.ask` | Ask for a reviewed text reply in an eligible open chat | **Request an agent reply** |
| `mcp` | `mcp:<server>` or `mcp:<server>/<tool>` | See the allowed tools and request calls | The requested server or named tool |

### network

```json
"network": { "hosts": ["api.example.com", "*.example.com"] }
```

- Covers everything that leaves the phone: `fetch`, `XMLHttpRequest`, `WebSocket`, `EventSource`, `navigator.sendBeacon`, `<img>` / CSS / fonts / scripts loaded from the web, the cookies API for those hosts, web URLs in the media viewer and notification images.
- Host rules: an exact name matches that host; `*.example.com` matches its subdomains but not `example.com` itself; `"*"` or no `hosts` list matches every host. An empty list matches no host (the manifest gets a warning). Any port.
- Every redirect is checked again: a redirect to a host outside the list fails. A host outside the list is not even looked up (DNS).
- The native network stack handles `http`, `https`, `ws` and `wss`. Addresses on your local network (`192.168.x.x`) are ordinary hosts: list them. The phone's own addresses are the exception: they also need `localhost` ([below](#localhost)).
- The WebView itself may only talk to the app's own origin. All other traffic goes through native code, which is where the checks happen.
- Opening a link outside the app (`AntiGem.device.openUrl`, or a tapped link that leaves the app) needs no permission when `network` is granted. Without it, AntiGem asks first: **Open link?** "`<App>` wants to open: `<url>`". Only `http(s)`, `mailto` and `tel` links open.

### localhost

```json
"localhost": { "ports": [8080, 3000] }
```

- Local means `localhost`, `*.localhost`, `127.x.x.x`, `::1`, `0.0.0.0`, and the phone's own addresses (its Wi-Fi or LAN IPs). A host name that resolves to this phone is treated as localhost too.
- The address is checked when the socket connects, for every connection: `fetch` and XHR, images and other subresources, WebSocket handshakes and every redirect.
- The phone's own IP, or another name that points to the phone, is also a host for `network`: it must be in the `hosts` list too.
- `ports` limits the ports; with no `ports` list, any port. An empty list allows no port (the manifest gets a warning).
- AntiGem blocks its internal ports, including the app bridge, agent hub, phone tools, plugin host, local chroot services and registered runtime ports. A localhost grant does not change that rule.
- A declaration without a ports list requests broad access to local services and needs typed confirmation. List the one port your feature uses.

### storage

Files outside the app's own `data/` folder. Paths in the API are `data/…` (own folder, always allowed), `app:<id>/…` ([shared-data.md](./05-shared-data.md)), `~/…` (AntiGem's home folder) or absolute (`/sdcard/…`).

**Manifest folders.** Each folder in `storage.folders` is its own permission (`storage:<path>`), so the user can allow some folders and deny others. The access comes from the manifest; the user only allows or denies it:

| Access | Allows |
|---|---|
| `read` | read, list |
| `write` | create, change, delete, move; not read |
| `readwrite` | both |

`exists` / `stat` work with either access.

**All files.** `storage:all` grants the declared access to the whole home folder and the whole of shared storage (`/sdcard`), minus the protected places listed [below](#never-reachable).

**Picked folders.** With `"pick"` in the manifest, `AntiGem.fs.pickFolder()` opens AntiGem's file explorer (**Give access to this folder**). The folder the user chooses gets the manifest's `pick` access. Picked folders are listed in App info under **Folders you picked** with **Remove**, and the app can give one back with `AntiGem.fs.forgetFolder()`. If the manifest later changes `pick`, each picked folder keeps the access it was picked with, but never more than the new `pick` allows: a change from `read` to `write` doesn't make a folder picked for reading writable. When the two have nothing in common (`read` and `write`), that folder no longer counts. Removing `pick` turns them all off. In Remote mode the folder must be on the phone, not on the PC or server.

**Typed confirmation.** These need the user to type a phrase under a warning before they turn on:

- `storage:all`;
- a manifest folder that is, or contains, the home folder or the root of shared storage (`~/`, `/sdcard`, `/storage`, `/`), or a folder that can't be resolved;
- picking such a folder;
- a manifest folder in a hidden home folder (`~/.gemini`, `~/.ssh`, …), unless the app is an official one (installed
  from a package signed with the key of the [AntiGem mini apps](https://github.com/antigem/antigem_mini_apps)
  repository): those get the normal switch.

Review the app name, folder and requested access before typing the confirmation phrase shown by AntiGem. Decline if the scope is broader than necessary. These switches start off. Unrestricted local servers and sensitive MCP tools also need additional review.

**Symlinks.** Every path is resolved through symbolic links before it is checked. A link inside an allowed folder that points outside it is refused. Listings show such links as `{type: "link", blocked: true}`, and deleting a folder removes the links, not what they point to.

**Root folders.** The app's own `data/` folder, a shared app's `data/` folder, the home folder, shared storage and every granted folder can't be deleted or moved as a whole.

Errors you will see:

| Message | Cause |
|---|---|
| `Reading or writing <path> needs a "storage" folder in the manifest` | No storage declared at all |
| `<path> is not in a folder you allowed this app` | Declared, but not this folder, or denied |
| `<path>: the app may only read there` / `… only write there` | The folder's access doesn't allow this operation |
| `<path> is protected` | A place no app may reach ([below](#never-reachable)) |
| `The manifest doesn't allow picking folders (permissions.storage.pick)` | `pickFolder()` without `pick` |
| `Access to <path> was not confirmed` | The typed confirmation was cancelled |

### notifications

Needed to show a notification, create a channel and schedule a reminder. Listing, dismissing and cancelling don't need it. AntiGem's own notification switch in Android settings must be on too, otherwise calls fail with "Notifications are turned off for AntiGem in Android settings". See [notifications.md](./15-notifications.md).

### background

Needed to register and run background tasks. The manifest must also name a `background` script. Without the permission, scheduled runs are skipped and recorded in App info. Limits and battery rules: [background.md](./16-background.md).

### clipboard

`AntiGem.device.paste()` needs `clipboard`. Private Space clips are withheld. `AntiGem.device.copy(text)` requires a recent tap or the clipboard grant. Keep copied text within 250,000 characters and handle `DataError` if Android cannot accept it.

### Chat

`chat.draft` and `chat.ask` are independent permissions. Both require a visible, focused page and a recent user tap. A draft is handed to AntiGem for the user to review. Asking needs an eligible conversation and an explicit decision before the request and again before the answer reaches JavaScript. See [the two chat methods](./20-chat.md).

### camera and microphone

Used by `navigator.mediaDevices.getUserMedia`. The first time the page asks for a camera or microphone stream, AntiGem asks for the mini app permission and then, if needed, Android asks for AntiGem's own camera or microphone permission. Both must be allowed.

There is no location permission: `navigator.geolocation` is always refused.

### MCP server

Declare only the tools you need. A single named tool creates its own permission such as `mcp:notes_mcp/notes_list`. An entire read-only or full server uses `mcp:<server>`. **Ask before each call** is an additional user choice. Sensitive services can require typed confirmation and an approval for each tool use. Background tasks cannot show this review.

Calls are limited to the recognized built-in services and enabled plugin servers. Developer servers and Jarvis are excluded. See [the exact scopes and error cases](./19-mcp.md).

## When the user is asked

**First launch.** Each undecided item has a switch. Sensitive grants requiring typed confirmation start off. Check every item before choosing **Continue**. If an app has required permissions, Continue remains disabled until those switches are on. Decline with **Deny all** or **Don't allow (app can't run)** as offered.

**Later requests.** The smaller prompt offers **Allow** and **Don't allow**. A granted or undeclared permission returns immediately. A previously denied permission can prompt again on an explicit request. Respect a refusal and avoid loops.

**Storage.** `request('storage')` can ask for every declared folder that lacks a grant. The summary from `query('storage')` is `prompt` while a folder is undecided, `granted` if all are granted and `denied` if any are refused. With no declared storage entries, a picked folder produces `granted` and no folder produces `undeclared`. For a specific path, use `query('storage:<path>')`.

**Camera and microphone.** A media stream request can prompt for both levels of permission. A file input with `capture` can request camera access. See [device helpers](./14-ui.md#camera-and-microphone).

**Background work.** Background tasks cannot display a permission prompt. A foreground app needs to obtain the relevant grants first. Observe decisions with `AntiGem.permissions.all()`, `query(name)` or the [permission event](./10-api-reference.md#events).

## When a declaration changes

AntiGem associates each decision with its scope. A broader declaration returns to `prompt`. Examples include a new network host, an additional local port, adding write access to a read-only folder and extending a read-only MCP grant to a whole server.

Narrowing the scope or changing the order of an equivalent list can keep the current decision. Each folder has its own grant, so adding a new folder can leave the others intact. When updating, read **New permissions it will ask for** and review them again on first open.

## Required permissions

`required_permissions` in the manifest ([manifest.md](./03-manifest.md#required_permissions)) lists permissions the app can't work without.

- In the permission dialogs a required permission says "Required: the app won't open without it".
- If one is not granted when the app opens, the page is not loaded. A native screen says **`<App>` can't run without**, lists what is missing, and offers **Review permissions** and **Close**.
- The check runs again whenever the app comes back to the screen. Turning a required permission off in App info first asks **`<App>` needs this** ("… is required: without it `<App>` won't open. Turn it off anyway?" **Turn off** / **Keep**); after that the app shows the blocked screen.
- Background tasks of an app with a missing required permission are skipped.

## App info

Long-press an app in Mini Apps (or, for a development app, use the optional floating `</>` button → **App info & permissions**). The **Permissions** section has one switch per permission, with the same titles and details as the prompts; required ones are marked **Required**. An app without permissions shows "This app asks for no permissions. It can only use its own storage."

- Turning on broad file access asks for the typed confirmation.
- **Folders you picked** lists picked folders with **Remove**.
- **Reset permissions** forgets every decision, every picked folder and every file shared to the app; the app asks again on its next launch. Its data stays.
- **Clear data** deletes the app's data but keeps its permissions.
- Uninstalling an installed app removes its permissions with everything else. Installing a new app over leftover data starts with no decisions.

## Files shared with an app

When another mini app sends a file through an intent, the receiving app may read exactly that file for one day, without a storage permission, like an Android content URI grant ([intents.md](./17-intents.md)). Files shared from Android's share sheet are copied into the app's own `data/inbox/`.

## Never reachable

Whatever is granted, a mini app can never reach:

- **Other mini apps' code:** everything in `~/mini-apps/`, and installed apps' files.
- **Other mini apps' data:** everything in `~/.antigem/mini-apps/`, except its own `data/` and the `data/` folders of its [shared group](./05-shared-data.md).
- **AntiGem's own folder:** everything in `~/.antigem/` (settings, the browser profile, uploads, every app's data).
- **Hidden folders in the home folder** (`~/.ssh`, `~/.codex`, `~/.claude`, every other folder starting with `.`),
  unless the manifest declares that folder (or a folder inside it) in `storage.folders` and the user grants it. `storage:all`
  and picked folders never open them. In the prompt such a folder is shown as **Hidden folder `<path>`** and always marked
  sensitive.
- **Anything outside the home folder and shared storage:** AntiGem's private files, system folders, other storage volumes.
- **AntiGem's own local ports** (bridge, hub, phone-tools server), even with `localhost`.
- **Other origins from the WebView itself:** pages can't navigate away or open windows; links open outside.
