---
title: Manage what agents remember
sidebar: Agent memory and saved chats
description: Save a fact for one project, control which agents can use it and inspect or remove the separate chat copies agents can look up.
updated: 3.0.0-beta.11
aliases: ["agent memory", "forget", "memory"]
---

Open **Settings → Agents → Agent memory & history**. There are two different ways an agent can refer to previous work.

| Feature | What it keeps |
| --- | --- |
| **Agent memory** | Short facts or preferences you or a coding agent save for future chats |
| **Save chat history** | Searchable copies of your messages and the replies, excluding tool output |

The bridge stores these records on the machine where your agents run. Check the active host before adding or removing anything. Eligible coding agents on that host can use this information. Keep secrets out of both the notes and the conversations you choose to retain.

![The Agent memory switch controls sharing across chats. Review its scope first.](/screens/b11-memory-history.webp "phone")

## Save a fact for a single project

1. Turn on **Agent memory**. Under **Use with**, select the coding agents that should receive memories.
2. Tap **Manage memories → Add**.
3. Enter a short **Name** such as `example-names`. For **Description**, write **Sample data for the demo project**.
4. In **What the agents should remember**, enter **“Use the names River and Ash in example conversations.”**
5. Under **Mode**, choose **Passive**. Under **Scope**, choose **One project**. Select the correct project chip or type its exact folder on the selected host in **Project folder**.
6. Tap **Save** and check the project's group in the list. Start a fresh coding chat in that project. Ask **“Which names should I use in the demo conversations? Check project memory.”**

If the answer is wrong, check the stored note before assuming the model read it. A model can overlook a relevant memory. Search for **example-names** and check its mode, project folder and the current agent.

## Decide how often a fact should appear

**Always** includes the full memory in each eligible new chat within its scope. Use this sparingly because repeated text takes context. **Passive** lists a relevant memory so the agent can read the detail when needed.

**All projects** lets the memory apply across projects on the host. **One project** narrows it to the selected folder. A sidebar folder used to organize chats is separate from the actual project path.

**Memories listed per chat** controls how many relevant entries are listed. The default is 10, adjustable from 0 to 30. Entries marked **Always** are counted separately. Setting the list to zero still allows eligible Always entries.

## Correct or delete a memory

- When an agent saves a memory during a reply, look for its memory chip and use its undo option if it saved something inaccurate.
- Open **Manage memories → Search memories and past chats**. Tap a matching memory to inspect who saved it and change the text, mode or scope. Tap **Save**.
- To remove an entry, open it and select **Delete**, check the name, then confirm. Chats that already received it can still contain the earlier text. Test corrections in a new chat.
- To pause future use while retaining the entries, turn off **Agent memory** or clear the affected agent under **Use with**.

## Turn on history lookup

**Save chat history** is a separate switch, off on a fresh installation. Check it after upgrading if you previously used memory. Enable it only if you want a copy of supported conversations available to the agents. Your own messages and answers can contain private material even when tool output is omitted.

1. In **Agent memory & history**, enable **Agent memory**, check **Use with** and turn on **Save chat history**.
2. Let a conversation finish syncing. Open **Saved chats**. Filter by title, project or agent. A search under **Manage memories** can also find matching past chats.
3. Tap an entry to inspect its saved copy. Check its agent, project and date before editing.
4. Make a small correction and tap **Save**. An edited record retains the changes and can receive later messages at the end. Very large records can show **Too large to edit here**.
5. To stop saving new messages, turn off **Save chat history**. Review and remove any existing records you no longer want kept.

### Remove a saved copy without deleting the conversation

Open **Saved chats**, choose one conversation and tap **Remove**. Confirm the title. Agents can no longer look up that saved copy and this conversation will not be saved again. Its ordinary sidebar history stays in place.

**Remove all saved chats** applies to the entire saved list on this host, including entries outside the current filter. Review the count first. New conversations can still be saved if the switch remains on.

## Troubleshooting

- **I see the chat in the sidebar but not here.** Check the host and history settings. Wait until the reply has finished. Manually removed copies stay removed. Jarvis and On-device conversations do not use this ordinary history sync.
- **The agent knows an old preference.** Inspect Always memories, previous messages, [global context](/docs/tools-and-extensions/global-context/), project instruction files and the agent's own memory. [Claude Code](/docs/agents/claude-code/) also has **Memory → Project notes**.
- **Could not reach the bridge.** Reconnect to the original machine, use **Settings → About & help → Troubleshoot** and retry the list. Avoid recreating entries on a different host by mistake.
- **I want to recover deleted files.** Saved chats are for lookup. For files use [project checkpoints](/docs/power-features/project-checkpoints/) or [backups](/docs/power-features/backups/).
