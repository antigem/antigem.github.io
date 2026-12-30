---
title: "Package a plugin and manage its worker"
sidebar: "Packages and lifecycle"
description: "Understand manifest fields, plugin identities, file layout, activation, reloads, data persistence and content scripts."
updated: 3.0.0-beta.11
---

A plugin ZIP packages a manifest with its worker, dependencies and optional skill files. Choose a stable ID and version before distribution. The extension host runs the enabled worker and registers its tools with AntiGem.

Start with the [Hello MCP example](./01-overview.md). For local runs, make sure Node.js is available in AntiGem's Linux environment. For remote server mode, verify the connected bridge and server-side Node.js installation. Only install trusted code. The worker can start before a tool call.

## Manifest contract

| Field | Contract |
| --- | --- |
| `manifest_version` | `3` preferred; `2` accepts background script arrays. |
| `id` | Stable `[A-Za-z0-9_-]+`. Explicit IDs are recommended. ZIP installation supplies one when absent; folder rename preserves it. |
| `name`, `version`, `description` | Display metadata. Install requires a nonempty name. `version` is optional but recommended: use dotted numbers such as `1.2.0` and raise it on every update. The app shows it on the plugin card and compares installed vs. ZIP version (newer, same, older) before updating; without it users see "no version" and cannot tell an old package from a new one. |
| `background.service_worker` | Relative worker filename. |
| `background.type` | `"module"` enables relative ES-module imports. Otherwise classic script execution. |
| `background.scripts` | MV2 classic script array, in execution order; use instead of service_worker. No HTML background pages. |
| `mcp_tools` | Nonempty array, required for ZIP install unless the package has [`skills/*.md`](./04-skills.md); a skills-only package needs no background worker. Each entry has a unique `name`, `description`, `inputSchema` JSON schema. Names are unique within this extension; another extension may reuse them. The worker must validate its actual arguments. |
| `permissions` | Permission names: `storage`, `scripting`, `debugger`, `downloads`, `alarms`, `cookies`, `antigemFiles`; `activeTab` allows the active tab. `tabs` is accepted for compatibility; basic tab enumeration does not currently enforce it. MV2 URL patterns are accepted here. |
| `host_permissions` | URL match patterns for page scripting/debugging/cookies/automation. Prefer the narrow origins needed. |
| `content_scripts` | `matches`, `exclude_matches`, relative `js`/`css` arrays, `run_at`, `all_frames`, `world`. See limitations below. |
| `default_locale` | Loads `_locales/<locale>/messages.json`. Only that locale is selected; no locale fallback negotiation. |
| `icon`, `icons` | Optional plugin icon shown in the app's plugin list, MCP chooser and `/plu` picker. Either `"icon": "icon.png"` or Chrome-style `"icons": {"48": "icons/48.png", "128": "icons/128.png"}` (the largest is used). PNG, JPG, WebP or SVG inside the package; a square 128×128 px or larger PNG works best. |
| `action`, `browser_action`, `side_panel`, `options_page` | Do not create app UI. Nonvisual action metadata may be stored for compatibility. UI opening rejects. |

Do not depend on unlisted manifest keys. CRX signatures, extension-store updates, native messaging hosts, declarativeNetRequest rules and browser-specific background pages are not implemented.

## Storage locations and precedence

The app owns and supplies the extension runtime. Extension authors do not need to distribute, import or edit its implementation files.

The active bridge installs managed plugins under `~/extensions/<folder>`. It keeps developer drafts under `~/extension-projects/<project_id>/src`. The active host's home folder can differ from a PC editor's working directory. When both a managed and a bundled copy exist, the managed installation takes priority. A shared Android downloads folder is for transferring an archive. Placing files there doesn't activate a worker.

**Settings → Extensions → App plugins → Add ZIP** reviews a package. Enabled installations need user approval for their files. A new folder or changed files outside the normal installation process can appear as **Not approved** and stay off. Inspect the changes before enabling them.

Worker state is associated with the stable plugin ID. Persistent `chrome.storage.local`, locally persisted `sync` values and alarms survive reloads. A folder rename keeps the stable ID. **Update ZIP** preserves the selected installation's identity, stored state and enabled state. **Install as new** creates a separate ID and requires a separate agent connection.

An archive may have at most 5,000 entries, 32 MiB per unpacked file and 128 MiB in total. Use relative paths and one unambiguous manifest root. Traversal, absolute paths, drive paths and duplicate canonical names are rejected. AntiGem checks the manifest and background files. If an enabled replacement fails to load, the older files and worker are restored. A disabled package waits until enabled for execution.

## App and worker lifecycle

1. AntiGem starts or reuses a Node.js plugin host. In phone mode the host is tied to the Android app process. In server mode it can run on the connected server through the authorized connection.
2. An enabled worker loads immediately. Top-level code, timers and listeners can run before a tool request. `runtime.onInstalled` fires on a new ID or changed version. `runtime.onStartup` runs on each worker load.
3. The host polls browser tabs at approximately 300 ms intervals. Registered content scripts can run on matching pages without an MCP call.
4. A tool call arrives as `{type:"mcp_tool_call", tool, args}`. The worker should validate arguments, perform the authorized action and return a result.
5. **Refresh** checks installed entries and their enabled state. **Reload** restarts the installed worker after a code change. Updating the source draft still requires installing its new package.
6. Disabling or unloading removes registrations, timers, ports and active contexts. Reloads reset worker variables and session storage. Keep recoverable job state in durable storage before restarting.
7. Stopping a worker cannot reverse completed web requests, file changes or actions already accepted by a site.

Workers stay available while the host runs. Android can stop a background process. Plugin alarms cannot wake a stopped application. Persisted schedules can resume when the worker loads.

## JavaScript environment

Workers have `chrome`, `browser` (same object), `self`, `globalThis`, `console`, timers, `fetch`, URL utilities, TextEncoder/Decoder, Blob, FormData, Request/Response/Headers, AbortController/Signal, Web Crypto, performance, structuredClone, atob/btoa, Event/EventTarget/MessageEvent, navigator and location. WebSocket is present only if the embedded Node version provides it. It provides outgoing WebSocket connections only.

No worker DOM, window, document, localStorage, IndexedDB, Node `require`, `process`, arbitrary built-in module imports or Node HTTP/TCP listen APIs are provided. Use `chrome.storage` instead of localStorage. Package dependencies as relative files. Static ES imports must be relative and stay in the package; dynamic relative imports and classic `importScripts(...relativeFiles)` use the same package boundary. Module initialization is limited to ten seconds of synchronous VM execution. Async page/API operations have their own deadlines.

Install code only from trusted sources. The worker compatibility environment cannot safely isolate a malicious plugin. File privileges and website access should be declared deliberately. `fetch` is the Node host's network fetch and does not automatically inherit WebView cookies or enforce manifest host patterns; perform authenticated website fetches inside a permitted page when that is needed.

## Content scripts

`ISOLATED` is the default and creates an extension-specific world; `MAIN` shares the page's JavaScript global environment and has no injected Chrome facade. Isolated contexts have Chrome APIs and communicate over a CDP binding. The DOM is shared. A page navigation destroys content contexts and ports. Scripts register for future documents and are injected into the currently loaded top frame when enabled.

`document_start` runs when Chromium executes the registration; other `run_at` values currently run at DOMContentLoaded or immediately if already ready. `document_idle` is not Chrome's full idle scheduling. `all_frames` affects future documents; enabling on an existing document initially injects the top frame only. Dynamic registrations are memory-only; `persistAcrossSessions`, match_origin_as_fallback and match_about_blank are not implemented. Register them again on worker startup.

Disabling cannot reverse changes a content script has already made. Guard DOM listeners and avoid uncontrolled global mutation. MAIN-world page code can observe and modify your helpers.
