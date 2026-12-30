---
title: Set up and use Antigravity
sidebar: Antigravity
description: Sign in with Google, switch saved accounts, set thinking and command rules, use the browser or voice calls and reconnect the agy hub.
updated: 3.0.0-beta.11
aliases: ["agy", "sign in with google", "switch google account", "google login"]
---

Antigravity is Google's coding agent. AntiGem runs a program called **agy** on the selected host. Its **hub** handles sign-in, models, tools and ordinary Antigravity chats. [Cloud projects](/docs/agents/cloud-agents/) have their own setup and run on a Google machine.

## Install agy and sign in

![A new Antigravity chat offers Install and Server logs when the CLI is missing.](/screens/b11-agy-start.webp "phone")

1. Open **Settings → Agents → Antigravity → CLI & updates**. If the agent is missing, [enable it](/docs/agents/overview/).
2. Check the installation location. Tap **Install agy** if offered. Wait for the log to finish. Look for the version under **Antigravity CLI (agy)**. On a local x86_64 installation, AntiGem runs the Linux x64 version through its own libraries.
3. Go back to **Antigravity → Google account**. Wait for the hub to start. Tap **Sign in with Google** and finish in your browser.
4. Return to AntiGem. If the page is still waiting, tap **Check** and allow a moment for the account to appear. If you chose the wrong account, use **Sign out** or the saved account steps below.
5. Start a new **Antigravity** chat. Choose a model that appears for this Google account. Send **“Give me one example of a helpful README title. Don't use tools.”** A reply confirms the conversation is working.

This setup uses a Google account. If you have a third-party API key instead, [choose an agent for its API format](/docs/agents/bring-your-own-models/).

:::gallery
![The installer checks the selected machine. On this emulator it offers the Linux x64 build.](/screens/b11-agy-cli.webp "frame")

![After installation, open Google account and use Sign in with Google.](/screens/b11-agy-login.webp "phone")
:::

## Keep two Google accounts and switch between them

1. Open **Settings → Agents → Antigravity → Saved accounts**. Look for **Signed in now** beside the current account.
2. If it is not saved yet, tap **Save** to keep a copy for switching back. Finish active work before changing accounts. A switch can interrupt a reply.
3. Tap **Add account** and follow the new Google sign-in. If AntiGem asks about the existing sign-in, saving it first lets you return without signing in again.
4. To change back, tap **Switch** beside the previous account. On a small screen look for the account-switch icon. Check the checkmark and **Signed in now** before starting a task.
5. To remove a saved copy, tap its bin and review **Delete saved copy**. Removing the active copy leaves the current account signed in. Use **Google account → Sign out** to end that sign-in.

On some connected computers, agy keeps the login in the system keychain. The page explains when it cannot switch accounts there.

![Saved accounts starts empty. Add account starts a separate sign-in.](/screens/b11-agy-accounts.webp "phone")

## Choose a model and change thinking

Tap the model name near the message box. Search the models available to your current account. Select a model, then open the sliders beside its name and choose **Thinking** if offered. Pick a lower level for a short question or try a higher one for reasoning about several files.

Wait for the current reply to finish before changing levels. A model with only one variant has no level selector. Models sharing a quota group can also share a reset time. See [Models and limits](/docs/agents/models-and-usage/) before switching to escape a limit.

For a long conversation, open **Context → Compact now** if offered. Keep important decisions in a separate note before confirming **Compact**. The agent continues from a summary. The context meter may show an estimate until the next reply.

## Decide what requires approval

Open the sliders in a connected, non-cloud chat and choose **Permissions**. Changing the preset here updates the Antigravity hub on the displayed machine. It can affect other chats and projects on that host. A project's own override takes priority.

| Chat choice | Commands and files outside the project |
| --- | --- |
| Default | Ask before running commands or accessing files outside the workspace |
| Full machine | Ask before commands and allow file access outside the workspace |
| Turbo | Automatically run commands and allow file access outside the workspace |
| Custom | Open Settings to choose command and outside-file policies separately |

For a first project, choose **Default**. In **Settings → Agents → Antigravity → Commands & Permissions**, turn on **Review File Edits & Writes** if you want to inspect edits before they land. Set **Artifact Review Policy → Always ask** to review documents the agent creates.

Try **“Read README.md and propose a new heading. Wait before editing.”** If you approve the suggestion, ask the agent to make that one edit. Read the request above the message box and inspect the path. Choose **Allow** for a single action, or **Deny** with a note. Under **Always…**, choose **For this conversation**, **In this workspace** or **Everywhere** only if the displayed action is appropriate for that whole scope.

### Find and change a rule

From **Commands & Permissions**, review these controls.

- **Approval duration → Default Approval Scope** offers **Run Once**, **This Chat** and **Workspace** for approvals using the default duration. A choice explicitly made on a request uses that scope.
- **Projects** shows **Inherit global settings** or a custom override. Check this first if one folder behaves differently from the rest.
- **Permission rules → Filter rules** separates commands, MCP tools, reads and writes. Inspect a rule's **Decision**. Use **Delete Rule** and confirm to remove it.
- **Permission rules → Add Rule** lets you choose the operation, enter a narrow target pattern and select **Allow**, **Ask** or **Deny**. For example, choose **Command**, enter `git status`, select **Ask** and tap **Save Rule**.
- **Terminal Sandbox Isolation** can limit command access to the network. Check this if an approved command cannot reach a service.

### Turbo and tool access

**Turbo only** keeps existing MCP tool rules. **Also allow all MCP tools** adds a global rule covering current and future MCP tools across projects on that host. Those tools may interact with the browser, terminal and other private data. Review the host name and tool list before deciding.

When leaving Turbo, check **Permission rules → Filter rules → MCP Tool**. AntiGem can remove the rule it created when the grants are unchanged. Edited or pre-existing rules can remain active. If prompted while Turbo is already enabled, **Keep current rules** declines a new grant.

:::gallery
![Commands & Permissions separates approval duration, project overrides and artifact review.](/screens/b11-agy-review.webp "frame")

![Security Presets controls access on the selected host. File review has its own switch.](/screens/b11-agy-security.webp "frame")
:::

## Connect tools and add instructions

1. Open **Antigravity → MCP Servers → Quick Presets & Templates**. Choose a tool such as **Browser** and complete its setup.
2. Tap **Test & Refresh** and inspect the listed tools. Ask the agent to name the connected tools before using one. Turn off a server's switch to stop loading it.
3. For packaged integrations, review the source and required credentials under **Cascade MCP Catalog**. Choose **Custom server** for a server you supply.
4. Open **Skills** to choose a scope, browse instructions or add a trusted GitHub source. Open **Plugins** to review installed extensions, add from GitHub or browse **Store**. Review the capabilities each extension adds.

If a disabled server keeps opening a login page, check for a second copy in a project or plugin. Update the host's bridge if needed. After current work finishes, restart the bridge if a previous connection is still running.

:::gallery
![Antigravity calls its preset group Quick Presets & Templates.](/screens/b11-agy-mcp.webp "frame")

![Check whether a skill belongs to the project or the global list.](/screens/b11-agy-skills.webp "frame")

![Installed and Store are separate tabs for this agent.](/screens/b11-agy-plugins.webp "frame")
:::

## Open this chat in a browser

In a non-cloud chat, tap the sliders, then **Browser → Turn on** if asked. Choose **In the app's browser**, **In your browser** or **Copy the link**. An existing chat opens its conversation. A fresh draft can open the web home page. If agy runs on another machine, open the copied link on that machine.

The sign-in link works once for two minutes. A signed-in browser can retain access for 30 days, including access to terminal tools. Keep links private. Turn off **Antigravity → Connection & privacy → Browser access** to sign every browser out.

To ask an agent to interact with a website, configure the **Browser** MCP tool separately. Opening your chat in a browser does not grant the agent control of websites.

![Review the connection and privacy options before opening Browser access.](/screens/b11-agy-privacy.webp "frame")

## Make and end a voice call

In a ready, non-cloud Antigravity chat, choose **Start voice call**. Check the overflow menu on narrow screens. Allow microphone access when prompted. Use mute or captions as needed and tap **End call** when finished. Minimizing a call keeps it active.

In **Antigravity → Voice calls**, **Call from anywhere** enables the Quick Settings tile and launcher shortcut. A tap during a call ends it. **Floating call window** can show the active call over another app when Android permits overlays.

![Use the tile or home shortcut to start a call. A floating call window is optional.](/screens/b11-agy-voice.webp "frame")

## Fix a connection or sign-in problem

| What happened | What to do |
| --- | --- |
| Sign-in is unavailable | Check **CLI & updates** for a version. Tap the chat status dot and start or restart the hub if offered. Return to **Google account** when the hub answers. |
| Signed in, but models or cloud projects are missing | Verify the active account and plan. Refresh the model list. For cloud work, check [cloud setup and eligibility](/docs/agents/cloud-agents/). |
| Permission controls are missing or a change won't save | Check whether this is a cloud chat. Reconnect to the original host, reopen **Commands & Permissions** and tap **Refresh** or **Retry connection**. Review the loaded values before changing them again. |
| The hub stopped connecting after an agy update | Read **Settings → About & help → Troubleshoot**. For a connection compatibility issue, review **Antigravity → Connection & privacy → WebSocket connection**. Switching restarts the app and can increase memory and data use. Turn it back off to return to the prior connection. |
| Sign-in, chat or tools broke after changing telemetry settings | Under **Connection & privacy**, review **Disable AGY telemetry uploads** on the machine that starts the hub. The optional proxy can affect the connection. Restore the previous setting when work is idle. Normal model requests still go to Google. |
| No voice call support | Check that the host runs agy 1.5 or newer, the account supports calls and microphone access is allowed. A server proxy must support the voice WebSocket connection. |

For an update, open **Antigravity → CLI & updates → Check for updates**, review the version, then **Update → Update selected** if offered. The x86_64 installation uses this route for updates. Installing one restarts the server, so let current work finish first.
