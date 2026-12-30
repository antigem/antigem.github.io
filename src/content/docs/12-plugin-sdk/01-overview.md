---
title: Build a two-file AntiGem plugin
sidebar: Overview
description: Create a minimal tool, validate input in its worker, install a ZIP, call the tool from a coding chat and inspect its result.
updated: 3.0.0-beta.11
---

AntiGem calls a WebView extension an **app plugin**. A plugin can provide tools to coding agents and [Markdown skills](./04-skills.md) describing how to use them. This guide builds **Hello MCP**, a small plugin that greets a name and remembers the number of greetings.

For an agent-led example, try [Make a word-counter plugin](/docs/guides/make-a-plugin/). For an existing package, see [Install and manage app plugins](/docs/tools-and-extensions/custom-plugins/).

## Prepare the host

1. For phone development, finish AntiGem's local Linux setup and make sure Node.js is available in that environment. In server mode, check the active server's Node.js installation and connection. Plugin files and the worker can live on that server, while the browser UI stays on Android.
2. Open **Settings → Extensions → App plugins**. If **Refresh** reports that the bridge or worker host cannot start, address that before testing code.
3. On a PC, use **Repositories → For plugin authors → Download plugin SDK ZIP** to get the API reference and example sources. You can also create the following two files directly with an editor.

## Create and install manually

Create a folder named `hello-mcp`. Inside it create **manifest.json** with this content. The only requested permission is storage for the running count.

```json
{
  "manifest_version": 3,
  "id": "hello-mcp",
  "name": "Hello MCP",
  "version": "1.0.0",
  "permissions": ["storage"],
  "background": { "service_worker": "worker.js" },
  "mcp_tools": [
    {
      "name": "hello",
      "description": "Greet one name and return the number of greetings.",
      "inputSchema": {
        "type": "object",
        "properties": {
          "name": { "type": "string", "minLength": 1, "maxLength": 80 }
        },
        "required": ["name"],
        "additionalProperties": false
      }
    }
  ]
}
```

Create **worker.js** in the same folder. The worker checks arguments itself. The tool schema helps callers construct input, but the host still passes input to your code. The Promise chain serializes count changes if multiple callers arrive together.

```js
let pending = Promise.resolve()

async function greet(args) {
  if (!args || typeof args.name !== 'string' ||
      !args.name.trim() || args.name.length > 80 ||
      Object.keys(args).some(key => key !== 'name')) {
    throw new Error('Provide one name with 1 to 80 characters')
  }
  const { count = 0 } = await chrome.storage.local.get('count')
  const next = count + 1
  await chrome.storage.local.set({ count: next })
  return { greeting: 'Hello ' + args.name.trim(), count: next }
}

chrome.runtime.onMessage.addListener(message => {
  if (message.type !== 'mcp_tool_call') return
  if (message.tool !== 'hello') throw new Error('Unknown tool')
  const job = pending.then(() => greet(message.args))
  pending = job.catch(() => {})
  return job
})
```

Zip the **contents** of the folder. The top of the archive should contain `manifest.json` and `worker.js`. No Node dependencies or bundled AntiGem runtime files are needed for this example.

1. On Android choose **Settings → Extensions → App plugins → Add ZIP**. Select the ZIP file.
2. Review the plugin ID, folder, requested access and version. Confirm **Install** if they match this example.
3. Under **Installed**, check that the plugin is enabled and lists a tool. An enabled worker can run as soon as it loads.
4. Open **Settings → Agents → your coding agent → MCP servers**. Choose **Custom Plugin MCP → Hello MCP** and tap **Save** or **Add**.
5. Start a fresh chat with a tool-capable model. Ask **“Call the hello tool on Hello MCP with the name Ada. Show the result without calling any other tools.”**

## Check the result

On the first call with empty storage, expect a greeting for Ada and a count of 1. A second call should produce 2. Inspect the actual tool output in chat. If you only see a sentence from the model, confirm a call took place.

To check input validation with the [developer MCP](./02-developer-mcp.md), request a test call with an empty name. Expect an error without changing the count. **Reload** the enabled plugin and call it again. The count in local storage should survive the worker restart.

If the install reports a duplicate ID, decide whether to update the original or make a separate installation. An in-place update can preserve earlier test data. See [package identity and lifecycle](./03-lifecycle.md).

## Create with a model in the app

Give your authoring agent the **Plugin Developer** preset. Start with `webview_extension_docs`, then create a draft, write the files, package and inspect them before an installation request. Review the approval on your phone. `webview_extension_test` can list tools or call one. Worker logs help diagnose failures.

The developer tools and the finished plugin have separate connections. Use **Custom Plugin MCP** for normal use. Remove or disable developer access after authoring if it is no longer needed.

## Find the API you need

| Guide | Use it to |
| --- | --- |
| [Developer MCP](./02-developer-mcp.md) | Create drafts, inspect source, install updates and diagnose errors |
| [Manifest and lifecycle](./03-lifecycle.md) | Plan permissions, IDs, storage and worker startup |
| [Skill files](./04-skills.md) | Write task instructions and supporting references |
| [Repository format](./05-plugin-repository.md) | Publish a compatible plugin catalog and version updates |
| [PC development](./06-pc-development.md) | Author on a computer and run in AntiGem |
| [Chrome API reference](./07-chrome-api.md) | Check the implemented extension methods, events and limitations |
| [Native API](./08-antigem-api.md) | Work with authorized files, uploads and the phone's browser |
| [MCP protocol](./09-mcp.md) | Configure a client and understand request and response behavior |

The tagged [sample project](https://github.com/antigem/antigem/tree/v3.0.0-beta.11/extension_docs/examples/hello-mcp) and [tool schemas](https://github.com/antigem/antigem/blob/v3.0.0-beta.11/extension_docs/developer-tools.json) are also included in the downloadable SDK.

To port an existing Chrome extension, check every method against the reference. Use relative dependencies, declare callable tools and handle `mcp_tool_call`. Desktop popups, options pages and side panels cannot provide a user interface in AntiGem.
