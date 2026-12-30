---
title: "Assign work and handle Needs you"
sidebar: "Team tasks & approvals"
description: "Give a member a task, name a reviewer, check the evidence and recover work that was paused, interrupted or blocked."
updated: 3.0.0-beta.11
---

Create at least one [Teams member](/docs/power-features/teams/) first. A task has an owner, a written brief and a status. Use a task when you need to return to an assignment, answer a blocker or see the final report.

## Give a task to a member

1. Open **Teams → New → New task**. Under **For**, choose a member or a team. A team assignment goes to its lead, who can divide the work.
2. Enter a short **Title**, such as *Review the first paragraph*.
3. Under **What to do**, write “Read the first paragraph of README.md in your project folder. Identify terms a beginner may misunderstand. Return a suggestion in chat and leave the file alone.” Confirm that the owner's work folder and read permission are appropriate.
4. In **Done when (optional)**, enter “Quote one unclear phrase and give one replacement.”
5. Under **Checked by (optional)**, choose a different member to review the work or leave **Nobody**. A reviewer can use extra model calls.
6. Tap **Give**. Look for the numbered task. You can return through **Teams → Tasks** or open the team's **Board**.

### Start from a conversation

In a group or team chat, tap **Task** to insert `/task`. Add a member with **Mention** and type the request, for example `/task @Rae Suggest a simpler title for the current guide.` Check the owner and send. Tap the numbered card to follow it.

In an ordinary chat, choose **⋮ → Give as task…**. The brief can include a recent excerpt from that chat. Edit it for clarity and privacy before assigning it. The member may use another provider. Write the important instructions directly into the brief.

![Choose the owner, define the work and say what counts as done before tapping Give.](/screens/b11-task-form.webp "phone")

## Follow progress and dependencies

On **Tasks**, swipe across the filter row. **Open** shows unfinished top-level work. **Mine** shows tasks you requested. **To do**, **Doing**, **Waiting**, **Needs you** and **Review** narrow by stage. **Done** includes settled tasks. Inspect the actual status for failures or cancellations.

- Tap a task number to check the requester, owner, reviewer, **Brief** and **Done when**.
- If the lead supplied dependencies, **Starts after** lists earlier tasks that must finish. Tap one to find what is blocking progress.
- **Handed out** shows subtasks under a parent. A worker can be busy in another discussion. Review the active item before assigning the same job again.
- If the same member receives an identical brief and you see an existing task, inspect it. AntiGem can reuse the matching request. Use a clearly different brief for a new scope.

:::gallery
![Check filters before assuming that a task has disappeared.](/screens/b11-teams-tasks.webp "frame")

![Review the daily budget for work started by members.](/screens/b11-team-limits.webp "frame")
:::

## Answer Needs you

Open **Teams** and tap the **Needs you** strip at the top when it appears. It collects decisions from members. Check the member, proposed action and reason before responding.

| Request | How to respond |
| --- | --- |
| Approval | Choose **Allow once** for this action, **Deny** to refuse or **Always for** the named member only after you understand the rule. |
| Question | Tap an option or type **Your answer → Send**. On the task page use **Send answer**. |
| Setup | **Add them** adds the requested Teams tools to the named agent. **Not now** leaves them unavailable. |
| Suggested team rule | Read the proposed instruction. **Edit** if needed, then **Accept** or choose **No**. |
| Proposed lesson | Check what the member wants to remember. Choose **Keep**, **Edit** or **Don't keep**. |
| Suggested routine | Review the recurring work and model usage before **Accept**. **No** declines it. |
| Daily budget used | Choose **Wait until tomorrow** or deliberately allow **No limit today**. |

**Always for** can apply to later calls of a tool or commands with the same prefix. To remove an exception, open **Settings → Teams → Budget & permissions → Always allowed**, select the stored entry and confirm removal. The member's ordinary rules apply again.

## Read the task report

Open the task and scroll to **Report**. **Seen by the app** contains observations AntiGem recorded. The member's own words below are its account of the work. Compare both with **Done when**. For the README example, open the actual document and compare the quote.

Choose **Open work** when available to inspect the underlying conversation. In a group, use **View work**, expand the tool and choose **View output**. If you assigned a reviewer, inspect the outcome before treating the task as complete. Issues can be sent back for up to two rework rounds. A settled task can still have review issues left.

## Pause, cancel, retry or reassign

- **Pause everyone** in **Teams → More** stops current member work and holds it for later. A direct chat you initiate can still get a response. Use **Resume everyone** to resume. A single team has **More → Pause team** and **Resume team**. A member belonging to a paused team can also appear paused elsewhere.
- **Cancel** on an unfinished task stops that assignment and cancels outstanding subtasks under it. Check files and external systems separately for completed actions.
- **Give to someone else** stops the current owner's work and queues the task for a different member. Check the new member's access, work folder and model.
- **Retry** appears on a failed or cancelled task. Read the prior report first, resolve the issue and check what already happened before retrying.

If AntiGem restarted while work was pending, check the held-work notice in Teams. **Continue** lets the held work proceed. **Drop** cancels it. Read the list before choosing either action. [Routine catch-up](/docs/power-features/team-routines/) has separate controls.

## Limit model use and permissions

Open **Settings → Teams → Budget & permissions**. **Daily budget** shows today's member turns and how many members started themselves. A turn is a unit of interaction with an agent. Its cost varies by provider, model and context.

**Turns a day for work members start** begins at 300. Set a smaller number if you want fewer autonomous follow-ups. Zero removes the limit. When exhausted, members stop initiating more work such as delegation, side chats and routines. Chats and tasks you directly request can continue spending credits. Check provider limits separately.

**Fewer questions for a while** offers **Each member's own level**, **Auto for everyone** or **Full for everyone**. Use the first choice for normal review. The broader choices are bounded by each member's access ceiling. Switch back explicitly when finished. Review existing exceptions under **Always allowed** too.

## Find the cause of a stalled task

1. Check **Starts after**, **Handed out** and **Needs you**.
2. Look for a paused team, a paused member, held work after restart or an exhausted daily budget.
3. Check **People → member** for **Can't work**. Restore the agent's connection, account or model using [chat troubleshooting](/docs/using-the-app/chat-troubleshooting/).
4. Make sure the member has access to the selected working folder. A **Talk only** profile can discuss pasted text without opening files.
5. If a large request keeps splitting into subtasks, ask for a smaller result. Teams limits how deeply a job can split and how many tasks or turns one request can start. Review existing output before trying again.
