---
title: Agent permissions and approvals
sidebar: Permissions and approvals
description: Choose a safe mode, read an action before allowing it, reject with a correction and understand what stays approved across chats.
updated: 3.0.0-beta.11
aliases: ["permissions", "approve", "permission denied", "deny", "read only", "full access"]
---

When an agent wants to edit a file, run a command, visit a site or use a connected tool, AntiGem may ask you to decide. The agent, mode and existing rules determine when you get a prompt. A model can give a text answer without performing the requested action.

## Pick a starting mode

Open the **sliders beside the model** in chat. The control has a different name in each agent. Check the actual mode before giving the agent a project.

| I want to… | What to select |
| --- | --- |
| Inspect a folder with Codex | **Approvals → Read only**. Approve additional access only after reviewing the request. |
| Have Claude suggest a plan first | **Permissions → Plan**. Choose **Keep planning** to revise a proposed plan. |
| Explore without editing in OpenCode | **Mode → Plan**. Use **Permissions → Ask first** for prompts when you switch to Build. |
| Review edits and commands in Antigravity | **Permissions → Default**, then **Settings → Agents → Antigravity → Commands & Permissions → Review File Edits & Writes**. Check project overrides. |
| Ask a question without giving an agent shell tools | Choose **On-device** if you have downloaded a model. Paste only the text it needs. |

The same label can mean different things. For example, **Ask first** in Codex allows project file edits. OpenCode's **Ask first** prompts for file changes. In Codex choose **Read only** if you need the chance to review a request for more access.

![The Codex settings page explains the reach of each mode. Check the selection before starting work.](/screens/b11-codex-rules.webp "phone")

## Review a request above the message box

1. Check the conversation, machine and project. An approval while connected to a computer can affect that computer's files.
2. Read the action, target and reason. For a command, check the full command and working folder. For a change, inspect the path and added or removed lines. For network access, verify the destination and the data it may receive.
3. Choose **Allow** to approve the displayed operation once when that is the choice offered. For extra permissions, read whether the button covers an entire turn or session.
4. If the target is wrong or the action is unnecessary, tap **Deny**. Enter an optional note such as **“Read the sample file inside this folder instead.”** Confirm **Deny**. Use **Back** to return to the request without deciding.
5. Expand the tool step when it finishes. Check the result in the file, command output or browser. Approval means the operation may proceed. It can still fail.

If the panel says **1 of 3**, handle each request in order. The three-dot menu may offer a bulk decision. Read the targets individually, especially when commands and file changes are mixed.

### A question is waiting instead

A question card asks for your input. **Choose one** and **Choose any** indicate how many options you can select. Use **Other…** to type your own answer when offered. Use **Next** for another question and **Back** to revise. On the last one, tap **Submit**. You can use **Skip question** or **Skip all** when available.

Pending approvals take precedence over questions. If the chat seems paused, return to the original conversation and look above the message box. A pending item may be waiting behind an earlier one.

![In this practice chat the action is marked Rejected. The follow-up gives the agent an alternative instruction.](/screens/b11-deny-result.webp "phone")

## How long does approval last?

Tap **Always…** only when you want to see broader choices. The menu varies with the request. Review the exact command, rule or directory in the option.

### Antigravity

**For this conversation** covers this chat. **In this workspace** applies to the project. **Everywhere** is broader. The preset in the sliders can affect all Antigravity chats on this host, with separate project overrides.

To review a grant, open **Settings → Agents → Antigravity → Commands & Permissions → Permission rules**. Filter by operation. Change **Decision** or choose **Delete Rule** and confirm. Review **Projects** for overrides and **Approval duration** for the default scope.

**Full machine** allows access outside the project while keeping command prompts. **Turbo** runs commands automatically and allows outside files. **Also allow all MCP tools** is an additional global choice. An edited or previously existing grant can remain after turning Turbo off. See [Antigravity permissions](/docs/agents/antigravity/).

### Claude Code

**Manual** asks before changes and commands subject to existing rules. **Accept edits** lets file changes through. **Auto**, when available, lets Claude assess actions. **Don't ask** rejects operations without an existing grant. In a plan review, **Approve · review each edit** and **Approve · auto-accept edits** lead to different editing modes.

A suggested **Always…** choice can grant a specific tool, a directory or a mode change. Watch for personal and shared project scopes. Under **Settings → Agents → Claude Code → Permission rules**, inspect **Allowed without asking**, **Always ask** and **Never allowed**. Remove a rule with its bin. Deny rules take priority. See [Claude Code rules and sandbox](/docs/agents/claude-code/).

### OpenCode

**Mode → Build** can make changes. **Mode → Plan** explores and proposes a plan. **Permissions → Ask first** prompts before commands, edits and web access. **OpenCode rules** uses its own configuration. **Allow all** runs those actions without prompting.

**Always allow** can remember the displayed action for that project. Inspect the exact proposed pattern. Review the project's OpenCode permissions if a remembered action is broader than you intended. Choosing a new chat alone may keep that project grant. See [OpenCode settings](/docs/agents/opencode/).

### Codex

**Auto** lets Codex edit and run commands inside the project and can ask before going outside it or online. **Full access** removes the Codex sandbox and confirmation prompts. Use **Read only** or **Ask first** for more oversight.

**Allow for this turn** applies while the current reply is working. **Allow for this session** lasts until a restart. **Always allow** saves the suggested command rule and can affect later commands matching that prefix. A restart clears a session grant but can leave saved rules in effect. Review the host's Codex rules before relying on a fresh start. See [Codex approval modes](/docs/agents/codex/).

:::gallery
![Run Once covers one call. Check the scope before keeping a grant.](/screens/b11-agy-approval.webp "frame")

![Check whether a project inherits the global settings.](/screens/b11-agy-projects.webp "frame")

![Add Rule creates a more specific decision. Review matching rules before expanding a permission.](/screens/b11-agy-rules.webp "frame")
:::

## Stop work or recover after an unexpected action

- For a running command, tap the counter above the composer. It appears after a command has run for at least five seconds. Choose **Stop** for that command when available. **Stop turn** interrupts the assistant and may affect other commands. Check background work separately.
- Inspect the file diff or command output. Stopping or denying a later action cannot undo an earlier one. If enabled in a Git project, [project checkpoints](/docs/power-features/project-checkpoints/) can preview file recovery.
- Recheck the mode and saved rules. A tool can also require a separate Android permission, MCP connection or provider login. Fix that specific prerequisite before granting broader access.
- If an approval is unresponsive after a disconnect, reconnect to the original host and reopen the conversation. Check what already ran before sending the same task again.
