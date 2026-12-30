---
title: "Change thinking, review approvals and stop a command"
sidebar: "Thinking & approvals"
description: "Find each agent’s controls, decide what it may do, answer a question and read the evidence behind a reply."
updated: 3.0.0-beta.11
aliases: ["approve command", "thinking", "approvals", "plan mode", "stop command", "permission mode"]
---

Tap the **sliders beside the model name** at the bottom of a chat. You'll see the actions available for the current agent and model. For account and tool setup, tap **Settings** at the bottom of that menu. Back returns to your chat.

To put frequently used controls above the message box, open **Settings → Chat & navigation → Agent picker → Show control chips above the message box**. Swipe the chips sideways. Tap a level to choose another or a switch to toggle it. The sliders still open the full menu.

## Change thinking or reasoning effort

1. Tap the model name. Choose a model that supports the type of work you want.
2. Open the sliders. Use the entry in the table below. A switch changes whether the model thinks. A list changes how much effort it can spend.
3. Start with the default for a simple question. For a complex decision, try a higher level, then send the next message. More effort can mean a longer wait and more usage.
4. If the setting is absent, wait for the reply to finish and check the model and provider. Some models always use reasoning, some offer just one level, and some providers supply no adjustment.

| Active agent | Look for | How to plan before editing |
| --- | --- | --- |
| [Codex](/docs/agents/codex/) | **Reasoning** when the model offers levels | Turn on **Plan mode**. Review the plan and wait for Codex to finish. **Implement plan** appears when there's a plan ready and the agent is idle. |
| [Claude Code](/docs/agents/claude-code/) | **Thinking** and, on supported models, **Effort** | Choose **Permissions → Plan**. At **Review the plan**, choose **Keep planning** to request changes or **Approve · review each edit** to check each proposed change. |
| [OpenCode](/docs/agents/opencode/) | **Effort** or **Thinking** for compatible variants | Choose **Mode → Plan** to explore. Use **Build** when ready to make changes. Other modes can come from your OpenCode setup. |
| [Antigravity](/docs/agents/antigravity/) | **Thinking** for a model with multiple levels | In a connected, non-cloud chat, review **Permissions**. Ask for an outline first and enable file reviews if needed. |
| [On-device](/docs/power-features/on-device-models/) | **Thinking** on compatible downloaded models | Use **Chat settings** for reply length and other generation options. This chat has no coding tools or shell access. |

**Thinking** in a reply shows only the steps the agent supplies. Raising the effort level does not guarantee a visible step. A missing step alone says little about whether the model worked on the question.

![The sliders open this agent's controls. Here a model without reasoning options is selected.](/screens/b11-chat-sliders.webp "phone")

![A Codex model with reasoning controls shows the current effort beside Reasoning.](/screens/b11-live-control.webp "phone")

## Choose what the agent may do

The choices below can affect future messages and other chats. Check the current host, project and saved rules before granting wider access. To ask for a plan, combine your instruction with an appropriate permission mode.

### Codex approvals

Open **sliders → Approvals**. The setting applies to the next message and to new chats. The default is also under **Settings → Agents → Codex → Permissions → Approvals**.

- **Read only** reads the project and asks before changes or operations needing more access.
- **Ask first** permits edits in the project and asks before commands except those recognized as safe.
- **Auto** permits project edits and commands inside the project. Going outside it or using the network can require approval.
- **Full access** removes the sandbox and the usual prompts. Codex can use the network and change anything the host account can reach.

If you want to review file writes, choose **Read only**. **Ask first** can already edit project files.

### Claude Code permissions

Use **Permissions → Manual** to review edits and commands. **Accept edits** permits file changes without individual prompts. **Plan** explores and proposes work. **Auto**, when available, lets Claude assess which operations it can run. **Don't ask** declines actions that lack a prior grant. If a command keeps failing without a prompt, check this mode.

In **Settings → Agents → Claude Code → Permission rules**, review existing rules. A matching deny rule takes precedence over ask, which takes precedence over allow. In a plan review, **Approve · auto-accept edits** gives broader editing permission than **Approve · review each edit**.

### OpenCode permissions

Choose **Permissions → Ask first** to allow project reads and ask before commands, file changes and web access. **Allow all** lets those actions run without a prompt. **OpenCode rules** uses OpenCode's own configuration, which can allow many tools. Remembered grants can be specific to a project. Check **Settings → Agents → OpenCode → Permissions** for defaults.

### Antigravity permissions

On a connected, non-cloud host, open **Permissions**. **Default** asks about commands and files outside the workspace. **Full machine** allows access outside the workspace while retaining command review. **Turbo** also permits automatic command execution. **Custom** takes you to detailed controls.

Open **Settings → Agents → Antigravity → Commands & Permissions** to review **Review File Edits & Writes**, **Approval duration** and **Permission rules**. Under **Projects**, a project can have its own policy in place of the global choice.

> [!WARNING]
> **Turbo only** keeps the current MCP rules. **Also allow all MCP tools** adds a global grant across projects on the displayed host, including future tools. Leaving Turbo can leave a pre-existing or edited rule active. Review **Permission rules** and remove any grant you no longer want. If the settings are incomplete, reconnect before making changes.

## Review a request above the message box

An approval is a decision about an operation. A tool is a capability the agent can call, such as opening a page, reading files or running a command. A tool provided by an [MCP server](/docs/tools-and-extensions/mcp-explained/) can affect another service or device.

1. Read the request, host, target folder or website and reason. Scroll the preview. If you cannot see enough of a command or change, decline it and ask for a smaller proposal.
2. Choose **Allow** for the displayed action if you agree. **Allow for this turn** can grant extra access for the remainder of the turn. Read the specific label before tapping.
3. To redirect the agent, choose **Deny**, enter an optional instruction such as “Use the sample files only,” then confirm **Deny**. **Back** returns to the decision.
4. If the header reads **1 of 3**, answer the oldest request first. **⋮** can allow or deny the whole batch. Review each separately when the requests involve different files or tools.
5. Wait for the tool result. A permission decision alone doesn't establish that the command succeeded.

### What does Always mean?

Tap **Always…** to inspect the available scopes. In Antigravity, **For this conversation**, **In this workspace** and **Everywhere** have progressively wider reach. In Claude Code, look for a personal or shared project rule. OpenCode can remember a grant in the project. In Codex, **Allow for this session** ends after a restart, while an **Always allow** command rule is saved. A command prefix can match other future commands. If you're unsure, go back and choose a single request.

:::gallery
![Check the command, directory and explanation before deciding.](/screens/b11-practice-confirm.webp "phone")

![The menu distinguishes this session from a saved rule.](/screens/b11-approval-choices.webp "phone")

![To decline, add a correction if helpful and confirm Deny.](/screens/b11-deny-note.webp "phone")
:::

## Answer a question

Tap the question above the message box to expand it. **Choose one** accepts a single option. **Choose any** allows several. If offered, **Other…** opens a text field. Use **Next** and **Back** to review a series, then **Submit**. **Skip question** leaves one unanswered, and **Skip all** skips the set. If a question card in history says to answer above the message box, use that live panel.

## Check the work behind a reply

Tap the **Working** or **Worked** summary, or the tool count. Open one step.

- For a file edit, compare the path and changes. Choose **Open file** when offered to inspect the actual file. In Codex, expand the file tool inside the group to see an inspected image.
- For a command, choose **Show full command** or **Open full output** if the preview stops early. Use **Copy Output** only after checking for private paths and credentials.
- An amber **non-zero** count includes commands the agent continued past. A search might return `exit 1` when it finds no matches. Check the output and subsequent actions. **Failed** flags tool errors or commands left unresolved at the end of a reply.
- For a finished thinking step, expand the heading, hold a word and adjust the selection handles. **Select all** stays inside that step. The main answer's selection skips those separate cards.

Under **Settings → Chat & navigation → Agent steps**, choose **Group Agent Steps** and **Fold after (steps in a row)**. **Try expanding** previews the grouping. Turn grouping off to show each step individually.

## Stop a command or the whole turn

A counter above the message box lists commands running for at least five seconds in the selected chat. Tap it to see the command, elapsed time and **Foreground** or **Background** status.

- **Stop command** targets just that process. Read the confirmation. If **Command Terminated** appears, give new instructions and choose **Send to AI & Proceed**, or choose **Stop Turn Here**.
- **Stop turn** interrupts the agent's entire reply and can stop other foreground operations. A background command may continue.
- If there is no stop action, the agent may lack control of that process. Check the original [Run](/docs/using-the-app/run/) entry or [Terminal](/docs/using-the-app/terminal/) session if you started it there.

Look at the files and [message queue](/docs/using-the-app/message-queue/) before restarting. A completed write or a request already sent to a service can survive a stopped turn.
