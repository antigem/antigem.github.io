---
title: Install and manage AntiGem plugins
sidebar: App plugins
description: Review a plugin's access, install from a ZIP or GitHub repository, connect its tools to a chat and update or remove it.
updated: 3.0.0-beta.11
aliases: ["plugins", "install plugin", "add zip"]
---

An **app plugin** can add tools, instructions or behavior inside AntiGem's browser. In local mode its worker runs in AntiGem's Linux environment. In server mode the worker can run on the selected server while interacting with the phone's browser. Check the target before installing. Use **Settings → Extensions → App plugins** to install it. Then connect its tools separately for each coding agent.

If the instructions refer to a Claude Code or Codex marketplace, use **Settings → Agents → that agent → Plugins**. For a package ending in `.agapp`, open [Mini Apps](/docs/power-features/mini-apps/) instead.

## Review before installing

An enabled plugin can run code immediately, before you ask an agent to use it. Check the source, author and version. Review **What it can do** and **Websites it can act on**. Every plugin can use the internet. If a permission or source is unclear, cancel until you understand it.

| The plugin asks for | Why to check |
| --- | --- |
| Your files and phone actions | It may read or change files and interact with accessible pages. |
| Website cookies or full control of web pages | This can expose signed-in sessions and what you type. |
| Run code on websites | Verify the listed sites. A tool for one site rarely needs access to every site. |
| Browser tabs or the current tab | Review which pages it can see or operate on. |
| Run on a schedule | It can work in the background while the app and plugin host are running. |
| Its own saved data or downloads | Find out what it stores and how you can remove it. |

A store listing, a successful load or a small number of requested permissions cannot establish whether code is trustworthy.

## Install from a ZIP

1. Obtain the plugin ZIP from its author. A valid AntiGem package includes `manifest.json` and a worker with tools, a `skills/` folder with Markdown guides, or both. Files can be at the ZIP root or inside one enclosing folder.
2. Open **Settings → Extensions → App plugins → Add ZIP**. Choose the archive in Android's file picker.
3. Check the version, **Folder name** and access request. Use a unique name. If the plugin already exists, decide whether to update or install a separate copy.
4. Tap **Install** for a package you trust. Wait for startup. Under **Installed**, check the plugin name, ID, version and tool or skill count. Use **Details** to review its access again.
5. If an approval warning keeps the plugin off, verify the files and source before turning on its switch. Installing from the app is preferable to placing executable files in shared storage.

![Add ZIP installs a local package. Repositories opens the catalog.](/screens/b11-app-plugins.webp "phone")

## Install from a repository

1. Open **App plugins → Repositories**. In **GitHub repository**, enter a trusted public source in `owner/repo` form, a GitHub URL or `owner/repo@branch` for a particular branch or tag.
2. Tap **Add repository**. Wait for the list. Use **View** to inspect a package, its author, source and requested access.
3. Select **Install** and review the confirmation. If a folder name conflicts with another plugin, choose a distinct folder. Check the installed version back under **App plugins**.
4. Later, use the refresh icon to **Check for updates**. The pencil opens **Edit repository**. Removing a repository stops checking that source for updates. Installed plugins stay on the device.

A GitHub source for a regular app or another agent's marketplace may have no AntiGem plugin list. Check the repository address, branch and whether it contains a compatible package.

![Before adding a GitHub source, review the owner and the code you will run.](/screens/b11-plugin-repos.webp "phone")

## Give a plugin to a coding agent

1. Under **App plugins → Installed**, confirm that the intended entry is enabled. Check the ID if two versions have similar names.
2. Open **Settings → Agents → the agent → MCP servers**. Choose **Custom Plugin MCP** in the presets and pick the **installed plugin**. **Plugin Developer** is for creating plugins.
3. Review the prefilled connection. Tap **Save** or **Add**. Keep the generated header private. Start a new chat with that agent.
4. Ask **“Which tools does this plugin provide? List them without using them.”** Check the tool list in Settings too. For a plugin with instructions, type `/plu:` and pick the plugin and skill.
5. Repeat only for other agents that need it. A skill-only package can provide guides without offering a custom action.

## Update, reload or keep a second copy

Finish active plugin jobs first. Updating or reloading can interrupt work in memory. A request already accepted by an outside service may continue.

- **Refresh** checks installed entries and configured sources. **Reload** restarts an enabled plugin's existing worker. It cannot copy edits from a separate development draft.
- **Update** uses a newer version offered by the repository. **Update ZIP** lets you choose a replacement package. Check **New in this update** before proceeding. An in-place update preserves the plugin ID and stored data. If a replacement for an enabled plugin fails to load, AntiGem attempts to restore the prior package.
- **Install as new** makes a separate installation under another folder name and ID. Connect that copy to each intended agent separately.
- **Download as ZIP** exports the installed package to `Downloads/AntiGem`. Inspect its contents for private values before sharing. Keep a separate backup of any important working data.

## Disable or remove it

1. Finish any current task. In **App plugins**, turn the switch off to stop loading the plugin while keeping the installation.
2. For removal, tap its bin. Check which directory will be deleted. If this folder contains your source, export or copy it first.
3. Leave **Also delete its stored data** unchecked if you need the plugin's data after a reinstall. Selecting it removes that data too. Confirm **Remove** only after reviewing the consequences.
4. Remove the corresponding MCP entry from each agent and start new chats. If a built-in package returns after restart, turn its switch off to keep it disabled.

Disabling a plugin cannot undo page changes or external actions already completed.

## When a plugin fails

| What happened | Recovery |
| --- | --- |
| The ZIP isn't accepted | Check the manifest location and referenced worker files. A regular browser extension may need to be adapted for AntiGem's supported APIs. |
| Not approved after the files changed | Compare the installed files with the trusted source. Only approve the new contents if expected. |
| Missing from Custom Plugin MCP | Tap **Refresh**. Verify that it is enabled and provides a tool or skill. |
| Tools missing in only one chat | Check that agent's MCP list and current host. Start a fresh chat. See [MCP connection status](/docs/tools-and-extensions/mcp-explained/). |
| A website tool no longer works | Check the tab, site access and whether the page changed. Use a test account. Review worker logs with the developer tools if you maintain the plugin. |

To create a simple tool, follow [Make a plugin](/docs/guides/make-a-plugin/). Authors can also open **Repositories → For plugin authors** for **View guide**, **Download guide** and **Download plugin SDK ZIP**.
