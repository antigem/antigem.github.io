---
title: Develop plugins on a PC
sidebar: PC development
description: Use the downloadable SDK, edit a plugin in your own repository, then transfer the package and inspect the worker in AntiGem.
updated: 3.0.0-beta.11
---

On your phone, open **Settings → Extensions → App plugins → Repositories → For plugin authors**. Tap **Download plugin SDK ZIP**. Copy `Downloads/AntiGem/antigem-plugin-sdk.zip` to the computer and unzip it. The archive includes Markdown guides, JSON tool schemas and a minimal example.

## Start here

1. Open the SDK's **README.md** and **lifecycle.md**. Review [manifest and package rules](./03-lifecycle.md) before copying code.
2. Copy `examples/hello-mcp/` to a separate project folder. Change the ID and name when creating a different plugin. Keep the installed ID stable for future updates.
3. Edit the worker and match its tool handler to the manifest. Validate arguments inside the worker. Bundle dependencies with relative paths.
4. Add [skill guides](./04-skills.md), a version and, if desired, a square icon. Include only required permissions and sites. Check the [Chrome](./07-chrome-api.md) and [native](./08-antigem-api.md) references for supported features.
5. ZIP the project contents with `manifest.json` at the archive root. Keep local credentials, development caches and the SDK itself out of the ZIP.

## Using a coding model on the PC

Open the extracted SDK and the separate working folder. For a first change, give the agent a narrow task and a review point.

> Read the SDK README, lifecycle, skills and applicable API references. In my plugin folder, add a tool that counts words in the text I provide. Validate arguments and include one Markdown skill. Use no network or file permissions. Show me the manifest and worker before packaging.

A desktop editor can prepare the files. The Android installation supplies AntiGem's browser and native integration. In remote server mode, check where the bridge stores the plugin and where its Node.js worker runs before relying on any path.

## Testing on the phone

- **ZIP.** Transfer the package to Android. Choose **Settings → Extensions → App plugins → Add ZIP**. For an update, use **Update ZIP** on the correct plugin. Review the new access before confirming.
- **USB.** With your development device already authorized, `adb push my-plugin.zip /sdcard/Download/` copies the archive into Downloads. Use the same picker. A copy alone does not install or execute it.
- **Developer MCP.** For an existing draft, ask the connected agent to package it, request installation and use `webview_extension_test` for discovery and one small behavior test. Read `webview_extension_logs` when startup fails. A ZIP path must be reachable on the active plugin host.
- **Repository.** To offer updates, follow the [GitHub repository format](./05-plugin-repository.md) and increment the version in both the index and manifest.

After approval, inspect **App plugins → Installed** and make sure the plugin is enabled. Choose **Custom Plugin MCP** in your target agent's MCP settings. Start a new chat and compare an actual response with a known input. If a tool acts on a website, use a test page you control and make sure the expected result appears there before relying on it.

### Recover from a bad update

Check whether the failed load restored the preceding version. Read the first worker error and confirm that all referenced files are in the archive. Fix the source and update the intended installation again. **Reload** only restarts the installed worker. Back up any source files you intend to keep before removing an installation.
