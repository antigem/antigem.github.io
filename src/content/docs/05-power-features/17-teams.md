---
title: "Create a team and chat with its members"
sidebar: "Teams"
description: "Give a member a role, choose its agent and access, start a group conversation and check how a reply was produced."
updated: 3.0.0-beta.11
aliases: ["teams", "create team", "add member"]
---

Open **Pages → Teams**, or **Settings → Teams → Open Teams** in the main app. Start with one member. A **member** is an AI assistant with its own name, role, model choices and notes. It works through one of your configured coding agents and can use that provider's credits.

Use the **People** tab for profiles and teams, **Chats** for discussions, **Tasks** for assignments and **Activity** to see recent work. You can swipe between these tabs.

:::gallery
![Start in People and choose New member.](/screens/b11-team-start.webp "frame")

![Choose a name, face, role and available agent for the new member.](/screens/b11-member-sample.webp "frame")
:::

## Create your first member

1. Make sure a [coding agent](/docs/agents/overview/) is enabled, connected and able to answer a regular chat. On-device chats don't support Teams.
2. In **Teams → People**, tap **Create your first member**, or use the **New member** button and choose **New member**. Once you have a member, the menu button says **New**.
3. Enter a unique one-word **Name**, such as *Rae*. Use up to 24 letters, digits, hyphens or underscores. Choose **Face** and **Colours** so you can spot this member in a group.
4. Select a **Role** such as **Reviewer**. Check **Personality (soul)** for the starting instructions and adjust them. In **One line colleagues see**, try “Reviews instructions for first-time users.”
5. Choose **Agent** and **Model for group and team chats**. **Agent's default** follows the agent choice. Select a thinking level when available. Enable **A different model for tasks** to use a different work model.
6. Open **Advanced: access and folder** before saving. Select **Talk only** for a simple conversation or **Read** to review files. Set **Work folder** to a project on that agent's host. A blank field uses the home directory.
7. Tap **Save**. On the member page check for **Ready**, then tap **Message**. Confirm the active agent, project and model and send the sample below.

> Rae, rewrite “Initialize the repository” in plain language for someone opening their first coding project. Use the sentence here and leave files alone.

The first message starts the chat. If **Needs you** asks to add Teams tools for Antigravity, read the requested access. **Add them** adds a shared MCP entry for member operations. **Not now** leaves that setup incomplete.

### Choose a member's access

The new-member editor initially selects **Edit**. Review this for each member and check the underlying [agent permissions](/docs/using-the-app/chat-controls/). A work folder gives the member a starting location. Keep unrelated sensitive material out of the project.

| Level | Intended use |
| --- | --- |
| **Talk only** | Discuss supplied text and use team tools. No file or command work. |
| **Read** | Search and inspect files without making changes. |
| **Edit** | Change files and use ordinary commands in the working folder. Risky operations can require review. |
| **Auto** | Let ordinary operations proceed with fewer questions. Check the remaining approval requests. |
| **Full** | Broad local access. Teams still asks about actions it identifies as reaching outside, such as publishing. Check any saved exceptions too. |

These levels control what Teams may let through. Check **Settings → Teams → Budget & permissions → Always allowed** before assuming that a previously approved action will ask again.

:::gallery
![Expand Advanced to review access and the work folder. Choose the narrowest access needed.](/screens/b11-member-access.webp "phone")

![A member can exist before the agent is ready. Here the selected agent needs sign-in.](/screens/b11-member-created.webp "phone")
:::

## Create a team or group

A **team** has a lead, shared notes and a task board. Use a **group chat** for a discussion with several members and a host who replies when you name nobody.

### Create a team manually

1. Add a second member, such as *Nia* with the **Writer** role.
2. Tap **Teams → New → New team**. Enter **Name** and **What this team does**. Select the members and choose the **Lead**.
3. Choose **Create**. Open the team from **People**. Its tabs are **Chat**, **Board**, **People** and **Notes**.
4. In **Notes**, record a shared rule such as “Quote the original sentence before proposing changes.” Tap **Save**. These instructions reach members before their turns. Keep them free of credentials.
5. In **Chat**, ask the lead to plan a review, or [give a tracked task](/docs/power-features/team-tasks/).

### Start from a template

Open **New → From a template** or **New member → From a template** on an empty Teams page. Choose **Review pair**, **Dev squad** or **Research desk**. Review each included profile, choose a unique name, agent and model, then tap **Create**. Check member access and working folders before assigning work.

### Create a group chat

Choose **New → New group chat**. Optionally name the group, select members and choose the **Host**. Tap **Create**. The host answers ordinary messages. To choose who replies, use **Mention** or type `@` and select a name. For example, send `@Rae Which step needs an example?` Use `@all` only when you want all available members to respond. Each response can use credits.

![Choose New team for a reusable group, or New group chat for a conversation.](/screens/b11-team-new.webp "frame")

## Work in a group or team conversation

- **See who's participating.** Tap the group title or **More → Members here**. Turn a member off to hold them in this discussion and turn them on to include them again. Use **Edit** beside the profile to change its agent or model.
- **Answer one message.** Tap or hold a member's reply and choose **Reply**. Check the quoted preview before sending. Use **Cancel reply** to remove the quotation or **Copy** to keep the text.
- **Follow a busy member.** Tap the activity row above the message box. If the member is working elsewhere, its response can wait. Use **×** beside an unsent follow-up to remove it from the queue. **Stop** interrupts an active response.
- **Read a side chat.** Members can have their own discussions. Opening one lets you read it. Writing in that side chat turns it into a group that includes you.
- **Listen to an answer.** Tap **Read aloud** beside the reply time. Use the player to pause, change speed or stop. See [Voice and audio](/docs/using-the-app/voice-and-audio/).
- **Return to earlier activity.** Use **Older messages**, **Newer messages** and **Latest** as you move through a long conversation.

### Inspect what a member did

Tap the work summary below a reply or the activity row above the message box. Expand a step to see a command and its result. **View output** opens a longer result. **Previous steps** and **Next steps** move through paged activity. Thinking appears when the agent supplies it.

Use **Open full chat** for a read-only view of that member's session. You can also expand the group in the chat drawer to reach a member directly or open **Earlier sessions**. Older replies can lack a direct work link. For a task with a reviewer, see [read the task report](/docs/power-features/team-tasks/#read-the-task-report).

:::gallery
![Set a team name and purpose. Select the members before confirming.](/screens/b11-team-form.webp "phone")

![A group conversation has a separate member picker.](/screens/b11-team-group.webp "phone")
:::

## Continue an ordinary chat with a member

With an editable conversation open in the main app, use its **⋮** menu.

- **Continue with a member…** opens a new direct conversation and passes a recent excerpt from the current chat. Check the excerpt's privacy and intended agent first. Restate any crucial older context.
- **Make this chat a member's…** links the existing chat to a member using that same agent. The member participates from the next message onward.
- **Give as task…** opens an assignment with the end of your chat in the brief. Remove private details and add the desired result before tapping **Give**.
- In a member's own chat, **Start fresh now** continues on the next message with a summary. See [Fresh chats](/docs/power-features/team-routines/#start-fresh-with-a-summary).

In a new draft, you may also see **Teams** in the agent picker. Select a member or open **Hub**. The member strip lets you open **Profile** or **Unlink** an unsent draft. Check the active agent and model for a direct conversation. Existing one-to-one chats keep their agent even after a profile change.

## Manage or remove members

Open **People → member → More** to **Edit**, **Pause** or **Resume**. **Pick another model** helps when the saved model is unavailable. A change of agent starts new group and task sessions. **Growth** holds the member's lessons, notes about people and memory. [Review what members learn](/docs/power-features/team-routines/#review-what-members-learn) before resetting or sharing profiles.

**Delete** on a profile removes its personality, memory and notes. Its underlying chats remain with the agent, hidden from the chat list. **Delete team** removes the team, its chat and notes but keeps its members. **Delete chat** removes the discussion, and members can retain things they learned from it. Use pause or mute if you only want a break.

## Export and import a team

1. Open the team's **More → Export team**, or **Teams → More → Export everyone**.
2. Leave **Include memory and lessons** off unless you intend to share these notes too. Review the purpose, roles, instructions, team notes and routines for personal content. Chats, tasks and activity stay out of the export.
3. Tap **Export** and choose a place to save the `.antigem-team.md` file. Review it before sending.
4. On the receiving device, choose **Teams → More → Import a team**. Open a trusted file and review the suggested members. Deselect unwanted profiles and resolve name collisions or unavailable agents.
5. Choose whether to **Bring their memory and lessons too**. Tap **Create** only after review. Imported access is capped at **Edit**. Check work folders and models. [Imported routines](/docs/power-features/team-routines/) arrive paused.

## If a member does not answer

Check the member's **Ready**, **Paused** or **Can't work** status. Inspect **Members here**, the whole team's pause state, **Needs you**, the agent's sign-in and the selected model. **Couldn't open Teams storage** offers **Retry**. Check free space before taking further action. For a stalled assignment, see [Teams tasks and recovery](/docs/power-features/team-tasks/).
