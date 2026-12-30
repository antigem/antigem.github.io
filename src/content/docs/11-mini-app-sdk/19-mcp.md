---
title: Call tools with AntiGem.mcp
sidebar: MCP tools
description: Declare a single tool or read-only service, inspect available tools, handle per-call review and diagnose missing grants.
updated: 3.0.0-beta.11
---

A Mini App can ask AntiGem to perform a specific action, such as listing notes, through `AntiGem.mcp`. The SDK checks the app's own manifest and the user's decisions. A coding agent's personal MCP settings do not grant permissions to Mini Apps.

To give an agent tools for writing Mini Apps, see [Mini App Developer MCP](./09-developer-mcp.md). The API on this page is for JavaScript **inside** an app.

## Declaring servers

Start with one operation. This complete example manifest allows the app to ask for just `notes_list` and requests a review before each call.

```json
{
  "manifest_version": 1,
  "id": "com.example.notelist",
  "name": "Note list",
  "version": "1.0.0",
  "permissions": {
    "mcp": {
      "notes_mcp": {
        "tools": ["notes_list"],
        "ask": true
      }
    }
  }
}
```

The normalized permission is `mcp:notes_mcp/notes_list`. The user can grant or deny each named tool independently. Replace the value of `notes_mcp` according to the scope the feature requires.

| Value for a server | Scope |
| --- | --- |
| `["notes_list", "notes_get"]` | Only the named tools, each with its own permission |
| `"read"` | The server's recognized read-only tools. The permission is `mcp:notes_mcp`. |
| `true`, `"*"` or `"all"` | The whole server under one permission, including tools that change data |
| `{"tools": ["notes_list"], "ask": true}` | Ask for a decision on each call to the listed tool |
| `{"tools": "read", "ask": ["notes_get"]}` | Request read-only operations and ask before the named call |
| `false` or `null` | No declaration |

An object with no `tools` entry defaults to the whole server. The older forms `"mcp": "notes_mcp"` and `"mcp": ["notes_mcp"]` also cover the whole server. `"mcp": true` alone names no server and is ignored with a warning. Use `required_permissions` sparingly. A required `"mcp"` includes every declared MCP permission.

## Available servers

| Server | What it can reach |
| --- | --- |
| `notes_mcp` | Notes and to-do lists. Read-only includes `notes_list` and `notes_get`. |
| `theme_mcp` | App themes. Read-only includes listing, inspecting, exporting and obtaining theme tokens. |
| `language_mcp` | Language catalogs and translation tools. The AI reply language setting is excluded. |
| `browser_mcp` | AntiGem's built-in browser tabs. Even read-only calls can reveal private pages. |
| `terminal_mcp` | Terminal sessions. Access to session output can expose private data. |
| `android_automation_mcp` | Android Automation actions, subject to device setup and access |
| `pet_mcp` | AntiGem pet tools |
| `extension_<id>` | A specific installed and enabled AntiGem plugin's exported tools |

Read-only discovery uses recognized built-in tools and tool annotations. Check what `list` actually returns. A request for read-only access may yield no eligible tools. Mini Apps cannot use Jarvis or the plugin and Mini App developer servers. A custom URL configured for an agent is not automatically available through this API.

## API

| Method | Result |
| --- | --- |
| `AntiGem.mcp.list(server)` | A Promise of an array of currently permitted tool definitions, including names, descriptions and input schemas |
| `AntiGem.mcp.call(server, tool, args?)` | A Promise of the tool result. The arguments default to an empty object. Inspect `content` and `isError`. |

For the example manifest, add these elements to **index.html** and load your JavaScript after them.

```html
<button id="showNotes" type="button">Show one note summary</button>
<pre id="result" aria-live="polite"></pre>
<script type="module" src="app.js"></script>
```

In **app.js**, request the exact permission and handle both a rejected request and an error returned by the tool. A note summary can contain private text. This example displays it only inside the app.

```js
const button = document.querySelector('#showNotes')
const result = document.querySelector('#result')
button.onclick = async () => {
  button.disabled = true
  try {
    const permission = 'mcp:notes_mcp/notes_list'
    const state = await AntiGem.permissions.request(permission)
    if (state !== 'granted') {
      result.textContent = 'Notes access is off.'
      return
    }
    const tools = await AntiGem.mcp.list('notes_mcp')
    if (!tools.some(tool => tool.name === 'notes_list')) {
      result.textContent = 'This tool is unavailable.'
      return
    }
    const response = await AntiGem.mcp.call('notes_mcp', 'notes_list', { limit: 1 })
    const text = (response.content || [])
      .filter(item => item.type === 'text')
      .map(item => item.text)
      .join('\n')
    result.textContent = response.isError ? 'The tool failed. ' + text : text
  } catch (error) {
    result.textContent = error.name + ' — ' + error.message
  } finally {
    button.disabled = false
  }
}
```

## Two separate decisions

The user grants access to a server or an individual tool. For sensitive access, AntiGem can require typed confirmation. A later call can prompt again with the tool name and arguments. **Allow** accepts that call. **Always allow** remembers the choice for that tool. **Deny** stops the action.

By default, controls for the phone, browser, terminal and plugin servers get additional review. Changes to notes, themes or translations can also require confirmation. To request review again, long-press the Mini App and turn on **App info → Ask before each call** for that server. Turning the switch on clears remembered per-tool approvals for it.

## Limits and errors

- **NotAllowedError** can mean the server is unavailable to Mini Apps, the manifest omitted the tool, the user declined or the selected tool exceeds a read-only grant.
- **NotFoundError** means the server or tool name is unknown. Verify the exact IDs and installed plugin state.
- **OperationError** indicates a built-in service reported a protocol error. A plugin can also reject its call. Handle rejected Promises as well as returned results with `isError`.
- **Empty list** can mean no tools currently match the grant. Request permission from a visible page before listing. Reload a development page after the underlying tool definitions change.
- **Background work** cannot ask a user to approve a tool. Bring review-dependent work to a visible page. Workers can list and call tools subject to the same grants. Obtain permissions from the page first.
