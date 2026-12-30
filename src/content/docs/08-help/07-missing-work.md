---
title: "Find a missing chat, file or draft"
sidebar: "Find missing work"
description: "Check the host, filters and recovery location before recreating work or restoring a backup."
updated: 3.0.0-beta.11
aliases: ["missing chat", "lost files", "chat disappeared", "missing project"]
---

First check **Settings → Connections → Running on**. Reconnect the machine you were using. A folder with the same name on another host can contain completely different work. Don't create a replacement or restore over it while you are still looking.

## I can't find a conversation

1. Return to the original agent and account. If the agent is disabled, enable it in **Settings → Agents → Manage agents** and apply the restart when current work is safe.
2. Check the sidebar filters independently. Choose **All chats**, **All projects** and **All folders**. Check archived chats, General and any collapsed headings.
3. Search by a short part of the title. Open **Options → Advanced Search** and enable **Search message contents** for a phrase you remember. Review date and project filters. Let transcript scanning finish.
4. For a subagent, expand the parent. For a member, open the group and look for earlier sessions. For a cloud project, wait for live history after the agent wakes.
5. A folder backup restores organization. To recover actual closed or deleted history, check the relevant [agent chat backup](../05-power-features/12-backups.md#chats-and-credentials).

[Sidebar walkthrough](../03-using-the-app/03-chat-history.md)

![To find a phrase from a reply, use Search message contents. Review both time and project filters first.](/screens/b11-history-search.webp "phone")

## I can't find my draft or queued attachment

Open **+ → Offline messages**. Reconnect the original host and project. Check the selected model and approval mode. Queues can pause after a restart. If delivery is unconfirmed, open that same chat and inspect its history before resending.

For a lost conversation that never sent a first message, **Recover here** may be available from an idle chat with the same agent, host and project, and an empty queue. Review the destination's model and permissions before sending manually. Keep voice recordings and referenced files available until delivery. [Queue recovery](../03-using-the-app/14-message-queue.md)

## My file is in Files but the agent can't see it

Check the **Phone** and host tabs. A phone file can appear locally while the agent runs on a computer. Open the item's details and compare the full path with the project in chat. Use **+ → Files** to upload a copy when appropriate. **From workspace** points at the original. Choosing a chat as the destination of a share can begin copying before you send.

If an outside app sent text to the editor, use **Save As** to give the draft a permanent location. Check the path in the save confirmation. For Android shared storage, review the Files permission. For the reverse direction, use **Settings → Data & recovery → File picker**.

## My file was moved or deleted

- Use **Files** on the right drive. Type part of the name, then use the keyboard Search action to look in subfolders. Check hidden file visibility.
- Open **Files → Places → Recycle bin** on the original drive. Select the item and **Restore**. For a name conflict or missing original parent, try **Restore to…** on that drive.
- For a file changed in a Git project, inspect the diff before a [checkpoint restore](../05-power-features/11-project-checkpoints.md). A shell deletion, direct editor deletion or permanent deletion can bypass the bin.
- If a copy conflict occurred, look for renamed items from **Keep both** and check the operation result for skipped files. Compare the contents before removing either copy.

## Other places to check

**Notes** has its own search and export. A Private Space item needs its own unlock and backup. **Voice notes** can contain a recording recovered after interruption. A shared transcript can be an independent preview. [Review export formats](../07-guides/20-share-or-export-a-chat.md) before assuming it restored a live conversation.
