---
title: Connect an installed plugin over MCP
sidebar: MCP protocol
description: Choose a plugin by ID, discover tools, handle tool-list changes and diagnose worker or connection failures.
updated: 3.0.0-beta.11
---

An installed, enabled plugin gets its own MCP endpoint. Tool discovery and calls are scoped to that plugin's stable ID. Two different plugins can each have a tool called `hello` without sharing a tool list.

## Model configuration

1. Install the [starter plugin](./01-overview.md) or your own package. In **Settings → Extensions → App plugins**, check its ID and make sure it is enabled.
2. Open **Settings → Agents → your coding agent → MCP servers → Custom Plugin MCP**. Select that installation and review the generated URL. The preset fills its ID and private device header.
3. Save or add the entry. Start a fresh chat with a tool-capable model. Ask which tools the plugin offers and inspect the actual tool list.
4. If you want to create, edit or test a development draft, connect [Plugin Developer](./02-developer-mcp.md) separately.

The default release plugin host uses loopback port **8867**. The native phone tools server normally uses **8767**. Use the values displayed for the current connection. A plugin host can also run on a remote server through AntiGem's connection. Check the active machine before interpreting `127.0.0.1`.

A client configuration for the sample plugin can look like this. Keep real connection headers in a protected local configuration. Never publish them or insert them into a chat.

```json
{
  "mcpServers": {
    "hello_demo": {
      "serverUrl": "http://127.0.0.1:8867/mcp?extension=hello-mcp",
      "headers": {
        "X-Device-Id": "REPLACE_WITH_PRIVATE_DEVICE_VALUE"
      }
    }
  }
}
```

Use the server format expected by your client. The endpoint's `extension` query parameter uses the installed ID. Renaming a folder does not change that ID. **Install as new** can give a second copy a different identity.

## Transport

Send JSON-RPC 2.0 requests as HTTP POST with `Content-Type: application/json` and the configured `X-Device-Id`. POST replies are JSON and require no session ID. Requests with no JSON-RPC ID are notifications and receive HTTP 202 without a response body.

| Method | Parameters | Result |
| --- | --- | --- |
| `initialize` | Protocol version, client info and capabilities | Negotiated version, tool capabilities, server name and manifest version. A plugin with skills can also include instructions. |
| `ping` | Empty object | Empty object |
| `tools/list` | Empty object | `tools` array of names, descriptions and input schemas for this plugin. No pagination. |
| `tools/call` | `name` and an `arguments` object | MCP content result. Check `isError` before using the content. |

Start with discovery. This JSON is the body of a request to the selected plugin's endpoint.

```json
{"jsonrpc":"2.0","id":1,"method":"tools/list","params":{}}
```

After confirming that the sample plugin offers **hello**, a call can use the following body.

```json
{
  "jsonrpc": "2.0",
  "id": 2,
  "method": "tools/call",
  "params": {
    "name": "hello",
    "arguments": { "name": "Ada" }
  }
}
```

The sample worker increments its saved greeting count. A tool call can have real effects. Use discovery alone when all you need is a list.

### Listen for changed tools

When the client accepts `text/event-stream`, initialization can advertise `capabilities.tools.listChanged`. A client can also open an HTTP GET to the same scoped endpoint with `Accept: text/event-stream` and the same private device header. The event stream can stay open across a worker replacement.

When `notifications/tools/list_changed` arrives, request **tools/list** again. A client without a notification stream needs to refresh after updates. If a current chat keeps the previous tools, reopen the agent's MCP page and start a new chat after the configuration reloads.

## Worker contract

The host delivers `{type: "mcp_tool_call", tool, args}` to `chrome.runtime.onMessage`. Validate the tool name, argument types and allowed operations inside the worker. A schema describes the input but the host does not automatically validate every field.

A handler can return a Promise or use `sendResponse`. For a delayed callback, return `true` to keep the response channel open. The message deadline is 180 seconds. For longer operations, return a job ID and provide separate status and cancellation tools. If a job must survive restarts, persist recoverable state.

A response containing a `content` array goes through as MCP content. Other JSON values are encoded as text. A worker exception can appear as a normal JSON-RPC result with `isError: true` and a text message. Inspect both protocol errors and tool errors.

## Diagnose errors

| Result | Check |
| --- | --- |
| HTTP 400 | The URL needs a nonempty `extension` parameter. |
| HTTP 401 | Verify the selected installation and private device identity. For **Device ID changed**, choose **Edit → Save** in the app. |
| HTTP 403 on the event stream | Check the client's origin and the selected local host. |
| HTTP 404 | Confirm the plugin ID is installed, enabled and loaded. Inspect the startup log. |
| HTTP 405 | Use POST for a JSON-RPC request. GET is for clients requesting a server-sent event stream. |
| HTTP 413 | Reduce the request body. The host limits incoming bodies to 64 MiB. |
| JSON-RPC `-32601` | The requested method is unavailable. |
| Tool error or stale list | Check the plugin version, refresh discovery and compare the requested arguments with the current tool schema. |
| No response from the worker | Check that a listener handles the message, settles its Promise or holds a callback channel open. |

## Development and management endpoints

These interfaces are for authorized local development clients. For a normal installation use **App plugins** or the [developer MCP](./02-developer-mcp.md), which can present the permission review. The native browser bridge requires the device header.

| Path under `/api/browser/extensions` | Request and result |
| --- | --- |
| Base path | GET returns `success` and an `extensions` list with ID, folder, access, version and enabled state. |
| `/refresh` | POST `{}` reconciles installed files and live workers. |
| `/toggle` | POST `{id, enabled}` changes whether the plugin runs. |
| `/reload` | POST `{id}` refreshes an enabled worker. A disabled one stays off. |
| `/rename` | POST `{id, folder_name}` changes the managed folder and returns metadata. |
| `/install` | POST `{zip_path, folder_name, update_id?}` requests a ZIP installation or update. Review the target and approval on the phone. |

For the separate plugin host, authenticated `/health` reports readiness and tool count, `/extensions` lists loaded workers and `/extension/logs` accepts a plugin ID and an optional limit of 1–200. Prefer **webview_extension_logs** to inspect a plugin through the developer server. Redact paths, requests and personal data before sharing errors.

The host's load, unload, reload and tab-preparation routes manage runtime state. Use AntiGem's manager for persistent changes. Private page-context channels belong to the runtime. Resource URLs from `chrome.runtime.getURL` are generated per load. Keep relative resource paths and regenerate URLs after a reload. HTML resources cannot supply an extension UI.

## Validation

On the phone, check worker startup, discover the tool, then run a controlled call. Inspect the result in the agent's tool card and verify the expected effect independently. If a plugin changes a website, use a test environment and inspect the result there. Updating a running worker can interrupt jobs held only in memory.
