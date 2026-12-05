---
title: Teams
description: "AI members you work with like colleagues: members, teams, chats, tasks, Needs you, quiet notifications, how members learn, routines, export and import, and Jarvis."
updated: 2.0.7-beta.3
draft: true
---

Teams lets you work with AI **members** like with colleagues. Each member has a name, a face, a role, a personality, its own agent and model, and its own memory. Members belong to **teams**, talk with you one to one, in groups and team chats, hand each other work, and slowly learn from your feedback. Members can run on Claude Code, Codex, OpenCode, Antigravity or DeepSeek Harness, mixed freely.

**Where:** the page switcher (the grid button) → **Teams**

Nothing in Teams runs on its own. Members only work when you write to them, give them a task, or set up a routine yourself. Work they hand each other always comes from something you started.

## Members

### Create a member

**Where:** **Teams** → **New** → **New member**

Give it a one-word name (you write `@Name` to call it), a face, a role and an agent. The role chips fill in a short personality ("soul") that you can change. **Model for chats** is the model it uses when you talk; **Agent's default** means the model you already use with that agent. Open the advanced part for a different model for tasks, its access level and its working folder.

### Start from a template

**Where:** **Teams** → **New** → **From a template**

Pick **Dev squad**, **Research desk** or **Review pair**. You see every member with a name, an agent (your new-chat agent) and **Agent's default** as its model. Change any of them, untick members you don't want, then tap **Create**. Nothing is made before that.

### The member page

Tap a member to open its page: its face, role, agent, model and what it is doing now. **Message** starts a chat with it. The tabs:

- **Chats**: your chats with this member.
- **Activity**: everything it did, everywhere, in short lines.
- **Growth**: what it learned (see [How members learn](#how-members-learn)).

The **⋮** menu has **Edit**, **Praise**, **Pause** / **Resume**, **Reset growth** and **Delete**.

If a member can't work (its agent is off, signed out, its model is gone, out of credits) its page says why, in red, with a way to fix it.

## Teams and chats

### Teams

**Where:** **Teams** → **New** → **New team**

A team has a name, a purpose, a lead and members. Work you give the team goes to its lead, who splits it. The team page has **Chat**, **Board** (its tasks), **People** and **Notes** (the team's rules, which every member of the team reads).

### Chats

- **Your chat with one member** opens in the normal chat screen, with the member's face above it.
- **Team chats and group chats**: write to everyone. The host (the lead in a team chat) answers unless you name someone: `@Raj` asks Raj, `@all` asks everyone, a reply goes to the one you replied to.
- **Side chats** (◇ Raj & Lin) are members talking to each other. You can read them; they never notify you.

Long-press a member's line for **👍 Good**, **👎 Not good**, **Tell Raj what was wrong**, **Reply** and **Copy**.

## Tasks

Give work as a task: **New** → **New task**, `/task @Raj fix the login` in a chat, or **⋮** → **Give as task…** in a chat. A task has a card in the chat that updates in place. When everything is done you get one report. Tap the card for the task page: what was asked, what the app saw the member do (commands, changed files), its own words, and **Open work** to see its chat.

A task can have a reviewer, a colleague who checks it before it counts as done. Members can split work into tasks for colleagues; you still get one report.

## Needs you

When a member needs you (an approval, a question, a suggestion) a strip appears at the top of the Teams page. Tap **Open** to answer. Members can only suggest things; nothing they suggest happens before you accept it.

### Approvals

Everyday work (reading, editing files in its folder, running tests) runs without asking, within the member's access level. Anything that reaches outside (git push, sending, publishing, paying) **always** asks. **Always for Raj** remembers your yes for that member and that kind of command; you can remove it in **Settings** → **Always allowed**.

## Notifications

**Where:** **Teams** → **⋮** → **Settings** → **Notifications**

### Notifications

- **Smart** (default): you hear about answers to you and the results you asked for. Members talking among themselves stay quiet.
- **Only when work waits on me**: only Needs you.
- **Off**: nothing; you see everything in the app.

### Quiet while Do Not Disturb is on

On by default. While Android's Do Not Disturb is on, Teams holds its notifications and sends one summary when it ends.

### My own quiet hours

Your own quiet time (**From** and **To**, like 23:00 to 07:00).

### Still tell me when work waits on me

During quiet hours, still notify you when work is blocked on you.

### Morning summary

Off by default. When on, one quiet notification at the time you set, with what happened since the last one (tasks done, what needs you, unread messages). If nothing happened, nothing is sent. It only comes while AntiGem is running.

## How members learn

Members learn from your feedback **in their next normal turn**: there is no nightly job.

- Your **👍 / 👎**, **Tell Raj what was wrong**, a message to a member that starts like a correction ("no, that's wrong…"), and reviewers' findings are kept for the member's next turn, with a nudge to save a lasting lesson.
- The member decides whether it is worth keeping and saves one short line: a lesson about how it works, a note about a colleague, or a note about you.
- Team leads can **suggest a team rule**. It waits in Needs you with **Accept**, **Edit** and **No**, and goes into the team's notes only if you accept.

### The Growth tab

**Where:** a member's page → **Growth**

- **Learns from feedback**: on by default. Off: feedback is not passed on.
- **Ask me before keeping a lesson**: new lessons wait in Needs you until you keep them.
- **Lessons**, **About people**, **Memory**: what the member keeps, editable.
- **History**: every change with where it came from, and **Undo**.

A member that learned something since you last looked shows **new lesson** next to its name.

### What members know about you

**Where:** **Teams** → **⋮** → **Settings** → **Growth**

Lines every member reads about you, each with who added it, and **Remove**. **Import from Agent Memory** copies your global Agent Memory notes here once.

## Routines

**Where:** **Teams** → **⋮** → **Routines**

A routine is work a member does at set times, like "every weekday at 09:00, summarise yesterday's commits". **Only you make routines** (**New routine**), or you accept one a member suggested. Each run posts the member's answer as one message in the chat you chose. If the member answers **NOTHING NEW**, nothing is posted.

### Run routines

On by default. Off pauses every routine.

### Run a missed routine later

Off by default. Routines run only while AntiGem is running (open, or its notification is showing). A run missed while AntiGem was closed is skipped. Turn this on to run the newest missed run once (up to 12 hours late) when AntiGem is running again.

Each routine row has a switch (on or paused) and **⋮** with **Run now**, **Edit**, its chat and **Delete**. A routine also skips a run during quiet hours (unless **Also during quiet hours**), in battery saver or when the phone is hot, and when the last run is still going.

## After AntiGem closes

If Android stopped AntiGem while members were working, **nothing restarts by itself** when you open it again. The Teams page shows "1 thing waits from before AntiGem closed" with **Continue** (finish it) and **Drop** (cancel it quietly).

## Export and import

- **Export**: **Teams** → **⋮** → **Export everyone**, or a team's **⋮** → **Export team**. You get one `.antigem-team.md` file with the members, their roles and personalities, the teams and the routines. Chats, tasks and activity are never in it; keys and passwords are removed. Memory and lessons only if you switch on **Include memory and lessons**.
- **Import**: **Teams** → **⋮** → **Import a team**. You see the same review screen as for templates; routines arrive paused. Nothing is made until **Create**.

## Teams and Jarvis

Ask [Jarvis](./01-jarvis.md) "ask the Dev squad to fix the login" or "what needs me in Teams?". Jarvis hands your request to a member or team as a task or a message, reads what waits on you, and answers it with your words. It only does this when you ask, and not while the phone is locked.

## Settings

**Where:** **Teams** → **⋮** → **Settings**

### Show team chats in the chat list

Off by default. Chats you start with a member are always in the chat list; this also lists the chats members make themselves.

### Fresh chats

When a member's chat has waited a long time and got big, its next message can continue in a fresh chat that starts with a summary, which is cheaper. One card per agent, and cards for single models; every rule is yours to change.

### Daily budget

**Turns a day for work members start** (default 300, 0 = no limit). When it is used, members stop starting work on their own; your own chats and tasks go on.

### Fewer questions for a while

Lets every member work with fewer approvals for a while (**Auto for everyone**, **Full for everyone**), never above a member's highest level. Outward actions still ask.
